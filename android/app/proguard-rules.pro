# Preserve classes related to react-native-config
-keep class com.reactnativeconfig.** { *; }
-keep class com.lugg.ReactNativeConfig.** { *; }
-dontwarn com.reactnativeconfig.**
-dontwarn com.lugg.ReactNativeConfig.**

# Preserve React Native Core
-keep public class com.facebook.react.** { *; }
-dontwarn com.facebook.react.**
-keep public class com.facebook.hermes.** { *; }
-dontwarn com.facebook.hermes.**

# Preserve classes related to OkHttp (used for network requests)
-keep class okhttp3.** { *; }
-keep class retrofit2.** { *; }
-keep class com.squareup.okhttp3.** { *; }
-dontwarn okhttp3.**
-dontwarn retrofit2.**

# Preserve the application package class (where BuildConfig is referenced)
-keep class com.advait_b2b.BuildConfig { *; }
