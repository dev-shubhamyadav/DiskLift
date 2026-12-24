# DiskLift 1.0.0

![macOS 14+](https://img.shields.io/badge/macOS-14%2B-0A84FF?style=flat-square&logo=apple&logoColor=white)
![Apple Silicon](https://img.shields.io/badge/Apple%20Silicon-arm64-30D158?style=flat-square)
![Release](https://img.shields.io/badge/Release-v1.0.0-blue?style=flat-square)
![Zero Telemetry](https://img.shields.io/badge/Telemetry-Zero-success?style=flat-square)

**Official Website:** [https://dev-shubhamyadav.github.io/DiskLift/](https://dev-shubhamyadav.github.io/DiskLift/) · **Releases:** [https://github.com/dev-shubhamyadav/DiskLift/releases](https://github.com/dev-shubhamyadav/DiskLift/releases)


**Build 105** · **macOS 14+** · **Apple Silicon arm64** · **Opt-in GitHub checks** · **SHA-256 + Ed25519 verified updates**

DiskLift is a native macOS utility that helps you inspect, extract and verify archives and disk images, and reclaim storage from supported sources only after explicit review. Its SwiftUI workspace keeps real progress and recovery state visible. Built for Apple Silicon.

| Workflow | What DiskLift provides |
|---|---|
| Disk images | Strict verification, compatibility preview, staged install, and eligible incremental reclaim with protected recovery state |
| Archives | ZIP/TAR extraction, repacking and independent integrity checks; bounded read-only package/nested previews |
| File workspace | Drag-and-drop shelf, command palette, native Finder integrations and watched-folder rules |
| Storage | APFS-aware estimates, progress, Lifetime Space Reclaimed, exact app-data Lift Out preview and individually confirmed Trash |
| Verification | SHA-256 checks, startup integrity consistency checks and pinned signed update verification |
| Privacy | Local processing, no analytics or tracking, optional GitHub release checks only after your choice |

## Install via Homebrew (1-Line)

```zsh
brew tap dev-shubhamyadav/tap && brew trust dev-shubhamyadav/tap && brew install --cask dev-shubhamyadav/tap/disklift
```

*(Installs `/Applications/DiskLift.app` and links the `disklift` CLI command automatically. Upgrade anytime with `brew upgrade --cask disklift`.)*

## Download and verify

Use the exact assets from the official [GitHub repository](https://github.com/dev-shubhamyadav/DiskLift): `DiskLift-1.0.0-arm64.dmg`, `.dmg.sha256`, and `.dmg.sig`. Optional: `DiskLift-1.0.0-source.zip`. Keep those exact filenames.

```sh
shasum -a 256 -c DiskLift-1.0.0-arm64.dmg.sha256
```

The detached signature binds the release version and SHA-256 digest to the release signing public key. A hash alone does not establish publisher trust. The native updater requires both checks and does not install or execute downloaded content. For independent offline verification using the trusted source archive's public pin and Apple Command Line Tools, from the source folder (with the release artifacts alongside it):

```sh
xcrun swiftc ReleaseSignature.swift ReleaseSigner.swift -o /tmp/disklift-release-verifier
/tmp/disklift-release-verifier verify v1.0.0 DiskLift-1.0.0-arm64.dmg ReleasePublicKey.swift
```

The verifier uses only the pinned public key in `ReleasePublicKey.swift`; the matching `.sha256` and `.sig` files must be adjacent to the DMG. A trusted copy of the public pin is essential; do not treat a key obtained from an untrusted mirror as independent trust.

## Installation and first launch

Open the verified DMG and drag DiskLift to Applications. Finish any previously saved recovery job in its original version before upgrading; do not delete journals or partial sources. The initial distribution is ad-hoc signed, not Developer ID notarized. Prefer notarized distributions for general use. Apple Gatekeeper may decline the developer build; see Apple's official [Safe opening guidance](https://support.apple.com/en-us/102445) for its per-app Privacy & Security process when you are certain the app and source are trustworthy. Never disable Gatekeeper globally or override malware/damage warnings. Installation remains your explicit decision. If you have independently verified this developer release and trust its source, macOS may offer a per-app choice after an attempted launch: open **System Settings → Privacy & Security**, inspect the specific DiskLift warning, and choose **Open Anyway** only for this trusted, verified build if appropriate. If the warning reports malware, damage, or an invalid signature, stop; do not override it.

## Release verification

Native package gate: 33/33 groups, 84/84 live GUI checks and all 24 layout checks, with zero compiler warnings and no ASan/UBSan reports. Both app and CLI pass strict signature verification and the signed DMG verifies independently. Tested on Apple Silicon macOS 27.3 with deployment target 14; other runtime versions and full VoiceOver/pixel-level validation are not certified. See [AUDIT-1.0.0.md](AUDIT-1.0.0.md).

## Developer & support

**Shubham Yadav** ([@dev-shubhamyadav](https://github.com/dev-shubhamyadav)) · [disklift.app@gmail.com](mailto:disklift.app@gmail.com?subject=DiskLift%201.0.0%20Feedback)

[Repository and documentation](https://github.com/dev-shubhamyadav/DiskLift) · [Report issues and feature requests](https://github.com/dev-shubhamyadav/DiskLift/issues) · [Security](SECURITY.md) · [Privacy](PRIVACY.md) · [Release notes](RELEASE-NOTES-1.0.0.md) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md) · [Discussions](https://github.com/dev-shubhamyadav/DiskLift/discussions)

Copyright © 2026 Shubham Yadav. All rights reserved.
