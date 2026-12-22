<p align="center">
  <img src="assets/logo.png" width="128" alt="Updatior logo">
</p>

<h1 align="center">Updatior</h1>

<p align="center">
  One place to track and install updates for your Android apps and root modules, from almost any store.<br>
  Material&nbsp;3&nbsp;Expressive design, written in Rust.
</p>

<p align="center">
  <a href="https://github.com/vrayen76/updatior-releases/releases/latest"><img src="https://img.shields.io/github/v/release/vrayen76/updatior-releases?color=f4a8c8&label=latest" alt="Latest release"></a>
  <a href="https://github.com/vrayen76/updatior-releases/releases"><img src="https://img.shields.io/github/downloads/vrayen76/updatior-releases/total?color=c9b6ff" alt="Downloads"></a>
  <img src="https://img.shields.io/badge/Android-8.0%2B-3ddc84?logo=android&logoColor=white" alt="Android 8.0+">
</p>

<p align="center">
  <img src="assets/showcase.png" alt="Updatior screenshots">
</p>

This repository hosts the official **Updatior releases**: the signed APKs and their release
notes. Updatior checks this repository for its own updates.

## Download

1. Open the [latest release](https://github.com/vrayen76/updatior-releases/releases/latest).
2. Download `Updatior-<version>.apk` from *Assets*.
3. Open it on your phone and allow your browser or file manager to install apps if Android asks.

**Requirements:** Android 8.0 (API 26) or newer, on a 64-bit phone (`arm64-v8a`) or an `x86_64`
emulator. Phones with 16 KB memory pages are supported. 32-bit-only phones are not.

## Updating Updatior

Every release is signed with the same key, so a new version installs over the old one and keeps
your tracked apps and settings. You don't need to come back here:

- Updatior looks for a new version when it opens, and shows a notification when one is out.
- *Settings → Check for app updates* lists every release's notes and installs the newest
  one with your install method (Android installer, root, Shizuku or another installer).

## What it does

- **Tracks apps and modules from many sources**: GitHub, GitLab, Codeberg and other Gitea or
  Forgejo servers, F-Droid, IzzyOnDroid, Google Play, APKPure, APKMirror, Aptoide, Uptodown, Galaxy Store,
  and Magisk / KernelSU / APatch modules with an update link.
- **Finds updates for the apps already on your phone**, even ones you don't track: the *Updates*
  page lists each store's newer build on its own row (GitHub, GitLab, F-Droid, IzzyOnDroid,
  Aptoide, APKPure, APKMirror, Play), and *Settings → Sources* turns each store, system apps,
  apps from app stores and disabled apps on or off. APKMirror's API is built in, so its results
  are exact (version codes, signatures, processor) with nothing to set up; you can add a key of
  your own there to use instead.
- **Updates in one tap, inside the app**: picks the right APK for your phone's processor,
  downloads it, and installs it. *Update all* downloads several apps at once (you choose how
  many in *Settings → Performance*), and install prompts come one at a time. Downloads continue
  in the background, with their progress in a notification, and resume after a dropped
  connection.
- **Safe installs**: checks that each file is the right app, isn't older than what you have, and
  is signed with the same key.
- **Install methods**: the Android installer, root (Magisk, KernelSU, APatch), Shizuku (forks
  included), or another installer app such as SAI or App Manager.
- **Hide apps, ignore a version, pin apps**, and import or export your list.
- **Installed apps** (top of *Updates*): open, hide or uninstall any app, or several at once.
- **Make it yours**: colour themes with pure black, fonts, text size, corner roundness, motion,
  eight app icons, and what the *Updates* rows show.
- **Performance settings**: screen refresh rate (30, 60, 90, 120 Hz or the fastest your screen
  has), animations and scan speed.
- **APK Builder (Beta)**: turn an app's source code into an APK, whatever it's built with:
  Java and Kotlin (Gradle), Flutter, React Native and Expo, Capacitor, Cordova, Rust
  (cargo-apk), .NET MAUI and Kivy, or the project's own CI workflow when it uploads an APK.
  Paste a link from GitHub, GitLab, Codeberg or another Forgejo / Gitea server (or pick one of
  your own repositories), and Updatior builds it on that host's CI with your account, or on
  your phone through Termux (Java and Kotlin apps), then offers to install it. You can follow the log while it builds, and builds
  keep going in the background. Other developers' projects are forked to your account first. A **Build Assistant**, with your own AI
  provider and key (Anthropic, OpenAI or any OpenAI-compatible server), explains failed builds
  and can try a fix on a separate branch. GitHub, GitLab and a Forgejo server have been
  tried with real accounts, and Termux builds with a real app; Codeberg hasn't been yet.
- **Package installer** (*Settings → Extra features*): install APK, XAPK, APKM, APKS and
  split-APK files from a file or a link, with the parts that fit your phone picked for you and
  OBB data put in place.

## Permissions

| Permission | Why |
| --- | --- |
| Internet, network state | Checking stores and downloading updates |
| Install and delete apps | Installing updates; *Uninstall* from the app menu |
| See all installed apps | Finding updates for the apps on your phone |
| Notifications | Download progress and "updates available" |
| Foreground service (data sync) | Keeping downloads running in the background |
| Ignore battery optimisations | Asked once, so Android doesn't pause downloads |
| Shizuku | Only if you choose Shizuku as the install method |
| Vibration | Haptic feedback |
| Run commands in Termux | Only for APK Builder builds on your phone, after you allow it |

Updatior has no accounts of its own, ads or analytics. It talks only to the stores and
repositories you track, and keeps your list on your phone. If you link a GitHub, GitLab,
Codeberg or Forgejo account, or an AI provider, for the APK Builder, its token or key stays
encrypted on your phone and is sent only to that service.

## Verify the APK

Every release is signed with this certificate (SHA-256):

```
26:80:60:6D:B5:41:00:A1:D2:74:85:54:32:8E:1C:AF:88:FE:1B:67:40:92:C7:13:23:BE:2F:6B:3E:73:0E:48
```

Check a download with `apksigner verify --print-certs Updatior-<version>.apk`.

## Changes

See [CHANGELOG.md](CHANGELOG.md) or each [release](https://github.com/vrayen76/updatior-releases/releases).

## Feedback

Found a bug or have an idea? [Open an issue](https://github.com/vrayen76/updatior-releases/issues)
with your phone model, Android version and Updatior version (*Settings → About*).
