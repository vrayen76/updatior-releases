<p align="center">
  <img src="assets/logo.png" width="128" alt="Updatior logo">
</p>

<h1 align="center">Updatior </h1>

<p align="center">
  <b>Stop updating your Android apps one by one.</b><br>
  One app that finds, downloads and installs updates for your apps and root modules, from almost any store.
</p>

<p align="center">
  <a href="https://github.com/vrayen76/updatior-releases/releases/latest"><img src="https://img.shields.io/github/v/release/vrayen76/updatior-releases?color=f4a8c8&label=latest" alt="Latest release"></a>
  <a href="https://github.com/vrayen76/updatior-releases/releases"><img src="https://img.shields.io/github/downloads/vrayen76/updatior-releases/total?color=c9b6ff" alt="Downloads"></a>
  <img src="https://img.shields.io/badge/Android-8.0%2B-3ddc84?logo=android&logoColor=white" alt="Android 8.0+">
  <img src="https://img.shields.io/badge/ads%20%26%20analytics-none-ffc3ae" alt="No ads or analytics">
</p>

<p align="center">
  <a href="https://github.com/vrayen76/updatior-releases/releases/latest"><img src="https://img.shields.io/badge/Download_the_APK-f4a8c8?style=for-the-badge&logo=android&logoColor=2e0f2b" height="44" alt="Download the APK"></a>
</p>

<p align="center">
  <a href="https://vrayen76.github.io/updatior-releases/updatior-promo.mp4"><img src="assets/promo-preview.webp" width="320" alt="Updatior in action: every update and every source in one place, Update all, and the APK Builder"></a>
</p>

<p align="center">
  <a href="https://vrayen76.github.io/updatior-releases/updatior-promo.mp4"><b>Watch the 29-second video with sound</b></a> or <a href="https://vrayen76.github.io/updatior-releases/"><b>visit the website</b></a>
</p>

## Why Updatior

- **Every store in one list.** It checks the apps already on your phone against GitHub, GitLab,
  F-Droid, IzzyOnDroid, Aptoide, APKPure, APKMirror and Google Play.
- **Update all.** It picks the right APK for your phone, downloads several at once and installs
  them. Root and Shizuku install silently; otherwise Android asks you to confirm each app.
- **Paste a link, track an app.** Repositories, store pages, package names and root modules all work.
- **Safe installs.** Each file is checked before installing: the right app, not older, signed with
  the same key.
- **On your schedule.** It checks when you choose and tells you how many updates are waiting. Start them
  from the notification, or from a widget on your home screen.
- **Know what you install.** Check who signed an APK, whether it was changed and whether it fits your phone.
- **Tidy.** Back up your apps as APKs, look up every past update and clear out old installers.
- **No APK? Build it.** The APK Builder (Beta) turns an app's source code into an APK.
- **Download anything.** A full download manager for files, and a media downloader for videos and
  photos, both from a link.
- **No ads, no analytics.** Your app list stays on your phone.

## Install it

