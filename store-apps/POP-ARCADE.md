# Pop Arcade (optional Tribox Store app)

Pop Arcade is a separate installable package. Tribox 0.4.10+ opens the
Arcade HTTPS page using its existing fullscreen Chrome launcher. The paired
remote works with the native arrow, select, mouse and keyboard input.
The package ships the application files and icon; the Chrome profile stores
downloaded game data separately from other Tribox apps.

The hosted game library lives under `docs/pop-arcade/`. First open requires
internet access. In the arcade, choose Download for a game, then Play.
Games are stored in the local Chrome profile after size and SHA-256
verification. The app shell is installed in the service worker cache when
supported, so after the first successful visit downloaded games can be
played without a connection. Clearing browser data removes these downloads.
Back on the Tribox remote leaves the app; use the Game library button or
the L key to leave a game.

The initial catalog has two original games: Star Relay (maze) and Signal
Match (matching puzzle). Each has two levels. Add further levels or games
of the supported types by adding validated JSON packages to the game
catalog. The arcade engine intentionally does not execute arbitrary
downloaded game scripts or install executable code. Additional engines
can be added through a reviewed Arcade app update.

Build on Ubuntu or Debian with `./store-apps/build-pop-arcade downloads`.
Run `node tests/test-pop-arcade.cjs` to verify game data and level solvability.
