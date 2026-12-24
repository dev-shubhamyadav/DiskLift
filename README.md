# DiskLift 1.1.0

**Build 110** · **macOS 14+** · **Apple Silicon arm64** · **Opt-in GitHub checks** · **SHA-256 + Ed25519 verified updates**

DiskLift is a native macOS utility that helps you inspect, extract and verify archives and disk images, and reclaim storage from supported sources only after explicit review. Its SwiftUI workspace keeps real progress and recovery state visible. Built for Apple Silicon.

| Workflow | What DiskLift provides |
|---|---|
| Disk images | Strict verification, compatibility preview, staged install, and eligible incremental reclaim with protected recovery state |
| Archives | ZIP/TAR extraction, repacking and independent integrity checks; bounded read-only package/nested previews |
| File workspace | Drag-and-drop shelf, command palette, native Finder integrations and watched-folder rules |
| Storage | APFS-aware estimates, progress, Lifetime Space Reclaimed, exact app-data Lift Out preview and individually confirmed Trash |
| Verification | SHA-256 checks, startup integrity consistency checks and pinned signed update verification |
| Privacy | Local processing, no analytics or tracking, optional GitHub release checks only after your choice |

## Download and verify

Use the exact assets from the official [GitHub repository](https://github.com/dev-shubhamyadav/DiskLift): `DiskLift-1.1.0-arm64.dmg`, `.dmg.sha256`, and `.dmg.sig`. Keep those exact filenames. The native implementation source remains privately maintained.

```sh
shasum -a 256 -c DiskLift-1.1.0-arm64.dmg.sha256
```

The detached signature binds the release version and SHA-256 digest to the release signing public key. A hash alone does not establish publisher trust. The native updater requires both checks and does not install or execute downloaded content. Maintainers may independently verify with the trusted private source checkout's public pin and Apple Command Line Tools, from the source folder (with release artifacts alongside it):

```sh
xcrun swiftc ReleaseSignature.swift ReleaseSigner.swift -o /tmp/disklift-release-verifier
/tmp/disklift-release-verifier verify v1.1.0 DiskLift-1.1.0-arm64.dmg ReleasePublicKey.swift
```

The verifier uses only the pinned public key in `ReleasePublicKey.swift`; the matching `.sha256` and `.sig` files must be adjacent to the DMG. A trusted copy of the public pin is essential; do not treat a key obtained from an untrusted mirror as independent trust.

## Installation and first launch

Open the verified DMG and drag DiskLift to Applications. Finish any previously saved recovery job in its original version before upgrading; do not delete journals or partial sources. The initial distribution is ad-hoc signed, not Developer ID notarized. Prefer notarized distributions for general use. Apple Gatekeeper may decline the developer build; see Apple's official [Safe opening guidance](https://support.apple.com/en-us/102445) for its per-app Privacy & Security process when you are certain the app and source are trustworthy. Never disable Gatekeeper globally or override malware/damage warnings. Installation remains your explicit decision. If you have independently verified this developer release and trust its source, macOS may offer a per-app choice after an attempted launch: open **System Settings → Privacy & Security**, inspect the specific DiskLift warning, and choose **Open Anyway** only for this trusted, verified build if appropriate. If the warning reports malware, damage, or an invalid signature, stop; do not override it.

## Release verification

The build 110 release gate requires all native, compatibility, UI, and signature checks, including the original 0.7.2 recovery fixture, before packaging. See the 1.1.0 audit and release notes for the final verified results. The previous build 105 validation is preserved in [AUDIT-1.0.0.md](AUDIT-1.0.0.md).

## Developer & support

**Shubham Yadav** ([@dev-shubhamyadav](https://github.com/dev-shubhamyadav)) · [disklift.app@gmail.com](mailto:disklift.app@gmail.com?subject=DiskLift%201.1.0%20Feedback)

[Repository and documentation](https://github.com/dev-shubhamyadav/DiskLift) · [Report issues and feature requests](https://github.com/dev-shubhamyadav/DiskLift/issues) · [Security](SECURITY.md) · [Privacy](PRIVACY.md) · [Release notes](RELEASE-NOTES-1.1.0.md)

Copyright © 2026 Shubham Yadav. All rights reserved.
