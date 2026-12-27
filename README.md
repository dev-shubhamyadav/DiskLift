# DiskLift 1.1.0

[![Release v1.1.0 Build 110](assets/badge-version.svg)](https://github.com/dev-shubhamyadav/DiskLift/releases/tag/v1.1.0)
[![macOS Apple Silicon](assets/badge-macos.svg)](#macos--existing-apple-silicon-release)
[![Windows x64 and ARM64 preview](assets/badge-windows.svg)](#windows-v110--native-public-preview-build-110)
[![SHA-256 and Ed25519 integrity](assets/badge-integrity.svg)](#exact-windows-package-checksums)

**Cross-platform** · Apple Silicon macOS 14+ and native Windows 11 x64/ARM64 (public preview) · Build 110

[Official website](https://dev-shubhamyadav.github.io/DiskLift/) · [All release downloads](https://github.com/dev-shubhamyadav/DiskLift/releases/tag/v1.1.0) · [Windows downloads and verification](#windows-v110--native-public-preview-build-110)

**Quick downloads:** [macOS Apple Silicon DMG](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-arm64.dmg) · [Windows x64 installer](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-x64-setup.exe) · [Windows ARM64 installer](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-arm64-setup.exe) · [Portable ZIPs and checksum verification](#windows-downloads)

Windows packages are an **unsigned public preview**; the separate Ed25519 release signatures and SHA-256 checksums authenticate release bytes, not Authenticode publisher identity. Verify before opening; do not bypass OS security warnings.

| macOS — official app mark (Apple Silicon) | Windows — real native WinUI dark dashboard |
| --- | --- |
| <img src="assets/disklift-macos-branding.png" alt="Official canonical DiskLift app icon, not an app screenshot" width="260"> | <img src="assets/disklift-windows-dark.png" alt="Actual Windows x64 DiskLift 1.1.0 Build 110 idle WinUI home screen, dark theme" width="420"> |

<details><summary>Windows light theme (actual native Build 110)</summary>

<img src="assets/disklift-windows-light.png" alt="Actual Windows x64 DiskLift 1.1.0 Build 110 idle WinUI home screen, light theme" width="720">

</details>

The Windows images are authentic native runner screenshots; the macOS image is the existing official app icon rather than a dashboard screenshot. macOS storage details are not shared publicly.

## macOS — existing Apple Silicon release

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

## Windows v1.1.0 — native public preview (Build 110)

Windows is a separate self-contained native build for **Windows 11 x64 (Intel/AMD) and ARM64 (Windows on Arm)** using the WinUI 3 interface and C++ engine. The existing Apple Silicon macOS 1.1.0 DMG, SHA-256/signature files, tag and Homebrew installation remain unchanged.

### Windows downloads

| Architecture | Per-user installer | Portable ZIP |
| --- | --- | --- |
| x64 | [Setup EXE](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-x64-setup.exe) · [.sha256](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-x64-setup.exe.sha256) | [Portable ZIP](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-x64-portable.zip) · [.sha256](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-x64-portable.zip.sha256) |
| ARM64 | [Setup EXE](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-arm64-setup.exe) · [.sha256](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-arm64-setup.exe.sha256) | [Portable ZIP](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-arm64-portable.zip) · [.sha256](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-arm64-portable.zip.sha256) |

[All Windows SHA-256 checksums](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/SHA256SUMS-windows.txt) · [Signed JSON manifest](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/windows-update-manifest.json) · [Detached Ed25519 signature](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/windows-update-manifest.json.sig) · [x64 updater envelope](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-Windows-x64.manifest) · [ARM64 updater envelope](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-Windows-arm64.manifest)

### WinGet status — pending Microsoft review

The `DiskLift.DiskLift` 1.1.0 package has been [submitted to Microsoft WinGet](https://github.com/microsoft/winget-pkgs/pull/518472) for x64 and ARM64. It is **not yet available through WinGet**. Once the submission is approved, merged and indexed in the catalog, the planned command is `winget install disklift` (or `winget install --id DiskLift.DiskLift --exact`). Until then, use the official Windows installer links above and verify the SHA-256.

### Exact Windows package checksums

| Package | SHA-256 |
| --- | --- |
| `DiskLift-1.1.0-win-x64-setup.exe` | `9f3f1b6cb4f75d0123da4ae9bcf32d35f130dc68cd6bbe5a5ec3b97659af346a` |
| `DiskLift-1.1.0-win-x64-portable.zip` | `f9e8eb6327609b9cb95a63ca2cfe385aae470817e6da6ad73524de08469be41d` |
| `DiskLift-1.1.0-win-arm64-setup.exe` | `5a0ec7a14202cac7464fc699f5c22738af8220d00dbaec631c14aa1210961f8c` |
| `DiskLift-1.1.0-win-arm64-portable.zip` | `862b5c0d6b5d34c8cdcdfd572e5f29873d1f869e223d9221f4fd8b478fbde3e4` |

**Windows security and first launch:** these builds have been independently checked using SHA-256 and production Ed25519-signed update manifests. They are **not commercially Authenticode signed (no OV/EV publisher certificate yet)**. A correct hash or release-manifest signature authenticates release bytes, not a Windows publisher identity or malware-free status. Do not bypass SmartScreen, Defender or other OS warnings; stop if Windows blocks an unfamiliar program or indicates an invalid signature or malware. Verify the chosen file against its matching sidecar before use, for example in PowerShell or Command Prompt:

```powershell
certutil -hashfile DiskLift-1.1.0-win-x64-setup.exe SHA256
```

The production Windows offline public-key SHA-256 fingerprint (raw 32-byte Ed25519 public key) is `9d50a3eb3092e671fef6230d6b0c3bfd3684c3c5a36cc662dbe0e3f85f6ff1e8`. The Windows updater verifies architecture-specific canonical signed envelopes and portable ZIP length/hash over HTTPS before saving. No auto-install or execution. Portable installation requires extracting the complete verified ZIP to a new directory and keeping its CLI/GUI/runtime together; the separate per-user installer has an optional review-only Explorer integration, off by default.

### Windows features and measured validation

- Native sequential archive review queue, destination presets, local theme/preferences, actual free-space estimates (2 GiB safety reserve), measured progress/physical allocation release and read-only top-level PE/MSI SHA-256/Authenticode inspection following verified output.
- **Keep Original is default.** Opt-in same-volume NTFS Reclaim Mode consumes verified source ranges only for bounded uncompressed USTAR, stored ZIP32/ZIP64 and verified plain single-extent ISO9660 mappings; treat consumed source as no longer an intact archive. Retain the remaining source and exact recovery stage together if interrupted. Compressed/Deflate ZIP, UDF bridge, solid/spanned, encrypted or ambiguous mappings cannot use consuming mode. Other supported archives such as compressed ZIP/TAR and 7z can use source-retaining extraction where safely supported. No untrusted executable content is automatically launched. ReFS and sudden power loss are not tested.
- Real native NTFS process-kill/recovery and independent member SHA-256 tests measured **79.53% physical allocation reduction before completion for a stored >4 GiB ZIP64 fixture**, **80.82% for a separate ~513 MiB USTAR fixture**, and 58,230,784 bytes freed while retrieving a plain ISO9660 member located beyond 4 GiB. These are observed fixture results, not universal savings guarantees. Six verified 64 MiB source-retaining benchmark transfers on each architecture observed CLI peak memory **11.73–14.17 MiB**, not a universal requirement or GUI memory claim.
- Native Windows release validation passed **219/219 counted acceptance checks per architecture (205 previous plus 14 offline signed-manifest checks)**, **8/8 CTest groups twice per architecture**, and real WinUI geometry and 24 native screenshot captures. The exact packaged x64 and ARM64 CLIs separately verified production-signed manifests, independently hashed portable ZIPs, and rejected modified signatures and same-length tampered ZIP bytes. Both installer/portable payloads tested on matching native Windows runners. Closed-source native implementation remains privately maintained.

Developer: Shubham Yadav (@dev-shubhamyadav) · disklift.app@gmail.com

## Developer & support

**Shubham Yadav** ([@dev-shubhamyadav](https://github.com/dev-shubhamyadav)) · [disklift.app@gmail.com](mailto:disklift.app@gmail.com?subject=DiskLift%201.1.0%20Feedback)

[Repository and documentation](https://github.com/dev-shubhamyadav/DiskLift) · [Report issues and feature requests](https://github.com/dev-shubhamyadav/DiskLift/issues) · [Security](SECURITY.md) · [Privacy](PRIVACY.md) · [Release notes](RELEASE-NOTES-1.1.0.md)

Copyright © 2026 Shubham Yadav. All rights reserved.
