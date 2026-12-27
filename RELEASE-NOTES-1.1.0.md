# DiskLift 1.1.0 — Apple Silicon (build 110)

## Release scope

- Batch extraction queue: review each queued operation with visible progress; retain original archives and never overwrite existing output implicitly.
- Custom destination presets: make choosing frequently used destinations easier while retaining safe destination checks.
- Finder tag preservation: retain supported Finder tags under the established metadata and verification rules; unsupported or ambiguous metadata stays fail-closed.

The strict native startup integrity checks, pinned Ed25519 release signatures, source and recovery invariants, and opt-in update checking remain unchanged.

## Requirements and integrity

Apple Silicon (arm64), macOS 14 or later, adequate disk space and appropriate permissions. Download the DMG and both matching sidecars from the exact official release, and verify them as described in [PUBLIC-RELEASE-README.md](PUBLIC-RELEASE-README.md). The distribution is ad-hoc signed; it is not Developer ID notarized. Never override malware, damage, or invalid-signature warnings.

## Build and verification

The final integrated release gate passed all 35 groups, including 94 native live GUI checks and 24 layout checks, with zero compiler warnings. See [AUDIT-1.1.0.md](AUDIT-1.1.0.md) for actual results, limitations and package verification. No candidate is publicly released by this local preparation.

Run from the private source checkout on an Apple Silicon Mac as a normal user:

```sh
bash package.sh /path/to/original/DiskLift-0.7.2
```

The gate fails if the original legacy-resume fixture is absent, and includes destination-preset and Finder-tag regression tests. New signed artifacts are written once, without overwriting prior release assets, under `build/release-110/`.

Developer: Shubham Yadav (@dev-shubhamyadav) · disklift.app@gmail.com

Copyright © 2026 Shubham Yadav. All rights reserved.

---

## Windows v1.1.0 — native public preview (Build 110)

Windows is a separate self-contained native build for **Windows 11 x64 (Intel/AMD) and ARM64 (Windows on Arm)** using the WinUI 3 interface and C++ engine. The existing Apple Silicon macOS 1.1.0 DMG, SHA-256/signature files, tag and Homebrew installation remain unchanged.

### Windows downloads

| Architecture | Per-user installer | Portable ZIP |
| --- | --- | --- |
| x64 | [Setup EXE](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-x64-setup.exe) · [.sha256](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-x64-setup.exe.sha256) | [Portable ZIP](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-x64-portable.zip) · [.sha256](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-x64-portable.zip.sha256) |
| ARM64 | [Setup EXE](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-arm64-setup.exe) · [.sha256](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-arm64-setup.exe.sha256) | [Portable ZIP](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-arm64-portable.zip) · [.sha256](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-1.1.0-win-arm64-portable.zip.sha256) |

[All Windows SHA-256 checksums](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/SHA256SUMS-windows.txt) · [Signed JSON manifest](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/windows-update-manifest.json) · [Detached Ed25519 signature](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/windows-update-manifest.json.sig) · [x64 updater envelope](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-Windows-x64.manifest) · [ARM64 updater envelope](https://github.com/dev-shubhamyadav/DiskLift/releases/download/v1.1.0/DiskLift-Windows-arm64.manifest)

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

### WinGet status — pending Microsoft review

The `DiskLift.DiskLift` 1.1.0 package has been [submitted to Microsoft WinGet](https://github.com/microsoft/winget-pkgs/pull/518472) for x64 and ARM64. It is **not yet available through WinGet**. Once the submission is approved, merged and indexed in the catalog, the planned command is `winget install disklift` (or `winget install --id DiskLift.DiskLift --exact`). Until then, use the official Windows installer links above and verify the SHA-256.
