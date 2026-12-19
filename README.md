# ENTITY ZERO

**WOLF STUDIO presents — Break the curse. Survive the darkness.**

An original offline first-person supernatural horror game for Android. Explore an abandoned containment facility, collect flashlight cells, match cursed sigils and break three seals before the Entity finds you.

[**Download ENTITY ZERO v1.0 (signed APK)**](https://github.com/Black7i77/ENTITY-ZERO/raw/refs/heads/main/downloads/ENTITY-ZERO-v1.0.apk)

<p><img src="screenshots/home.jpg" width="48%" alt="Title screen"> <img src="screenshots/play.jpg" width="48%" alt="First-person gameplay"></p>
<p><img src="screenshots/shrine.jpg" width="48%" alt="Cursed shrine"> <img src="screenshots/puzzle.jpg" width="48%" alt="Sigil matching puzzle"></p>

## Install

Download the APK and open it on Android 8.0+ with an updated Android System WebView. If Android asks for permission to install apps from your browser or file manager, grant that permission only if you trust the file and disable it after installation.

SHA-256: `cf3bde3fee58063238296d596be7633143e5274bbdf7a6ecef831a6a233264c8`

## How to play
- Play in landscape orientation. Use the left joystick to move and strafe; drag the right side of the screen to turn.
- Follow the compass and minimap to the three shrines. When near one, tap BREAK SEAL and choose the sigil that matches. Incorrect choices raise dread.
- The horned Entity hunts through the maze. It responds to movement noise, line of sight and flashlight use; repeated sprinting increases its hearing range and pursuit difficulty.
- Tap LIGHT to toggle the flashlight. Pick up cells to recharge the battery. Hold RUN to sprint while stamina lasts.
- Break all three seals, return to the containment exit and tap ESCAPE.
- Settings include sound, haptic feedback and reduced scare effects. Best escape time, runs and wins are saved locally.

This is fictional supernatural horror; it contains occult-inspired imagery, scares and sudden sounds, not actual rituals. No internet, ads, account, purchases or runtime permissions are required.

## Build from source
Open in Android Studio with JDK 17, Android SDK 35, Gradle 8.9 and Android Gradle Plugin 8.7.3. Sync the project and select Build > Build APK(s), or run `gradle assembleDebug`.
The game uses a native Android WebView with an entirely local JavaScript first-person raycaster, procedural artwork and synthesized sound. Android 8.0+ with an updated Android System WebView is required. The distributed APK uses a project signing key, which is excluded from this repository. An APK signed with a different key cannot update that distributed APK in-place.

## Test
Run `node tests/test-core.cjs` in the project folder for deterministic simulation tests.
The v1.0 APK passed Android signature and alignment verification, plus simulation and headless Chromium gameplay/menu tests. Physical Android device, hardware performance, audio and haptics have not been verified.

## Licence

Original code and documentation are [source-available under the ENTITY-ZERO Non-Commercial Licence 1.0](LICENSE). Free personal and educational use, modification and sharing are permitted for non-commercial purposes with attribution. Commercial use, including resale and internal business use, requires prior written permission. Third-party terms and earlier grants remain in force. [Previous licence](https://github.com/Black7i77/ENTITY-ZERO/blob/45f076a9b1df28ffcd0066d748e8f576df926919/LICENSE). See [licensing details](LICENSING.md).
