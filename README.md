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

| App | Standalone package |
| --- | --- |
| Pandora | [tribox-pandora_1.0.0_all.deb](https://raw.githubusercontent.com/crispenkellyinventions/Tribox-Apps/main/downloads/tribox-pandora_1.0.0_all.deb) |
| YouTube Music | [tribox-youtube-music_1.0.0_all.deb](https://raw.githubusercontent.com/crispenkellyinventions/Tribox-Apps/main/downloads/tribox-youtube-music_1.0.0_all.deb) |

Select **Refresh** in Trit Store to see both listings. The store's **Available**
label indicates that the app is listed. Use the package links above to download
the apps.

Both packages use Google Chrome. If Chrome is missing, download
[Google Chrome for 64-bit Ubuntu on ARM](https://dl.google.com/linux/direct/google-chrome-stable_current_arm64.deb)
to the Tritium and install it once.

```sh
sudo apt install ./google-chrome-stable_current_arm64.deb
```

On the Tritium, install the package you downloaded from its directory.

```sh
sudo apt install ./tribox-pandora_1.0.0_all.deb
```

```sh
sudo apt install ./tribox-youtube-music_1.0.0_all.deb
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
