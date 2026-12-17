# Times Health+ preview mobile build and installation

This is an independent portfolio preview. The Android and iOS applications are Capacitor shells of the live website, not fully native healthcare products. No healthcare booking, payments or sensitive records are processed by this site.

## Install

- Open https://times-health.anchit-tandon.com/get on a phone.
- Android: download the published debug-signed APK, review its source, install, and restore the browser's permission for unknown-source installation. It is not a Play Store release. Verify SHA-256 against the GitHub release's SHA256SUMS.txt.
- iPhone: Safari Add to Home Screen or download the single removable Web Clip profile. In Settings review the unsigned profile and install only if you agree. The profile adds no device management, network configuration, certificates or permissions.
- iOS IPA: use your own Apple signing credentials with a supported sideloader. The IPA is unsigned and is not directly installable.

## Build and install from a Mac (personal Apple signing)
Prerequisites: Node 22, Xcode, a connected and trusted iPhone, Developer Mode, an Apple ID added in Xcode. In the repository root run:
```sh
git switch times-health-plus/security-foundation
cd mobile
npm install
npx cap add ios --packagemanager SPM
npx cap sync ios
npx cap open ios
```
If ios/ already exists skip cap add. In Xcode select App, Signing & Capabilities, Automatically manage signing, your Personal Team and a unique bundle identifier if necessary. Select your connected iPhone and Run. Free personal-team builds expire after Apple's provisioning period (typically 7 days); rebuild to renew. A TestFlight release requires an existing eligible Apple developer account and App Store Connect app record; do not purchase one automatically.

## Android local build
```sh
cd mobile
npm install
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```
Requires JDK 21 and Android SDK. Skip cap add if android/ exists. The debug APK is in app/build/outputs/apk/debug/. For commercial release use a unique stable project-owned keystore in protected CI secrets, not another project's signing key.

## CI and verification
The existing times-health-mobile.yml builds Android and unsigned iOS and publishes the assets with checksums to the times-health-preview prerelease. /get checks actual asset availability. A stable signed release, device-level test, and commercial healthcare integrations are separate release gates.
