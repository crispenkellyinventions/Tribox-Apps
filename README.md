# Tribox apps

This repository contains the Tribox app catalog and the source for the Ubuntu
TV update. The catalog lists built-in apps and standalone downloads.

| Item | Source |
| --- | --- |
| Repository catalog | [catalog.json](catalog.json) |
| Video Jukebox and launcher | [Web interface](package-root/usr/lib/tribox-tv/ui/) |
| Trit Browser | [GTK window](package-root/usr/lib/tribox-tv/tribox.py) and [phone input](package-root/usr/lib/tribox-tv/phone.py) |
| Trit Store | [Catalog client](package-root/usr/lib/tribox-tv/store.py) |
| Ubuntu startup | [Boot configuration](package-root/usr/bin/tribox-tv-boot) and [Plymouth theme](package-root/usr/share/plymouth/themes/tribox-tv/) |
| Install and recovery | [Package instructions](package-root/usr/share/doc/tribox-tv-update/README) |

## Music app downloads

| Icon | App | Standalone package |
| --- | --- | --- |
| <img src="store-apps/icons/pandora.png" alt="Pandora icon" width="48"> | Pandora | [tribox-pandora_1.0.1_all.deb](https://raw.githubusercontent.com/crispenkellyinventions/Tribox-Apps/main/downloads/tribox-pandora_1.0.1_all.deb) |
| <img src="store-apps/icons/youtube-music.png" alt="YouTube Music icon" width="48"> | YouTube Music | [tribox-youtube-music_1.0.1_all.deb](https://raw.githubusercontent.com/crispenkellyinventions/Tribox-Apps/main/downloads/tribox-youtube-music_1.0.1_all.deb) |

Each package includes the icon from its service's website.
[Pandora icon source](https://www.pandora.com/img/pandora_favicon_144.png) ·
[YouTube Music icon source](https://music.youtube.com/img/favicon_144.png)

On Tribox TV 0.4.8 or later, open **Trit Store**, select an app's **Install**
button, then select **Open**. Trit Store installs Chrome on the first app
installation if needed. Use **Home** or **Back** on the paired phone remote
to leave a music app.

The links above are also available for manual installation.

Both packages use Google Chrome. If Chrome is missing, download
[Google Chrome for 64-bit Ubuntu on ARM](https://dl.google.com/linux/direct/google-chrome-stable_current_arm64.deb)
to the Tritium and install it once.

```sh
sudo apt install ./google-chrome-stable_current_arm64.deb
```

On the Tritium, install the package you downloaded from its directory.

```sh
sudo apt install ./tribox-pandora_1.0.1_all.deb
```

```sh
sudo apt install ./tribox-youtube-music_1.0.1_all.deb
```

Run these commands while the Tribox launcher is up on the TV.

| App | Open on TV | Close and return to Tribox |
| --- | --- | --- |
| Pandora | `sudo tribox-pandora` | `sudo tribox-pandora stop` |
| YouTube Music | `sudo tribox-youtube-music` | `sudo tribox-youtube-music stop` |

Sign in and control playback with a keyboard and mouse connected to the
Tribox. Each app keeps its own browser profile. Opening one music app closes
the other.

Build both packages from source with `./store-apps/build-downloads downloads`.

## Publish an app in the catalog

Commit the app source to this repository and add its ID, display name,
description, and version to the top-level catalog. Keep the schema version
at 1 for compatibility with this release. The store refreshes the list from
the default branch. The catalog packaged with the launcher is its offline
starting point.

## Build the Ubuntu update

From the repository root on a system with dpkg-deb installed, run:

```sh
dpkg-deb --root-owner-group -Zxz -z6 --build package-root Tribox_TV_Update_0.3.0.deb
```

## YouTube video app

Install YouTube from Trit Store and open it from Home. Standalone package: [tribox-youtube_1.0.0_all.deb](downloads/tribox-youtube_1.0.0_all.deb). Build from source with `./store-apps/build-youtube downloads`.

## Pop Arcade

Optional arcade app: install **Pop Arcade** from Trit Store and open it from Home. Download and play original games with the Tribox remote. [Play Pop Arcade](https://crispenkellyinventions.github.io/Tribox-Apps/pop-arcade/) · [debian package](downloads/tribox-pop-arcade_1.0.1_all.deb) · [Arcade app notes and build instructions](store-apps/POP-ARCADE.md).

