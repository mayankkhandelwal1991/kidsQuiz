plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
// Add the Google services Gradle plugin
    id("com.google.gms.google-services")

}

android {
    namespace = "com.mk.kidsquiz"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.mk.kidsquiz"
        minSdk = 24
        targetSdk = 36
        versionCode = 27
        versionName = "1.0.25"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
    }

    buildTypes {
        release {
            // R8: removes unused code + resources (much smaller download).
            // Keep rules for the WebView bridge are in proguard-rules.pro.
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            // Put the native libraries' symbol tables into the .aab so Play
            // can read crash/ANR stack traces in native code (androidx). Needs the NDK installed (SDK Manager -> SDK Tools).
            ndk {
                debugSymbolLevel = "SYMBOL_TABLE"
            }
        }
    }
    compileOptions {
        // Needed by the IMA SDK (TV ads) from 3.37.0
        isCoreLibraryDesugaringEnabled = true
        sourceCompatibility = JavaVersion.VERSION_11
        targetCompatibility = JavaVersion.VERSION_11
    }
    kotlinOptions {
        jvmTarget = "11"
    }
    buildFeatures {
        compose = true
    }
}

dependencies {

    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.androidx.activity.compose)
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.ui)
    implementation(libs.androidx.ui.graphics)
    implementation(libs.androidx.ui.tooling.preview)
    implementation(libs.androidx.material3)

    implementation("com.google.android.gms:play-services-ads:25.5.0")

    // Android TV video ads (TvAds.kt): AdMob does not support TV. On Google Play's list of
    // self-certified ad SDKs for children's apps (3.25.1 or later).
    implementation("com.google.ads.interactivemedia.v3:interactivemedia:3.40.0")
    coreLibraryDesugaring("com.android.tools:desugar_jdk_libs:2.1.5")

    // No AdMob mediation adapters (removed in 1.0.22, Dec 2026). Google Play rejected
    // the app under the Families policy for ad content above the app's rating. Our
    // G rating limit and AdMob's category blocks only cover Google's own ads, not
    // the ads of mediated networks (Chartboost, Unity, Liftoff, DT Exchange were here).

    // Google Sign-In (Credential Manager + Sign in with Google). Replaces the
    // deprecated play-services-auth GoogleSignIn API.
    implementation("androidx.credentials:credentials:1.3.0")
    implementation("androidx.credentials:credentials-play-services-auth:1.3.0")
    implementation("com.google.android.libraries.identity.googleid:googleid:1.1.1")

    // Import the Firebase BoM
    implementation(platform("com.google.firebase:firebase-bom:34.16.0"))
    // When using the BoM, don't specify versions in Firebase dependencies
    implementation("com.google.firebase:firebase-analytics")

    implementation("com.google.android.play:app-update-ktx:2.1.0")
    // Google Play In-App Review: the native star-rating sheet inside the app
    implementation("com.google.android.play:review-ktx:2.0.2")
    // Play Install Referrer: after installing from a friend's challenge link, open that game once
    implementation("com.android.installreferrer:installreferrer:2.2")

    // In dependencies block
    implementation("com.google.firebase:firebase-messaging-ktx:24.1.0")

    testImplementation(libs.junit)
    androidTestImplementation(libs.androidx.junit)
    androidTestImplementation(libs.androidx.espresso.core)
    androidTestImplementation(platform(libs.androidx.compose.bom))
    androidTestImplementation(libs.androidx.ui.test.junit4)
    debugImplementation(libs.androidx.ui.tooling)
    debugImplementation(libs.androidx.ui.test.manifest)
}