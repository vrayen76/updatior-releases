# Changelog

All notable changes to Updatior are listed here. Versions follow
[Semantic Versioning](https://semver.org).

## [2.1.0] - 2027-01-01

### Fixed
- Essentials Island update buttons now start work through Updatior's background service instead of opening the Updatior screen. Android can still show its own installer confirmation when the selected install method requires it.
- Home-screen widget Update and Update All buttons, including individual app rows, now start update work in the background without navigating into Updatior.
- Installed Apps now lists only apps discovered on the phone. Repositories and apps added manually remain in the Tracked Apps widget.
- Essentials Island and Quick Actions retain the combined update list, so manually tracked updates remain included in global update actions.
- Happy New Year 🎊 2027 🎊

## [2.0.0] - 2026-12-23

### Added
- **Dynamic island** (*Settings → Look and performance → Dynamic island*). Updatior is now an app of
  the dynamic island in [Essentials](https://github.com/sameerasw/essentials). Allow it once in
  Essentials, under *Island apps*.
  - Checks show how far they are and what they have found so far. Waiting updates are listed with
    both versions and an *Update* button each, *Update all*, *Check again* and *Later*.
  - Updates being installed, APK builds, media downloads and file downloads show their progress as a
    ring and a percentage, with *Pause*, *Cancel* or *Resume*. Results can be installed, opened or
    tried again from the island.
  - Copy a link in any app and the island offers to download it: posts and videos from the sites of
    Media Downloader (also only the sound), files, and apps and repositories to add to Updatior.
    Android 10 and later need Shizuku or root for that; without them, the *Link* card in the
    island's overview does it with one tap.
  - Four cards in the overview: updates, copied link, downloads and APK Builder.
  - Every part can be turned on and off, along with what pops up, how long results and offers
    stay, colours, version numbers and list length. The main switches are in Essentials too.
- **How far an APK build is**, on its page, in its notification and in the island: from the steps
  that are done, or, once a project was built before, from the time it took then.

### Fixed
- *Resume* and *Cancel* in the download notification are only about the files it paused or shows,
  not about ones you had paused in Updatior earlier.

## [1.9.5] - 2026-12-23

### Added
- **Sound effects** (*Settings → Look and performance → Sounds*, off at first). Updatior plays a
  short tune when it opens, and taps, buttons, switches, tabs, sliders, pages and what happens
  (a check, updates found, an app updated, a problem) each have a sound of their own.
  - 30 sounds in four styles: Bubbles, Marimba, Crystal and Arcade. Quick taps climb a scale, each
    tab has its own note, and a slider's ticks rise with it.
  - Their own volume, and a list to hear each one or all of them in a row.
  - They follow the media volume, let music play on, and stay quiet when the phone is on silent or
    vibrate, unless *Also on silent* is on.

## [1.9.1] - 2026-12-23

### Added
- **Many more Google Play updates.** Play is asked about every app on your phone at once, including
  system apps without a screen (such as Xiaomi's App Vault), and in your own country's store when
  an app isn't in the one Play picks. For apps whose version Play hides (Facebook, Instagram and
  others), a build that another store has, signed with your app's key, tells it.
- *Cancel* on the "Checking for updates" notification, which also shows how far the check is.

### Changed
- When only Google Play has a new version, *Update* opens the app's page there. *Update all*
  says so for that app and goes on with the others.
- A widget's *Check for Updates* checks what that widget shows: *Home Screen Apps* your apps from
  Home, *Installed Apps* the apps on your phone. *Check* on *Quick Actions* still does both.

### Fixed
- The back gesture closed the app on some pages (after a text field had been used) instead of
  going to the page before.
- "The download is older than the installed version": another store's old copy with a
  higher-looking name (Claude "1021.0-wv") was taken for the new version. Copies are now compared
  by build number and signing key before anything is downloaded.
- TikTok: the browser window stayed open on TikTok's new page for phones, and nothing was
  downloaded. The post is now found however the page is made.

## [1.9.0] - 2026-12-23

A review of the whole app: every page, the updates, downloads, builds, widgets and what runs in the
background.

### Added
- Android's own text size and *Remove animations* are followed, on top of Updatior's settings.
- Labels, roles and actions for screen readers on every button, switch, slider, tab and field.
  (Slint's Android backend doesn't pass them to TalkBack yet.)
- Android's backup keeps only your list of apps and your settings. Tokens, keys, downloads and
  temporary files stay out of it.

### Changed
- On small phones, or with large text, titles, buttons and sliders fit their cards, and long file
  names take two lines. Small buttons are easier to hit.
- An app that was never checked says so, instead of "Up to date", and so does the *Updates* page.
- *Free up space* only suggests installers in *Download* whose app is installed. Those in other folders
  and those saved with *APK export* are listed, but not selected.
- Sizes are counted the same way on every page, as Android counts them.
- "Checked 5 min ago" and the like stay right while a page is open.
- Nothing runs on a timer while Updatior isn't on the screen.
- Downloads and checks run at normal priority, below the screen's, so scrolling stays smooth meanwhile.
- Lists, settings, downloads, builds and history are saved safely: a phone that dies in the middle
  of saving no longer loses them, and a damaged file is replaced by its last good copy.
- Reading packages uses `zip` 9, which fixes a known weakness in the version used before.

### Fixed
- Crashes on versions and dates written in another script, on links with broken `%` codes, on some
  answers from an AI provider, and when a background download ended the moment it began.
- An installed app or file made on purpose could freeze the app, or fill the memory or storage:
  archives, icons, manifests and videos are now read within limits, and free space is checked first.
- A download whose server ignored *resume* could be put together wrongly, and a full disk was tried
  again and again.
- With several installs at once, a result could be shown for the wrong app.
- Without a connection, *Last checked* said "just now" though nothing had been checked, and a Wi-Fi
  with a log-in page replaced an app's last known version with an error.
- With the *Android installer* method, Android could ask which app to open an update with, and
  offered Updatior itself. Its installer now opens directly.
- An update that was cancelled and tried again left another copy in *Download* each time.
- F-Droid apps showed what was new in the version before, or nothing after a check. Notes written
  in HTML ran together in one line.
- A check that couldn't reach any store ended with "Everything is up to date".
- When APKMirror's API didn't answer, a failed request made Updatior forget the app's page there, and
  apps without a known page were never looked up again.
- Tapping the notification of a finished download that Updatior can't open copied the whole file
  into its cache and refused it. It now opens Download Manager.
- *Free up space* still said "Nothing to clean up" after it was given access to the files.
- The "Downloaded" notification of the last file could be lost when Android closed Updatior at that moment.
- An update that keeps the version name and only raises the build number was never recorded as done
  in Update history.
- A check, scan, build, export or cleanup that failed unexpectedly could stay "running" for ever.
- Choosing the file for your processor: names such as `firewall.apk` or `wallet.apk` were mistaken
  for a file for all processors, and `aarch64`, `x64` and `arm32` weren't understood.
- After Android closed and reopened the screen, running builds were followed twice, and some results
  no longer showed.
- A link or file shared with Updatior opened its page behind another open page.
- Builds and Media Downloader used the same notification, so one replaced the other.
- When a module couldn't be installed, the root manager's own reason is shown.
- *Free up space* leaves unfinished files of Download Manager alone, and looks again whether an app
  is really gone before it deletes what's left of it.

### Security
- Only `http`, `https` and Play Store links from stores, notes and pages are opened.
- Install results come only from Android itself: on Android 8 to 12 another app could send a false one.
- Root modules, tokens and AI keys are only sent or loaded over secure connections. Servers in your own
  network still work without.
- A package can only place game data in its own folder, and must be the app it says it is.
- APK security notices when a newer signature was removed from a file.
- Cookies of one site are never sent to another, or over an insecure connection.

## [1.8.9] - 2026-12-23

### Added
- **Update history** (*Settings → Update history*): every app update on the phone with the app's
  name, both versions, the date and time and how it ended, by Updatior or by another store. Failed
  ones say why.
- **APK export** (*Settings → Extra features*, or long-press an installed app): saves installed apps
  to Downloads or a folder of your choice, or shares them. Apps made of several APKs are saved with
  all of them, as one `.apks` file that Updatior, SAI and App Manager can install.
- **Update scheduler** (*Settings → Update scheduler*): checks every few hours, or at a time of day on the
  days you pick, for all installed apps or only the ones you choose, also on Wi-Fi or while
  charging only. The notification says how many updates there are, with *View* and *Update all*.
  With root or Shizuku it can install them by itself.
- **APK security** (*Settings → Extra features*, before installing, or long-press an installed app): checks
  v1, v2, v3 and v3.1 signatures, shows who signed the file, compares it with the installed app and
  with last time, calculates SHA-256, SHA-1 and MD5, compares a checksum you paste, and warns about
  test keys, debuggable apps, unusual permissions and files that don't fit the phone.
- Downloads are compared with the checksum their source publishes, when it publishes one. One that
  differs isn't installed.
- **Free up space** (*Settings → Extra features*): finds old installers, exact duplicates,
  unfinished downloads, empty folders, leftovers of removed apps and Updatior's own temporary files, shows
  how much each frees and deletes what you select, after asking.
- **AI Assistant** outside the Builder, all optional and with your own provider and key: *Summarize*
  for changelogs of any length, *Explain* for failed updates, installs and downloads and for APK
  checks, with follow-up questions, and your own question in *Settings → Troubleshooting*.
- **Troubleshooting** (*Settings → Troubleshooting*): what Updatior needs on this phone and what
  is in the way, with buttons to fix it.
- **Notifications that act**: *Pause*, *Resume* and *Cancel* while updates download, *Cancel* for
  Download Manager, media and APK builds, and *Update* or *Update all* that start without opening
  Updatior. A failed update gives a notification with *Try again*.
- *Pause* and *Cancel all* on the *Updates* page while apps update.
- A Credits section at the end of Settings. And a few things nobody will tell you about.

### Changed
- On Android 12 and later, an app that Updatior installed can be updated without Android asking
  again, when Android allows it.

## [1.8.8] - 2026-12-22

### Added
- **Home screen widgets**, drawn by Android itself in Updatior's colours. Every one can be
  resized and shows what its size has room for.
  - **Installed Apps**: how many updates there are for the apps on your phone, the list of them,
    *Check for Updates* and *Update All*.
  - **Home Screen Apps**: the apps you added to Home, with *Update All* only while there is
    something to update, and "No updates available." otherwise.
  - **Update Counter**: just the number, down to a single icon's size.
  - **Quick Actions**: one to six buttons of your choice: check, update all, add an app, Media
    Downloader, Download Manager and the package installer.
  - Tap an app in a list to open it in Updatior, or the arrow beside it to update only that one.
- **Customize Your Widgets** (*Settings → Look and performance*): colours (Updatior's, your
  wallpaper's on Android 12 and later, 9 presets or a hue of your own), theme, clear or solid
  background, corners, text size, layout, what is listed and which buttons there are, with a
  preview in several sizes. New widgets get that look by themselves.
- Every widget keeps its own look. *Customize* on the widget, the button your home screen shows on
  a long-press (Android 12 and later) and the list in Customize Your Widgets open the same page
  for that one widget.
- Check in the background for widgets: every 6, 12 or 24 hours, every 3 days or never, also on
  Wi-Fi only. It runs only while there is a widget, and not while the battery is low.

### Changed
- With root or Shizuku, *Update All* on a widget works without opening Updatior. With Android's
  own installer it opens Updatior, because Android asks about every app.
- An update that needs a confirmation while Updatior isn't on the screen gives a notification that
  opens Android's installer.

## [1.8.7] - 2026-12-22

### Added
- **Download Manager** (*Settings → Extra features*): download any file by its link.
  - Paste one link or many, or share a link from another app and pick *Add to Download Manager*.
    Each file's name and size are shown first; folders and releases let you pick files.
  - Reads files shared with everyone on MediaFire, Google Drive (folders too), Dropbox, MEGA,
    OneDrive, SharePoint, Box, pCloud, Pixeldrain and Yandex Disk; releases, files and source
    code on GitHub, GitLab, Codeberg, other Forgejo and GitLab servers and Bitbucket;
    SourceForge, Hugging Face, Zenodo, the Internet Archive; pages that list files; and links
    straight to a file.
  - 1 to 32 connections per file, for all files or for one. A connection that finishes its part
    takes half of the largest part left. A server that allows fewer is served with fewer.
  - Pause and resume, and going on exactly where it stopped after a lost connection, a closed app
    or a restarted phone. Changed files are noticed instead of mixed, and links that run out are
    asked for again.
  - Automatic tries (3, 10, 30 or no limit), up to 5 files at a time, and a queue whose order you
    can change.
  - Speed, time left, connections and a bar that shows each piece, also in a notification with
    *Pause* and *Resume*. A service of its own keeps downloads going with the app closed and the
    screen off, and starts them again after Android ended it.
  - Speed limit, Wi-Fi only, folders by type, and SHA-256 checksums compared when the site gives
    one. Open, share, install, download again or delete each file.
  - *Intercept browser downloads* (off at first): browsers that can hand downloads to another app,
    such as Firefox, then offer Updatior, which shows the file and asks.
  - Files that need an account, a password, a wait or an "I'm not a robot" check can't be
    downloaded; the page says so for each site.

### Fixed
- Media Downloader: after Android closed Updatior's screen while downloads went on, the page
  opened later didn't show them any more.

## [1.8.6] - 2026-12-22

### Added
- **Media Downloader** (*Settings → Extra features*): save videos, photos, carousels, galleries,
  GIFs and sound from a link. Paste it, or share it from another app and pick *Download with
  Updatior*.
  - Works on your phone alone: no server in between, no account, no extra app.
  - Shows the qualities a post really has, with their sizes, up to 1080p, 1440p, 4K and above.
    Separate picture and sound are joined without converting them, and photos are saved as the
    site has them.
  - Carousels and galleries: pick which ones to save, all at once.
  - Several downloads at a time (1 to 4), with speed, size and time left. Cancel, retry, open,
    share or delete each one. An interrupted download goes on where it stopped, and downloads
    keep going in the background.
  - Files go to *Movies*, *Pictures* or *Music*, in a folder named Updatior.
  - Sites that check their visitors' browsers (Reddit, and now and then TikTok) open in Updatior
    for a moment, and close by themselves once the post is there.
  - Private posts, stories, copy-protected videos, live streams, whole profiles and playlists,
    and Facebook photos can't be saved. The page says so, and each failure says why.

### Fixed
- When Updatior was first opened by a file from another app, it could be missing from the
  recent apps list, and the next file opened with it was ignored.

## [1.8.5] - 2026-12-22

### Added
- Settings: every group has a title now (*Apps and updates*, *Look and performance*,
  *APK Builder*, *Backup and tools*, *About*).

### Fixed
- **Builds on this phone (Termux) that looked frozen**: Gradle prints nothing while it downloads
  an app's libraries, which can take many minutes. The log now says that the build is still
  working, for how long and how much has arrived.
- Builds on this phone keep going with the screen off.
- If Gradle really stops working (no output, no downloads and no work for ten minutes), it's
  started again. If Android closes Termux, the build ends after a few minutes with the reason,
  instead of seeming to run for an hour.
- *Stop* on a build on this phone left Gradle running in Termux. It ends at once now.
- The build log is no longer filled with thousands of dots.

## [1.8.4] - 2026-12-22

### Added
- **Logs while a build runs on GitHub**: a project's page and its log page show each step of the
  run as it happens, and with Updatior's own build file the build's output too, a few seconds
  behind. (GitHub itself only gives out a job's log once the job has ended. With a project's own
  workflow you see its steps while it runs, and the full log at the end.)
- The log page follows a running build by itself, stays where you are when you scroll up, and has
  a *Go to end* button.

### Fixed
- **Builds on this phone (Termux) failed** with *./gradlew: cannot execute: required file not
  found*. Gradle and the Android SDK tools now start in Termux, and the SDK licences, which
  failed silently for the same reason, are accepted. Projects without a Gradle wrapper and
  projects with AIDL files build there too.
- **Text cut off or cards the wrong size** after Updatior had been in the background: the build
  log couldn't be scrolled and ran out of its card, and messages at the bottom ended in the
  middle of a sentence. This could happen on any page.
- Home: *Checking…* sat in a button stretched across the row.
- Stopping a build just after starting it left it running on GitHub. It's now stopped there too,
  and a new build of a project replaces one that is still running.
- A build is tried again when a download fails because a server is busy or the connection
  dropped, instead of failing at once.

## [1.8.3] - 2026-12-21

Fixes across the new **APK Builder** (build an app from its source code), its **Build
Assistant** and the **package installer**, and faster, more exact APKMirror checks. What those
three do is described under 1.8.2 in the
[changelog](https://github.com/vrayen76/updatior-releases/blob/main/CHANGELOG.md).

### Changed
- **APKMirror's API is built in**: every app is checked in one quick request, with exact version
  codes, signatures, CPU and Android version, and nothing to set up. *Settings → Sources* shows
  whether it's connected. You can still add a key of your own to use instead, and APKMirror's
  public pages are read whenever the API doesn't answer.
- **Projects with Git submodules** build: they're fetched with the source, on CI and in Termux,
  including ones listed with an SSH address.
- **One AI key per provider**: each provider keeps its own key, so switching doesn't ask for it
  again and a key is never sent to another provider. A key you already saved stays with the
  provider it was for. A server that needs no key works without one.
- A project's page shows how it's built, and what it's a fork of, in full.

### Fixed
- Switches and choices on a project's page (*Build with*, *Release build*, the proposed changes)
  and *Include pre-releases* on an app's page could go on showing the last one you opened after
  you had tapped them once.
- Taps in a project's page could be missed while a build was running.
- A lost connection no longer fails a CI build that is still running or already done: Updatior
  asks again for the run, its log and its APK.
- When a project's own workflow failed but had uploaded reports, the build said the files hold
  no APK instead of saying that it failed.
- Builds in Termux: the last lines of the log, usually the error itself, could be missing;
  accented letters could repeat or lose parts of it; failed and stopped builds left their source
  behind, taking up space; and a build whose Termux was closed by Android never ended.
- A project's workflow that lists its triggers without indentation (`on:` with `- push` under
  it) can be used.
- Build Assistant: answers from models that think out loud first can be read, an answer cut off
  at the model's limit says so, a log ending in one very long line is still sent, and asking
  twice can't mix up two answers.
- Tapping a repository twice added it twice, linking an account again could remove it if its new
  token couldn't be stored, and a build interrupted before it started could show the result of
  the build before it.
- Package installer: opening another file during an install broke that install, and Hebrew,
  Indonesian and Yiddish language parts were left out on some phones.
- *Updates* says when APKMirror's API didn't work, also with the built-in access.
- Text that ran off the screen or out of its card: long workflow names, long build steps, the
  account list in *My repositories*, and rows of buttons with large text. Short buttons (*Add*,
  *Link*) keep their label, and very long server messages no longer cover the screen.

## [1.8.2] - 2026-12-21

### Added
- **APK Builder (Beta)**, a new tab between *Updates* and *Settings*: turn an app's source
  code into an APK you can install, whatever it's built with.
  - **Add a project** by pasting a link from GitHub, GitLab (also self-hosted), Codeberg or any
    Forgejo / Gitea server, or pick one of your own repositories (forks included) under *My
    repositories*. Public projects from other developers work too, even ones with no
    releases. Updatior reads the project first to find out how it's built, and only turns
    away repositories that can't make an APK at all (a server, a library, a website).
  - **Any kind of app**: Java and Kotlin (Gradle, with or without a Gradle wrapper, Rust code
    included), **Flutter**, **React Native** and **Expo**, **Capacitor** (Ionic), **Cordova**,
    **Rust** (cargo-apk, like Updatior itself), **.NET** for Android and **.NET MAUI**, and
    **Kivy** (Buildozer). Each gets a build file made for it, which installs the tools it
    needs (Flutter SDK, Node and the project's package manager, Rust and the NDK, .NET…).
    Anything else builds with **the project's own CI workflow** when it has one that uploads
    an APK: Updatior runs that workflow on its build branch and picks the APK out of whatever
    it uploads. A project that has both can use either (*Build with* on its page).
  - **Build on the host's CI** (GitHub Actions, GitLab CI/CD, Codeberg / Forgejo Actions):
    Updatior commits its build file to a separate `updatior/build` branch, runs it with your
    account, follows the steps live, shows the log and downloads the finished APK. A project
    you can't push to is forked to your account first (one tap), and a fork can be synced
    with its original.
  - **Build on this phone** through [Termux](https://termux.dev) (Java, Gradle and the
    Android SDK for ARM64, so Java and Kotlin apps without native code), set up from
    *Settings → APK Builder*. Termux's package lists are refreshed and its packages upgraded
    before anything is installed, and if Termux still can't install something the build says
    what to run in Termux. Choose the method per
    project; when the chosen one can't be used, *Build* uses the other and says so.
  - **After a build** the APK (or the artifact ZIP, which is unpacked and searched for APKs,
    including split APKs) opens in the package installer with an *Install* button, or installs
    by itself if *Install when built* is on. Every build is kept in the project's history with
    its log, branch and result.
  - **Builds keep going in the background**: a notification shows the build while it runs,
    and a CI build that was still running when Updatior was closed is picked up again the next
    time it opens, then downloaded and offered for install as usual.
  - **Build Assistant**: bring your own AI provider and key (Anthropic, OpenAI or any
    OpenAI-compatible server; models are listed from the provider). When a build fails it
    reads the log (and, if you allow it, the build files), explains what went wrong and
    suggests changes. Changes you approve are committed to a new `updatior/fix-…` branch and
    built again; your own branches are never changed. When the provider's plan only takes
    small requests (Groq's free tier, for example), the request is cut down to fit and sent
    again, and models that can't read a log (speech, safety classifiers, embeddings) are left
    out of the model list.
  - **Accounts** (*Settings → Accounts*): link GitHub, GitLab, Codeberg or another server with
    an access token; the page says which permissions the token needs and opens the page that
    makes one. Tokens are kept in the phone's secure storage (Android Keystore), never in the
    settings file, and are never written into build files or logs: CI builds use the host's
    own short-lived job token.
- **Package installer** (*Settings → Extra features*): install APK, XAPK, APKM, APKS and
  split-APK ZIP files from a file or a download link, or by opening or sharing them to
  Updatior. Each file is opened and read rather than guessed from its name: Updatior finds the
  base APK(s), the splits (CPU, screen density, language, features) and OBB data, picks the
  splits that fit this phone, shows what it will install and why it left anything out, and
  installs with any install method, placing OBB files where the game expects them (root or
  Shizuku) or in *Downloads* otherwise. Encrypted APKM files are recognised and explained
  instead of failing halfway.

### Tested
- Tried with real accounts. On **GitHub**: forking another developer's app (MaterialFiles),
  building it on GitHub Actions from a phone, and downloading and reading the APK all work.
  On **GitLab**: linking, listing your repositories, reading a
  project, forking, branches, bringing a fork up to date, starting a pipeline and the Build
  Assistant's fix branch all work; GitLab only runs pipelines for verified accounts, which
  Updatior now says in so many words. On **Forgejo**: linking (including a server that
  redirects to another address), listing, reading a project, committing the build file,
  starting the run, following it and stopping it all work; the test server had no runner, so
  the build itself could not run there.
- The build files for the other kinds of app were checked with actionlint and ShellCheck, and
  detection was tried on real projects (Updatior, Mattermost, Bluesky, Ionic's conference app,
  .NET MAUI samples, Termux, MaterialFiles, rust-mobile's examples). Builds run for real here:
  Rust with cargo-apk (debug and release) and a Capacitor app. Flutter, React Native, Cordova,
  .NET and Kivy builds have not run on a CI yet.
- Not tried yet: **Codeberg** accounts, Termux builds, the Build Assistant with
  a real AI provider (only with a stand-in server), and installing a built APK on a phone.
  That's why the APK Builder is marked Beta: please report anything that doesn't work.

## [1.8.0] - 2026-12-21

### Added
- **Several downloads at once**: *Update all* (and tapping *Update* on more than one app) now
  downloads up to 3 apps at the same time instead of one after another. Choose 1 to 5 in
  *Settings → Performance → Downloads at once*. Install prompts still appear one at a time, so
  they never cover each other; an app that finished downloading shows "waiting to install".
- **APKMirror API key** (*Settings → Sources*, under APKMirror): if you have an APKMirror API
  key, add it and the scan asks APKMirror's API for all your apps at once, matching the exact
  version code, the signing key, your phone's CPU and Android version, like APK Updater does.
  The status line under the field says whether the key works. Without a key nothing changes:
  APKMirror is read from its public pages as before, and a key that stops working falls back
  to them by itself.

### Changed
- **Picking several installed apps looks better**: the long-press menu now shows up to three
  of the picked apps' icons side by side with the number picked, "N apps selected" and their
  names, which reads the same for 3 apps or 50. The bar above the list stays in place while
  you pick, so the list never jumps, and picked rows are easier to tell apart.

### Fixed
- **Pages open at the top again**: opening an app (or any other page) after leaving it
  scrolled down, for example to *Include pre-releases*, now starts at the top instead of
  where you left it.
- **APKMirror's public pages are gentler**: new apps are looked up 40 per scan (the rest on
  the next scan, already-found apps are always checked), and the scan waits longer between
  pages each time APKMirror pushes back, so it finds more updates before giving up.

## [1.7.8] - 2026-12-21

### Fixed
- Test and beta builds (such as microG RE "7.6.3-dev.2") are shown again when
  *Show beta and test builds* is on: the installed-app scan now follows that
  setting instead of always hiding them.

## [1.7.7] - 2026-12-21

### Added
- **Settings → Performance**: pick the screen's refresh rate (Auto, 30, 60, 90, 120 Hz or the
  fastest your screen has), turn animations on or off, choose how many stores the scan asks at
  once (Gentle, Balanced, Fast), and keep downloaded updates until they're installed.
- **More ways to make it yours** (*Settings → Appearance*): show or hide package names, What's
  new and build numbers on *Updates* rows, compact rows, the update count on the Updates tab,
  and vibration on presses.
- **Read the whole changelog**: tap the What's new lines on an *Updates* row (or *Show more*)
  to open the full changelog, and tap again to fold it.
- **Pick several installed apps**: on *Updates → Installed apps*, a tap picks an app and a
  long-press on a picked app acts on all of them: hide them all from updates, show them again,
  or uninstall them all.
- **No second download after a dismissed prompt**: if you close Android's install prompt and
  tap *Update* again for the same version, the file already downloaded is installed again
  straight away.

### Changed
- **Home and Updates check separately**: Home's *Check for updates* (and its logo) checks only
  the apps you added on Home, and *Updates → Check now* checks only the apps on your phone. Each
  page's spinner turns only for its own check.
- **Tapping the current tab scrolls smoothly to the top** instead of jumping there.
- **Only What is this? closes by dragging down**, and it has no back button. Every other page
  keeps its back button (dragging them down is gone).
- **Finding updates is more accurate**:
  - each APKMirror match is checked against the app's own Play link, so a look-alike name (such
    as another "System launcher") is never offered as your app's update;
  - APKMirror builds that keep the version name ("17" → "17") are compared by their build
    numbers;
  - APKMirror is asked more patiently, waiting a little longer after each refusal before giving
    up;
  - a store answer that fails is asked again (in smaller parts if needed), so a bad answer no
    longer drops dozens of apps from the check;
  - Aptoide is asked about preinstalled apps too (only builds signed like yours are shown).

### Fixed
- A store build with a **lower build number** was offered as an update when its version name
  looked newer (App vault 13.70.2 with an older build than 13.33.61).
- Test builds ("7.6.3-dev.2") were offered for apps that run stable versions.
- On *Installed apps*, a tap opened the long-press menu.
- Long changelogs were cut through the middle of a line.

## [1.7.5] - 2026-12-21

### Added
- **APKMirror is a store like the others**: its newer builds show as their own rows on
  *Updates*, next to the app's APKPure, Aptoide and Play rows. Updatior finds each app on
  APKMirror once and remembers it, then reads the app's public feed. APKMirror's files are
  behind pages made for a browser, so the row's button says *Open* and opens the release page.
  APKMirror links can also be added on Home. When APKMirror refuses requests (it blocks some
  networks), the scan says so and asks again at the next check.
- **Choose which apps are checked** (*Settings → Sources → What to check*), like APK Updater:
  system apps, apps from app stores (Play Store, Galaxy Store and others) and disabled apps,
  each on or off.
- **Drag pages down to close**: pages that slide up (What is this?, an app's page, Add, Import…)
  follow your finger when you drag their top bar down, and close when you let go.

### Changed
- **Much faster checks**: up to 16 requests run at once, a slow or failing store gives up after
  a few seconds instead of waiting and retrying, and preinstalled packages without a screen
  (overlays, services) are skipped. Rows appear while the stores answer, with a count of what's
  left ("12 of 140").
- **Long-press keeps the app where it is**: the pressed card lifts a little in place, and the
  menu opens below it, or above it when the card is low on the screen.
- **The end-of-check message matches the page**: on Home it counts the apps you track ("Your
  apps are up to date"), on Updates it waits for the whole check and counts every update there.

### Fixed
- **Cancel stops right away**: cancelling while Updatior was finding the file or waiting on a
  stalled connection could stay on *Cancelling…* for a long time.
- Updates that keep the same version name and only raise the build number now show it:
  "1.0 (373) → 1.0 (444)".
- Root module rows on *Updates* showed the *Module* tag twice.
- Names with special characters from stores (such as "&") showed as codes.

## [1.7.0] - 2026-12-21

### Added
- **Updates works like APK Updater**: every store that has a newer build of an installed app
  gets its own row, next to the app's other rows, with the version, version codes and the start
  of the changelog. Stores asked: GitHub and GitLab (well-known open-source apps), F-Droid,
  IzzyOnDroid, Aptoide, APKPure and Play (Alpha). System apps that came with the phone (Gemini,
  WebView, Facebook…) are checked too. A tap no longer opens a store chooser: use *Update* or
  long-press.
- **Settings → Sources**: a switch for each store, plus system apps, root modules and the
  hidden apps list.
- **Installed apps** at the top of *Updates*: long-press (or tap) an app to open it, see its app
  info, hide it from updates or uninstall it.
- **Edit link** in the Home long-press menu, to point a tracked app at another page.
- **Check for updates** button next to *Apps* on Home. Tapping the logo checks too, and it spins
  while checking.

### Changed
- **Home shows only the apps you added**; updates found on the phone stay on *Updates*.
- **Settings is reorganised** into Sources, Updates, Installing, Appearance and Backup, each on
  its own page. The Installed tab is gone: the bottom bar has Home, Updates and Settings.
- **Update counts** use a bold, rounded figure that stays readable and fits from 0 to 999+, on
  the Updates card and in the bottom bar badge.
- **Smoother start**: the launch check waits until the first screen has settled, and the screen
  is refreshed at most a few times a second while checks run.

### Fixed
- **False updates**: a build is offered only when it is really newer. Version codes decide when
  both are known, so a "-release" name can no longer beat a higher "-beta" build (Gboard).
- **Root modules installed with KernelSU forks** (such as FinaSU) are found by their update link
  or name when their id differs from the tracked one, so their installed version shows. When it
  can't be read, the app page says so instead of showing a guess.
- **Updatior's own link** (and package) is refused everywhere: adding, importing and editing a
  link.
- Messages at the bottom of the screen no longer cut off their second line.
- Two updates of the same app can no longer run at once.

## [1.6.0] - 2026-12-20

### Added
- **Downloads continue in the background**, with a progress notification. Updatior asks for
  notification access when it opens (Android 13 and later) and, at the first download, to run
  without battery restrictions so Android doesn't pause it.
- **Notifications for new updates**: one when a check finds updates for your apps (once per new
  list), and one when a new version of Updatior itself is out.
- **Tap the open tab again** in the bottom bar to jump back to the top of that page.

### Changed
- **The Update button updates right away.** On Home and Updates it starts the download from the
  store shown on the card instead of opening the app's page.
- **Short, clear errors**: *No internet connection*, *Connection timed out*, *Access denied by
  the server*, *Not found*… instead of raw network messages. Errors saved by older versions
  read the same way. Install failures from root and Shizuku are explained in a few words.
- **Sturdier checks**: requests are retried when the connection drops or a server is briefly
  down, and a check that fails for network reasons keeps the app's last known version, with
  one message at the end instead of an error on every app.
- **Updatior's own updates** now come from the public
  [updatior-releases](https://github.com/vrayen76/updatior-releases) repository, and Updatior
  refuses to track itself as an app (it updates on its own from *Settings → About*).
- Every card has the same corner roundness, alone or in a group, so the roundness setting looks
  the same on every page.
- The About page no longer links to the source code.

### Fixed
- **Shizuku (and its forks)**: Updatior now shows Shizuku's permission prompt instead of saying
  "Shizuku is installed but not running", and appears in Shizuku's *Authorized applications*
  list. Shizuku refuses most calls before an app is allowed, and Updatior read that refusal as
  "not running".
- **Codeberg downloads** failed with HTTP 403: Codeberg refuses browser-looking clients, so
  downloads from code forges (Codeberg, Gitea, GitHub, GitLab, F-Droid) now identify as
  Updatior.
- **Text no longer spills out of its card**: long versions (such as
  `2026.48.0-1037621101-release`), package names and app names wrap inside their card, and the
  Update button stays in place. Long installed and latest versions on an app's page stack one
  under the other.
- Tapping a card's *Update* button opened the app's page on some screens instead of updating.

## [1.5.0] - 2026-12-20

### Added
- **Long-press an app** on Home or Updates: the app lifts above a frosted backdrop with
  *Ignore this version*, *Hide app* and *Remove from Updatior* (*Uninstall* for apps found on
  your phone).
- **Hidden apps.** Hidden apps are never checked and never shown. *Settings → Hidden apps*
  lists them, tracked apps and apps found on your phone alike, each with its own *Unhide*
  button. An app's page has *Hide this app* too. This replaces "skip".
- **Choose your installer.** *Another installer* now lists the installer apps that are actually
  on your phone (SAI, App Manager, file managers…) and opens each update in the one you pick.
- **In-app downloads for Google Play and Uptodown apps.** Updatior downloads the same version
  from APKPure's or Aptoide's copy and installs it itself; the usual checks (right app, not
  older, same signing key) still apply. Galaxy Store apps download straight from Samsung.
- Updates can be cancelled: the update button turns into *Cancel* while it runs.
- An app's page has a collapsing title, like the main pages: the big name shrinks into the top
  bar as you scroll and grows back when you scroll up.

### Changed
- Updates run one after another from a queue, so *Update all* never starts dozens of
  downloads at once.
- Downloads survive dropped connections: they resume where they stopped instead of starting
  over, and large files no longer hit a time limit.
- Choosing **Root** or **Shizuku** now checks that it works first, showing su's or Shizuku's
  prompt, and only switches once it does. The status line says exactly what's missing and offers
  the right button (*Open Shizuku*, *Get Shizuku*, *Ask again*, *Try again*).
- The Home logo is drawn straight on the page, without its tile.
- The launch animation starts as the app icon you picked, then turns into the Home logo.
- Storage and memory on Home drop their icons, then stack, when large text wouldn't fit.

### Fixed
- **Update all froze the app** ("Updatior isn't responding") and nothing could be tapped.
- APKPure and other large downloads failed at 20 to 40 % with a network timeout.
- Aptoide links could offer a years-old copy of an app; the newest trusted copy is used now.
- GitLab releases whose files were uploaded to the description couldn't be downloaded.
- Galaxy Store apps couldn't be downloaded.
- Choosing Shizuku never asked for Shizuku's permission when its connection arrived late, and a
  permission denied in Shizuku left the app waiting silently.
- *Another installer* accepted any choice without checking that an installer app exists.
- Tapping *Skipped apps* in Settings silently un-skipped every app.
- Turning off *Find updates automatically* left the found updates on the Updates page until the
  next manual check, and they came back after a restart.
- Settings labels such as the app icon names were cut off with large text.

## [1.3.0] - 2026-12-20

### Added
- **Updates for installed apps.** Updatior checks the apps on your phone, including ones you
  don't track, and lists their updates under *Updates → Found on your phone*. Tap one to pick
  its store and start tracking it, or to skip it. *Settings → Installed apps* turns this on or
  off and chooses what's checked: APKPure, F-Droid and IzzyOnDroid, system apps, and root
  modules with an `updateJson`. Skipped apps can be brought back from there too.
- **Choose a store.** Tapping an installed app asks every store at once (Play, APKPure,
  F-Droid, IzzyOnDroid, Aptoide and Galaxy Store) and shows each store's version and how
  updates work there. Stores whose signing key differs from your app's are flagged and can't
  be picked, so you're never pushed to uninstall and reinstall. The best match is marked once
  every store has answered. *Change store* on an app's page opens the same list.
- XAPK and split APK bundles install through the Android installer, root and Shizuku.
- Before installing, Updatior checks that the file is the right app, isn't older than the
  installed one, and is signed with the same key.

### Changed
- An app's link and package name can no longer be mixed: a store link always brings its own
  package name, and the package field is shown read-only for it.
- Pasting a bare package name opens the store list instead of trying stores one by one.
- When two builds share a version name, the build numbers are shown, for example
  `4.8.5 (72) → 4.8.5 (77)`.
- Removing an app takes a second tap.
- Text no longer ends in "…": names, package names, versions and statuses wrap, big titles and
  button labels shrink to fit, and rows rearrange on small screens with large text.

### Fixed
- Package names ending in `.app`, `.de`, `.io` and the like, such as Deezer's
  `deezer.android.app`, were taken for web addresses and refused as unsupported links.
- When no store had an app, the error came from whichever store was asked last, so the app
  seemed to pick a store at random (often Galaxy Store).
- An old store listing with a higher build number (Aptoide's VLC from 2016) could be offered
  as an update. Version names now win when they clearly disagree with build numbers.
- Settings and the other main pages stopped scrolling as soon as their title had shrunk, so
  the lower settings couldn't be reached.

## [1.1.2] - 2026-12-20

### Added
- Install methods in *Settings → Installing*: the Android installer, **root** (silent install
  with `su`), **Shizuku** (silent install without root) and **another installer** of your
  choice, such as SAI or App Manager. A status line shows whether root or Shizuku is ready,
  and updates fall back to the Android installer when they aren't.
- *Settings → About → Check for app updates*: shows whether a newer Updatior is out, lists the
  notes of every release, and installs the update with your install method. Settings mentions
  it when a newer version is found at launch.
- Tapping the Home logo makes it bounce.
- New font choice, Google Sans Rounded on its own; the default is now called Expressive.

### Changed
- The chosen font now applies to the whole app, large titles and counters included.
- Large titles shrink smoothly with the scroll on every page, instead of snapping small at the
  first movement, and ease into place after a fast fling.
- Home can always scroll far enough for the logo to fade out completely, even with no apps.

### Fixed
- An error in a background task could leave the app unable to continue and close it; the app
  now recovers.
- The APK build checks that every native library is aligned for phones with 16 KB memory pages.

## [1.1.1] - 2026-12-20

### Fixed
- The app closed instantly when opened from the home screen in 1.1.0. Android's native loader
  read the library name from the new app-icon launcher entries, which didn't carry it. The
  APK packaging now checks that every launcher entry names the library.

### Changed
- Build workflow uses the Node 24 versions of its GitHub Actions, so builds have no warnings.

## [1.1.0] - 2026-12-20

### Added
- New sources: **APKPure**, **Uptodown** and **Samsung Galaxy Store**. Play Store entries now
  get their version from APKPure when the store page doesn't show one, and bare package names
  also try APKPure and Galaxy Store.
- Search by name: type an app name on the *Add app* page to search the stores and pick a result.
- Automatic linking: a GitHub or GitLab repository is matched to the installed app (using the
  `applicationId` in its Gradle build and the app's name), so the installed version is
  detected without choosing the app by hand. Existing unlinked entries are linked on refresh.
- Switchable app icons: Blossom, Midnight, Ocean, Forest, Sunset, Lavender, Paper and Mono
  (*Settings → App icon*).
- Launch animation: the logo flies from the centre of the screen into the Home logo.
- Shared-axis transitions between Home, Updates, Installed and Settings.
- Navigation bar: the selection pill slides between tabs, and you can long-press and drag it
  to another tab, with a haptic tick on each snap.
- Large page titles shrink into a pinned bar as you scroll, and grow back when you scroll up.
- Press feedback on cards, buttons, swatches and font tiles; Home lists cascade in.

### Changed
- Home shows just the phone's marketing name (for example "Infinix HOT 50i") and two pills,
  Storage and Memory.
- The floating add button is gone: add apps from Home.
- The *Add app* page shows every supported store, and which installed app an entry is linked to.

### Fixed
- Colour swatches, font tiles and buttons no longer spill out of their cards on narrow screens,
  and long titles shrink instead of breaking mid-word.
- "Pure black" now visibly changes the background: the regular dark theme is a softer dark grey.

## [1.0.0] - 2026-12-20

First public release.

### Added
- Track apps and modules from GitHub, GitLab, Codeberg/Gitea/Forgejo, F-Droid,
  IzzyOnDroid, Google Play, Aptoide and Magisk/KernelSU/APatch `update.json`
  channels, or by package name.
- One-tap updates: picks the APK for your device's CPU and opens the system
  installer. Modules install with root or are saved to Downloads.
- Pick apps to track from the ones installed on your phone.
- Import and export (Updatior JSON, Obtainium-style JSON, plain lists of links).
- Colour presets and custom colours, 7 fonts, text size, roundness, light/dark/system
  theme and pure black.
- *Settings → About → Get Updatior updates* tracks Updatior itself.

### Fixed
- The app closed instantly on launch in early test builds: the native library
  needed a C++ runtime symbol that the older NDK didn't provide. Builds now use
  NDK 30, and CI checks that the library loads on Android 8.0+.
