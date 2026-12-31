package com.mk.kidsquiz

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class TvAdTagTest {
    private val real = "https://pubads.g.doubleclick.net/gampad/ads?iu=/123/tv&sz=1920x1080&output=vast&env=vp&correlator="

    @Test fun offShowsNothing() = assertNull(TvAdTag.pick("off", real, debug = false, testDevice = true, now = 1))

    @Test fun testAdsNeverReachRealFamilies() {
        assertNull(TvAdTag.pick("test", real, debug = false, testDevice = false, now = 1))
        assertEquals(TvAdTag.SAMPLE + 1, TvAdTag.pick("test", "", debug = false, testDevice = true, now = 1))
    }

    @Test fun debugAndTestDevicesNeverCallTheLiveTag() {
        assertEquals(TvAdTag.SAMPLE + 1, TvAdTag.pick("live", real, debug = true, testDevice = false, now = 1))
        assertEquals(TvAdTag.SAMPLE + 1, TvAdTag.pick("live", real, debug = false, testDevice = true, now = 1))
    }

    @Test fun liveTagIsAlwaysChildSafe() {
        val bad = real + "5&tfat=0&npa=0&TFCD=0&rdid=abc&is_lat=0&idtype=adid"
        assertEquals(
            "https://pubads.g.doubleclick.net/gampad/ads?iu=/123/tv&sz=1920x1080&output=vast&env=vp&max_ad_duration=30000&tfat=1&npa=1&correlator=7",
            TvAdTag.pick("live", bad, debug = false, testDevice = false, now = 7)
        )
        assertTrue(TvAdTag.childSafe("$real&max_ad_duration=15000", 7)!!.split("max_ad_duration").size == 2)
    }

    @Test fun otherServersAreRefused() {
        listOf("", "nonsense", "http://pubads.g.doubleclick.net/gampad/ads?iu=/1/a", "https://ads.example.com/vast?iu=/1/a",
            "https://pubads.g.doubleclick.net.evil.com/x?iu=/1/a", "https://evil.com/.g.doubleclick.net/?iu=/1/a",
            "https://pubads.g.doubleclick.net/gampad/ads?sz=1x1").forEach { assertNull(it, TvAdTag.childSafe(it, 1)) }
    }
}
