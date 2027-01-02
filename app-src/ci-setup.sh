#!/bin/sh
# CI only: AGP 9.5 needs Gradle >= 9.6 and build-tools 36; workflow pins older.
set -e
[ -n "$CI" ] || exit 0
curl -fsSL -o /tmp/gradle.zip https://services.gradle.org/distributions/gradle-9.9.2-bin.zip
unzip -q -o /tmp/gradle.zip -d /tmp
printf '#!/bin/sh\nexec /tmp/gradle-9.9.2/bin/gradle "$@"\n' > src-tauri/gen/android/gradlew
chmod +x src-tauri/gen/android/gradlew
yes | sdkmanager "build-tools;36.0.0" "platforms;android-37" >/dev/null 2>&1 || true
# Point tauri-android project at this machine's cargo registry copy.
(cd src-tauri && cargo fetch >/dev/null 2>&1) || true
TAURI_ANDROID=$(ls -d "$HOME"/.cargo/registry/src/*/tauri-*/mobile/android 2>/dev/null | sort | tail -1)
if [ -n "$TAURI_ANDROID" ]; then
  printf "include ':tauri-android'\nproject(':tauri-android').projectDir = new File(\"%s\")\n" "$TAURI_ANDROID" > src-tauri/gen/android/tauri.settings.gradle
fi
echo "ci-setup done: gradle 9.9.2, tauri-android=$TAURI_ANDROID"