1. Open the [latest release](https://github.com/vrayen76/updatior-releases/releases/latest) on your phone.
2. Download `Updatior-<version>.apk` from *Assets*.
3. Open the file, and allow your browser or file manager to install apps if Android asks.

**Requirements:** Android 8.0 (API 26) or newer, on a 64-bit phone (`arm64-v8a`) or an `x86_64`
emulator. Phones with 16 KB memory pages are supported. 32-bit-only phones are not.

### First things to try

1. Open **Updates** and tap *Check now* to see what's out of date on your phone.
2. Tap *Update all*, or *Update* on a single app.
3. On **Home**, tap *Add app* and paste a link to any app's GitHub, GitLab or store page.
4. Choose your colours and app icon in *Settings → Appearance*.
5. Long-press your home screen, choose *Widgets* and add one of Updatior's.

## Screenshots

<p align="center">
  <img src="assets/showcase.png" alt="Updatior screenshots: Home, Updates, the long-press menu, Builder, Settings, Appearance, Media Downloader, Download Manager, Customize Your Widgets, Sounds, Dynamic island, Update scheduler, APK security, Free up space and the light theme">
</p>

## Good to know

- **Google Play**: Updatior reads the version on the Play listing and downloads the matching copy
  from APKPure or Aptoide, because Play itself needs a Google account sign-in. When neither has
  that version, *Update* opens the app's Google Play page. This source is marked Alpha.
- **APKMirror**: *Open* takes you to the release page in your browser, where you download the file.
- **APK Builder**: builds run on GitHub, GitLab or Forgejo with your own account, or on your phone
  through Termux for Java and Kotlin apps. It's a Beta, and not every project type has been tried yet.

## Updating Updatior

Every release is signed with the same key, so a new version installs over the old one and keeps
your tracked apps and settings. You don't need to come back here:

- Updatior looks for a new version when it opens, and shows a notification when one is out.
- *Settings → Check for app updates* lists every release's notes and installs the newest
  one with your install method (Android installer, root, Shizuku or another installer).

## Everything it does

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
- **Installed apps** (top of *Updates*): open, export, check, hide or uninstall any app, and hide or
  uninstall several at once.
- **Make it yours**: colour themes with pure black, fonts, text size, corner roundness, motion,
  eight app icons, and what the *Updates* rows show. Android's own text size and *Remove
  animations* count too.
- **Performance settings**: screen refresh rate (30, 60, 90, 120 Hz or the fastest your screen
  has), animations and scan speed.
- **Sound effects** (*Settings → Look and performance → Sounds*, off until you turn them on): a tune
  when Updatior opens, and a sound of its own for every kind of tap, switch, tab, slider and page, and
  for what happens, such as updates found, an app updated or a problem. Four styles (Bubbles,
  Marimba, Crystal, Arcade), their own volume, and a list to hear each one. They follow the media
  volume, let music play on, and stay quiet on silent or vibrate unless *Also on silent* is on.
- **Dynamic island** (*Settings → Look and performance → Dynamic island*): with
  [Essentials](https://github.com/sameerasw/essentials) on your phone, its island shows how far
  checks, updates, APK builds and downloads are, with their buttons, lists the updates that are
  waiting, and offers to download links you copy (by itself with Shizuku or root, or Android 9 and
  older; otherwise with a tap on the *Link* card in the island's overview). Allow Updatior in
  Essentials under *Island apps*. Every part can be turned on and off, in Updatior and, for the main
  ones, in Essentials.
- **Home screen widgets**, resizable and drawn by Android itself: *Installed Apps* (number and list
  of updates, *Check for Updates*, *Update All*), *Home Screen Apps* (the apps you added, with
  *Update All* when there is something to update), *Update Counter* and *Quick Actions*.
  *Settings → Look and performance → Customize Your Widgets* sets their colours, layout, contents
  and buttons before you add them. Each widget keeps its own look: change it with its *Customize*
  button, or by long-pressing it (Android 12 and later). *Check for Updates* checks the apps that
  widget is about, and they can check in the background a few times a day.
- **Update scheduler** (*Settings → Update scheduler*): checks every few hours or at a time of day on
  the days you pick, for all installed apps or only the ones you choose, also on Wi-Fi or while
  charging only. The notification says how many updates there are, with *View* and *Update all*.
  With root or Shizuku it can install them by itself.
- **Notifications with working buttons**: *Update* starts without opening Updatior, running
  updates can be paused, resumed and cancelled from their notification, and so can a check that
  a widget started be cancelled.
- **Update history** (*Settings → Update history*): every app update with both versions, the date
  and time and its result, by Updatior or by another store.
- **APK export** (*Settings → Extra features*, or long-press an installed app): save installed apps to
  Downloads or a folder you choose, or share them. Split apps are saved with all their parts.
- **APK security** (*Settings → Extra features*): signatures, signing certificates and whether they
  changed, SHA-256 and other checksums, and warnings about suspicious files or ones that don't fit
  your phone. It isn't a virus scan.
- **Free up space** (*Settings → Extra features*): old installers, exact duplicates, unfinished
  downloads, empty folders and leftovers of removed apps, with their sizes. You see every
  file first and choose, and nothing is deleted until you confirm.
- **AI Assistant** (optional, *Settings → AI Assistant*): with your own provider and key (Anthropic,
  OpenAI or any OpenAI-compatible server), it sums up changelogs, explains errors, failed builds and
  APK checks, and answers questions in *Settings → Troubleshooting*. Nothing is sent until you tap
  its button.
- **APK Builder (Beta)**: turn an app's source code into an APK, whatever it's built with:
  Java and Kotlin (Gradle), Flutter, React Native and Expo, Capacitor, Cordova, Rust
  (cargo-apk), .NET MAUI and Kivy, or the project's own CI workflow when it uploads an APK.
  Paste a link from GitHub, GitLab, Codeberg or another Forgejo / Gitea server (or pick one of
  your own repositories), and Updatior builds it on that host's CI with your account, or on
  your phone through Termux (Java and Kotlin apps), then offers to install it. You can follow the log while it builds, and builds
  keep going in the background. Other developers' projects are forked to your account first. The **AI Assistant** explains failed builds
  and can try a fix on a separate branch. GitHub, GitLab and a Forgejo server have been
  tried with real accounts, and Termux builds with a real app; Codeberg hasn't been yet.
- **Package installer** (*Settings → Extra features*): install APK, XAPK, APKM, APKS and
  split-APK files from a file or a link, with the parts that fit your phone picked for you and
  OBB data put in place.
- **Download Manager** (*Settings → Extra features*): download any file by its link, over 1 to 32
  connections, with pause, resume, automatic retries, a queue, a speed limit and *Wi-Fi only*. It
  goes on exactly where it stopped after a lost connection, a closed app or a restarted phone, when
  the server allows it, and keeps going with the screen off. Reads files shared with everyone on
  MediaFire, Google Drive, Dropbox, MEGA, OneDrive, Box, pCloud, Pixeldrain and Yandex Disk,
  releases and files on GitHub, GitLab, Codeberg, other Forgejo and GitLab servers and Bitbucket,
  plus SourceForge, Hugging Face, Zenodo, the Internet Archive and links straight to a file.
  *Intercept browser downloads* offers Updatior to browsers that can hand downloads to another
  app, such as Firefox (Chrome can't). Files that need an account, a password, a wait or an "I'm
  not a robot" check can't be downloaded. Codeberg, OneDrive, SharePoint, pCloud,
  Pixeldrain, Yandex Disk and tmpfiles.org haven't been tried with real files yet.
- **Media Downloader** (*Settings → Extra features*): save videos, photos, carousels, GIFs and
  sound from a link you paste or share to Updatior, in the best quality the source has (1080p,
  1440p, 4K and above). It runs on your phone alone, without a server or an account. Tried with
  public posts from YouTube, Instagram, TikTok, Facebook (videos), X, Pinterest, Threads, Bluesky,
  Reddit, Tumblr, Imgur, Flickr, Vimeo, LinkedIn, Dailymotion, Streamable, TED, Twitch (clips),
  SoundCloud, Bandcamp, Wikimedia Commons and the Internet Archive, and links straight to a file.
  Private posts, stories, copy-protected videos, live streams and whole playlists can't be saved.
  Reddit, and now and then TikTok, check your browser first: their page then opens in Updatior for
  a moment.

## Permissions

| Permission | Why |
| --- | --- |
| Internet, network state | Checking stores, downloading updates and files, and waiting for Wi-Fi |
| Install and delete apps | Installing updates; *Uninstall* from the app menu |
| See all installed apps | Finding updates for the apps on your phone |
| Notifications | Download progress and "updates available" |
| Foreground service (data sync) | Keeping downloads, and checks and updates you start from a widget, running in the background |
| Ignore battery optimisations | Asked once, so Android doesn't pause downloads |
| Shizuku | Only if you use Shizuku: installing without questions, and noticing links you copy for the dynamic island |
| Keep the phone awake | While downloads, builds, checks or updates run in the background |
| Storage (Android 10 and older) | Saving files, and *Free up space* |
| All files access (Android 11 and later) | Only for *Free up space*, after you turn it on in Android's settings |
| Update without asking (Android 12 and later) | Updating apps that Updatior installed itself |
| Run at startup | Going on with unfinished downloads, scheduled checks and the widgets' checks after the phone restarts |
| Vibration | Haptic feedback |
| Run commands in Termux | Only for APK Builder builds on your phone, after you allow it |

Updatior has no accounts of its own, ads or analytics. It talks only to the stores and
repositories you track and the sites whose links you give Download Manager or Media Downloader, and keeps your list on your phone. If you link a GitHub, GitLab,
Codeberg or Forgejo account, or an AI provider, its token or key stays encrypted on your phone and
is sent only to that service. The AI provider gets the text you ask about (a changelog, an error or
a check's result) when you tap an AI button, and nothing otherwise. Tokens and keys are only sent
over secure connections, and Android's own backup of Updatior holds your list and settings, not them.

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

## About this repository

This is the public home of Updatior: the signed APKs, their release notes and
[issues](https://github.com/vrayen76/updatior-releases/issues). Updatior checks it for its own updates. The source code is developed
in a separate, private repository.

**Making a video or writing about Updatior?** Everything you need is on this page, and questions
are welcome in the [issues](https://github.com/vrayen76/updatior-releases/issues).
