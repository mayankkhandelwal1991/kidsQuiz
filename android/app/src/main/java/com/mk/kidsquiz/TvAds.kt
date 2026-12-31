package com.mk.kidsquiz

import android.app.Activity
import android.graphics.Color
import android.graphics.drawable.GradientDrawable
import android.os.Handler
import android.os.Looper
import android.util.Log
import android.view.Gravity
import android.view.KeyEvent
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout
import android.widget.TextView
import android.widget.VideoView
import com.google.ads.interactivemedia.v3.api.AdDisplayContainer
import com.google.ads.interactivemedia.v3.api.AdErrorEvent
import com.google.ads.interactivemedia.v3.api.AdEvent
import com.google.ads.interactivemedia.v3.api.AdPodInfo
import com.google.ads.interactivemedia.v3.api.AdsLoader
import com.google.ads.interactivemedia.v3.api.AdsManager
import com.google.ads.interactivemedia.v3.api.FriendlyObstructionPurpose
import com.google.ads.interactivemedia.v3.api.ImaSdkFactory
import com.google.ads.interactivemedia.v3.api.player.AdMediaInfo
import com.google.ads.interactivemedia.v3.api.player.VideoAdPlayer
import com.google.ads.interactivemedia.v3.api.player.VideoProgressUpdate

/**
 * Which video ad tag a TV asks for. Set in the admin console (App settings -> Ads -> Android TV),
 * saved at /config/app/ads/tv: { "mode": "off" | "test" | "live", "tag": "https://pubads.g.doubleclick.net/..." }
 */
object TvAdTag {
    /** Google's public sample: a 10 s ad that can be skipped after 5 s. It earns nothing.
     *  It answers "no ad" when the child-safe flags are added, so it is used exactly as it is. */
    const val SAMPLE = "https://pubads.g.doubleclick.net/gampad/ads?iu=/21775744923/external/single_preroll_skippable" +
        "&sz=640x480&ciu_szs=300x250%2C728x90&gdfp_req=1&output=vast&unviewed_position_start=1&env=vp&correlator="

    /** Set by [childSafe] whatever the pasted tag says; the device's advertising ID is never passed on. */
    private val OWN = setOf("tfat", "tfcd", "tfua", "npa", "rdid", "idtype", "is_lat", "correlator")

    /**
     * The tag to request, or null for no ads.
     * A debug build only ever gets the sample ad, so testing can't make false views on the live account.
     */
    fun pick(mode: String, tag: String, debug: Boolean, testDevice: Boolean, now: Long): String? = when {
        debug -> SAMPLE + now
        mode == "test" -> if (testDevice) SAMPLE + now else null   // never test ads for real families
        mode == "live" -> if (testDevice) SAMPLE + now else childSafe(tag, now)
        else -> null
    }

    /**
     * A Google Ad Manager tag marked as child-directed and non-personalised, 30 s at most.
     * Other ad servers are refused: Google Play allows only self-certified ad sources in a children's app.
     */
    fun childSafe(tag: String, now: Long): String? {
        val t = tag.trim().substringBefore('#')
        val host = Regex("^https://([a-z0-9.-]+)/", RegexOption.IGNORE_CASE).find(t)?.groupValues?.get(1)?.lowercase() ?: return null
        if (!host.endsWith(".g.doubleclick.net") || '?' !in t) return null
        val kept = t.substringAfter('?').split('&').filter { it.isNotEmpty() && it.substringBefore('=').lowercase() !in OWN }
        if (kept.none { it.startsWith("iu=") && it.length > 3 }) return null
        val limit = if (kept.any { it.startsWith("max_ad_duration=") }) emptyList() else listOf("max_ad_duration=30000")
        return t.substringBefore('?') + "?" + (kept + limit + listOf("tfat=1", "npa=1", "correlator=$now")).joinToString("&")
    }
}

