# Ko Thin Cha Android handoff

This directory contains the offline Android wrapper for the lesson prototype.

## Runtime contract

- App ID: `com.kothincha.lesson`
- Android-first; no learner login.
- Lesson assets are bundled in `www/`; internet is not required.
- The wrapper includes Capacitor Haptics, Filesystem, and Share plugins.
- Camera and vibration permissions are declared in the Android manifest.
- The lesson viewport is fixed and safe-area aware; do not reintroduce page
  scrolling to solve layout problems.

## Source of truth

Edit the standalone source prototype first, then copy/sync it into the native
project. The lesson hub and each packaged lesson are separate entry points:

```sh
cp ../Fraction-Lesson-Path.html www/index.html
cp ../Lesson1-cutting-prototype.html www/lesson1.html
cp ../Lesson2-fraction-prototype.html www/lesson2.html
npx cap sync android
```

Keep the bundled fonts, sound directory, and HTML behavior together. A lesson
is not ready for packaging until it has been tested in the browser and in the
Android wrapper.

## Debug APK build

The current development machine uses Java 21 and Android API 35:

```sh
cd android
JAVA_HOME='/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home' \
ANDROID_HOME='/Users/htet/Library/Android/sdk' \
ANDROID_SDK_ROOT='/Users/htet/Library/Android/sdk' \
./gradlew assembleDebug
```

Output:

`android/app/build/outputs/apk/debug/app-debug.apk`

This is a debug APK for device testing, not a production-signed release.

## Device QA gate before an APK rebuild

Test source HTML first, then test the packaged Android build. Do not rebuild
for documentation-only changes.

- No page scrolling on activity, comparison, feedback, completion, or
  certificate screens.
- Progress controls clear the Android status area; fixed bottom panels clear
  system navigation.
- On every exercise: unanswered, correct, and incorrect states keep **both**
  answer choices wholly visible above the feedback panel.
- Feedback actions stay centered, within the viewport, and tappable.
- Cutting: handle/scissors targets do not collide with the object or one
  another; top and side rulers retain independent positions.
- Completion Continue opens the next lesson; completed lessons remain
  reopenable from the hub.
- Certificate capture, retry, local save/share, card/photo radii, and progress
  marks match in the downloaded image.
- Test offline after installation; fonts, approved sounds, and lesson assets
  must still load.
