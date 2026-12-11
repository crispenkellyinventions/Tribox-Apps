# Tribox apps

This repository contains the Tribox app catalog and the source for the Ubuntu
TV update. The catalog includes Video Jukebox, Trit Browser, and Trit Store.

| Item | Source |
| --- | --- |
| Repository catalog | [catalog.json](catalog.json) |
| Video Jukebox and launcher | [Web interface](package-root/usr/lib/tribox-tv/ui/) |
| Trit Browser | [GTK window](package-root/usr/lib/tribox-tv/tribox.py) and [phone input](package-root/usr/lib/tribox-tv/phone.py) |
| Trit Store | [Catalog client](package-root/usr/lib/tribox-tv/store.py) |
| Ubuntu startup | [Boot configuration](package-root/usr/bin/tribox-tv-boot) and [Plymouth theme](package-root/usr/share/plymouth/themes/tribox-tv/) |
| Install and recovery | [Package instructions](package-root/usr/share/doc/tribox-tv-update/README) |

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