/**
 * Full-screen video ads on Android TV with Google's IMA SDK (AdMob does not support TV).
 * The page decides when, with the same rules as on phones (games/kq-leaderboard.js adBreak);
 * this loads one ad ahead, plays it over the page and says when it is gone.
 *
 * Google Play Families: never at launch, and it can always be closed after 5 seconds: with the
 * ad's own Skip button, or with ours when the ad has none (or offers it later).
 * Main thread only, except [isReady] and [showing].
 */
class TvAds(
    private val activity: Activity,
    private val tag: () -> String?,
    private val note: (String) -> Unit,
    private val onOpen: () -> Unit,
    private val onClosed: () -> Unit,
) {
    private companion object {
        const val LOG = "KidsQuizAds"
        const val CLOSE_AFTER_MS = 5_000L
        const val START_TIMEOUT_MS = 10_000L
        const val MAX_MS = 75_000L                 // under the page's own 90 s "sound back on" limit
        const val MAX_AGE_MS = 30 * 60 * 1000L     // a loaded ad older than this is fetched again
        const val LOAD_TIMEOUT_MS = 30_000L
    }

    private val main = Handler(Looper.getMainLooper())
    private val sdk = ImaSdkFactory.getInstance()

    private var root: FrameLayout? = null
    private var player: Player? = null
    private var container: AdDisplayContainer? = null
    private var loader: AdsLoader? = null
    private var closeButton: TextView? = null
    private var canClose = false
    private var away = false   // the app is not in front

    @Volatile private var manager: AdsManager? = null
    @Volatile private var loadedAt = 0L
    @Volatile private var loading = false
    @Volatile var showing = false
        private set

    fun isReady(): Boolean = !showing && manager != null && System.currentTimeMillis() - loadedAt < MAX_AGE_MS

    /** Fetch the next ad, unless one is waiting, on its way or on screen, or TV ads are off. */
    fun load() {
        if (showing || loading || isReady() || activity.isDestroyed) return
        clear()
        val url = tag() ?: return
        loading = true
        try {
            val frame = FrameLayout(activity).apply { setBackgroundColor(Color.BLACK) }
            val p = Player(frame)
            val box = ImaSdkFactory.createAdDisplayContainer(frame, p)
            val l = sdk.createAdsLoader(activity, sdk.createImaSdkSettings().apply { language = "en" }, box)
            root = frame; player = p; container = box; loader = l
            l.addAdErrorListener { e -> if (loader === l) failed(e) }
            l.addAdsLoadedListener { e ->
                if (loader !== l) return@addAdsLoadedListener
                main.removeCallbacks(loadTimeout)
                manager = e.adsManager
                loadedAt = System.currentTimeMillis()
                loading = false
                note("loaded")
            }
            main.postDelayed(loadTimeout, LOAD_TIMEOUT_MS)
            l.requestAds(sdk.createAdsRequest().apply {
                setAdTagUrl(url)
                setAdWillAutoPlay(true)
                setAdWillPlayMuted(false)
            })
        } catch (e: Exception) {
            Log.w(LOG, "tv ad request failed", e)
            note("error 99: ${e.message}")
            clear()
        }
    }

    private val loadTimeout = Runnable { if (loading) { note("error 2: no answer from the ad server"); clear() } }

    private fun failed(e: AdErrorEvent) {
        Log.w(LOG, "tv ad: ${e.error.errorCodeNumber} ${e.error.message}")
        note("error ${e.error.errorCodeNumber}: ${e.error.message}")
        if (showing) finish() else clear()
    }

    /** Play the loaded ad. [onClosed] always follows, also when it could not play. */
    fun show() {
        if (showing) return
        val m = manager; val frame = root
        if (!isReady() || m == null || frame == null) { onClosed(); load(); return }
        showing = true
        canClose = false
        onOpen()
        activity.addContentView(frame, ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        frame.requestFocus()
        main.postDelayed(finishLater, START_TIMEOUT_MS)   // moved to MAX_MS once it plays
        try {
            m.addAdErrorListener { e -> if (manager === m) failed(e) }
            m.addAdEventListener { e -> if (manager === m) onEvent(m, e) }
            m.init(sdk.createAdsRenderingSettings().apply {
                focusSkipButtonWhenAvailable = true
                enableCustomTabs = false
            })
        } catch (e: Exception) {
            Log.w(LOG, "tv ad could not start", e)
            finish()
        }
    }

    private fun onEvent(m: AdsManager, e: AdEvent) {
        when (e.type) {
            AdEvent.AdEventType.LOADED -> m.start()
            AdEvent.AdEventType.STARTED -> {
                note("shown")
                if (canClose) return   // the second ad of a pair: already closeable
                main.removeCallbacks(finishLater)
                main.postDelayed(finishLater, MAX_MS)
                val own = e.ad?.let { it.isSkippable && it.skipTimeOffset in 0.0..5.0 } ?: false
                main.postDelayed({ if (manager === m && showing) { canClose = true; if (own) m.focus() else addCloseButton() } }, CLOSE_AFTER_MS)
            }
            // A link clicked with a mouse pauses the ad, but the link is not opened (MainActivity): play on
            AdEvent.AdEventType.PAUSED -> main.post { if (manager === m && showing && !away) m.resume() }
            AdEvent.AdEventType.CONTENT_RESUME_REQUESTED,
            AdEvent.AdEventType.ALL_ADS_COMPLETED -> finish()
            else -> {}
        }
    }

    private fun addCloseButton() {
        val frame = root ?: return
        if (closeButton != null) return
        val d = activity.resources.displayMetrics.density
        val b = TextView(activity).apply {
            text = "Close ad  ✕"
            textSize = 20f
            setTextColor(Color.WHITE)
            setPadding((22 * d).toInt(), (12 * d).toInt(), (22 * d).toInt(), (12 * d).toInt())
            background = GradientDrawable().apply { setColor(0xE6000000.toInt()); cornerRadius = 14 * d; setStroke((4 * d).toInt(), 0xFFFACC15.toInt()) }
            isFocusable = true
            isFocusableInTouchMode = true
            isClickable = true
            setOnClickListener { finish() }
        }
        closeButton = b
        // Tells the ad's view measurement that this button is a close button, not something hiding the ad.
        container?.registerFriendlyObstruction(sdk.createFriendlyObstruction(b, FriendlyObstructionPurpose.CLOSE_AD, "Close button"))
        val m = (28 * d).toInt()   // inside the TV's safe edge
        frame.addView(b, FrameLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.TOP or Gravity.END).apply { setMargins(m, m, m, m) })
        b.requestFocus()
    }

    /**
     * While an ad is up no key reaches the game below, or the ad's own links ("Learn more", the ad-choices
     * icon): a child must not end up in a browser. Once 5 s are over, OK and Back both close the ad.
     */
    fun onKey(event: KeyEvent): Boolean {
        if (!showing) return false
        val up = event.action == KeyEvent.ACTION_UP
        when (event.keyCode) {
            KeyEvent.KEYCODE_VOLUME_UP, KeyEvent.KEYCODE_VOLUME_DOWN, KeyEvent.KEYCODE_VOLUME_MUTE -> return false
            KeyEvent.KEYCODE_BACK, KeyEvent.KEYCODE_ESCAPE,
            KeyEvent.KEYCODE_ENTER, KeyEvent.KEYCODE_SPACE -> if (up && canClose) finish()
        }
        return true
    }

    fun pause() { away = true; if (showing) manager?.pause() }
    fun resume() { away = false; if (showing) manager?.resume() }

    fun destroy() { showing = false; clear() }

    private val finishLater = Runnable { if (showing) { Log.w(LOG, "tv ad took too long"); finish() } }

    private fun finish() {
        if (!showing) return
        showing = false
        clear()
        onClosed()
        load()   // the next one
    }

    private fun clear() {
        main.removeCallbacks(loadTimeout)
        main.removeCallbacks(finishLater)
        val m = manager; val l = loader; val c = container; val p = player; val r = root
        manager = null; loader = null; container = null; player = null; root = null; closeButton = null
        loading = false; loadedAt = 0L; canClose = false
        runCatching { m?.destroy() }
        runCatching { p?.release() }
        runCatching { c?.destroy() }
        runCatching { l?.release() }
        (r?.parent as? ViewGroup)?.removeView(r)
    }

    /** The video itself. IMA draws "Ad", the countdown and Skip over it. */
    private inner class Player(frame: FrameLayout) : VideoAdPlayer {
        private val callbacks = ArrayList<VideoAdPlayer.VideoAdPlayerCallback>()
        private var info: AdMediaInfo? = null
        private var playing = false
        private var prepared = false
        private var resumeAt = 0
        private val video = VideoView(activity).apply {
            // The keys belong to the ad's own buttons
            isFocusable = false
            isFocusableInTouchMode = false
            setOnPreparedListener {
                prepared = true
                if (resumeAt > 0) seekTo(resumeAt)
                info?.let { i -> callbacks.toList().forEach { c -> c.onLoaded(i) } }
            }
            setOnCompletionListener { playing = false; info?.let { i -> callbacks.toList().forEach { c -> c.onEnded(i) } } }
            setOnErrorListener { _, _, _ -> playing = false; info?.let { i -> callbacks.toList().forEach { c -> c.onError(i) } }; true }
        }
        private val tick = object : Runnable {
            override fun run() {
                val i = info
                if (!playing || i == null) return
                val at = adProgress
                callbacks.toList().forEach { it.onAdProgress(i, at) }
                main.postDelayed(this, 250)
            }
        }

        init {
            frame.addView(video, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT, Gravity.CENTER))
        }

        override fun loadAd(ad: AdMediaInfo, pod: AdPodInfo) { info = ad }

        override fun playAd(ad: AdMediaInfo) {
            val again = resumeAt > 0 && info === ad   // coming back to the same ad after a pause
            info = ad
            if (!again) { prepared = false; resumeAt = 0; video.setVideoPath(ad.url) }
            video.start()
            playing = true
            callbacks.toList().forEach { if (again) it.onResume(ad) else it.onPlay(ad) }
            main.removeCallbacks(tick)
            main.post(tick)
        }

        override fun pauseAd(ad: AdMediaInfo) {
            resumeAt = video.currentPosition.coerceAtLeast(1)
            playing = false
            video.pause()
            callbacks.toList().forEach { it.onPause(ad) }
        }

        override fun stopAd(ad: AdMediaInfo) { playing = false; resumeAt = 0; video.stopPlayback() }

        override fun release() {
            playing = false
            main.removeCallbacks(tick)
            callbacks.clear()
            video.stopPlayback()
        }

        override fun addCallback(c: VideoAdPlayer.VideoAdPlayerCallback) { callbacks.add(c) }
        override fun removeCallback(c: VideoAdPlayer.VideoAdPlayerCallback) { callbacks.remove(c) }

        override fun getAdProgress(): VideoProgressUpdate =
            if (!prepared || video.duration <= 0) VideoProgressUpdate.VIDEO_TIME_NOT_READY
            else VideoProgressUpdate(video.currentPosition.toLong(), video.duration.toLong())

        override fun getVolume(): Int {
            val am = activity.getSystemService(Activity.AUDIO_SERVICE) as android.media.AudioManager
            val max = am.getStreamMaxVolume(android.media.AudioManager.STREAM_MUSIC)
            return if (max <= 0) 0 else am.getStreamVolume(android.media.AudioManager.STREAM_MUSIC) * 100 / max
        }
    }
}
