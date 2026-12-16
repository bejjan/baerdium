# Baerdium

A fork of [Ferdium](https://github.com/ferdium/ferdium-app) that looks and
behaves like a native macOS app.

Ferdium puts your messaging and web apps (Slack, WhatsApp, Gmail, Discord and
hundreds more) in one window. Baerdium keeps all of that and restyles the
interface after macOS: the window, the service sidebar and the whole settings
window follow System Settings and Finder rather than Ferdium's own look.

> Baerdium is an unofficial fork. It isn't affiliated with or supported by the
> Ferdium project. Report problems with Baerdium here, not upstream.

## What's different from Ferdium

Window and service sidebar:

- A translucent sidebar (macOS vibrancy) with the traffic lights inset into it.
- Service icons with an even inset on both sides and a quiet rounded selection,
  without hover boxes.
- Outline icons for the sidebar buttons, closer to SF Symbols, shown as small
  toolbar buttons.
- Light, arrow-less tooltips like macOS help tags.
- Red unread badges like the Dock and Mail.

Settings window, styled after System Settings:

- A sidebar with colored icon tiles and an accent-colored selection.
- Forms laid out as grouped lists: label on the left, control on the right.
- macOS-style switches, pop-up buttons, segmented controls and push buttons.
- *Your services* and *Available services* shown as grouped lists with
  chevrons.
- The *Release Notes* and *About Ferdium* sidebar items removed.

Behavior:

- The macOS system blue (#007AFF) is the default accent color. You can still
  pick another one under Settings → Appearance.
- Hover and press states change instantly, without transitions.
- Light and dark appearance are both supported.

The macOS look applies only on macOS. On Windows and Linux, Baerdium looks like
Ferdium.

## Install

### Build from source (recommended)

You need macOS with Git and the Xcode Command Line Tools
(`xcode-select --install`). Baerdium requires exact versions of Node.js and
pnpm; [Volta](https://volta.sh) installs and switches to them for you.

Install Volta, then open a new terminal:

```bash
curl https://get.volta.sh | bash
```

Install the Node.js and pnpm versions Baerdium uses:

```bash
volta install node@24.22.1 pnpm@12.15.0
```

Get the code, including the service recipes:

```bash
git clone --recurse-submodules -b macos-native-look https://github.com/bejjan/baerdium.git
```

Install the dependencies:

```bash
cd baerdium && pnpm install
```

Package the service recipes:

```bash
cd recipes && pnpm install && pnpm package && cd ..
```

Run the app:

```bash
pnpm start:all-dev
```

To build an app bundle you can put in `/Applications` (Apple silicon) instead:

```bash
CSC_IDENTITY_AUTO_DISCOVERY=false pnpm build --publish never --mac dir --arm64 -c.mac.identity=null
```

The app is written to `out/mac-arm64/`.

### Prebuilt dmg

The [macOS dmg workflow](.github/workflows/macos-dmg.yml) builds an Apple
silicon dmg for each push to `macos-native-look`. You can download it from the
run's artifacts on the
[Actions tab](https://github.com/bejjan/baerdium/actions/workflows/macos-dmg.yml);
artifacts are kept for 14 days.

The dmg is signed ad hoc, not with an Apple Developer ID, so macOS blocks it
the first time. Right-click the app and choose **Open**, or clear the
quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Ferdium.app
```

## Your data

Baerdium uses the same data folder as Ferdium, so your services, workspaces and
settings carry over. Settings are stored in
`~/Library/Application Support/Ferdium` (`FerdiumDev` when run from source).

You can add your own styles in `config/custom.css` inside that folder.

## Development

Baerdium has the same structure and tooling as Ferdium. See
[CONTRIBUTING.md](CONTRIBUTING.md) for setup details and
[CLAUDE.md](CLAUDE.md) for an overview of the architecture.

Most of the macOS look lives in:

- `src/styles/macos.scss`: styles that apply when the app runs on macOS.
- `src/themes/macos.ts`: theme values for form controls on macOS.

To preview the macOS look on another platform, start the app with
`OS_PLATFORM=darwin`.

Useful commands:

```bash
pnpm typecheck
```

```bash
pnpm lint
```

```bash
pnpm test
```

## Credits and license

Baerdium is built on [Ferdium](https://github.com/ferdium/ferdium-app) and the
work of its
[contributors](https://github.com/ferdium/ferdium-app#contributors-), which in
turn is a hard fork of [Franz](https://github.com/meetfranz/franz).

Licensed under the [Apache License 2.0](LICENSE.md), like Ferdium.
