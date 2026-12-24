# DiskLift 1.0.0 — Apple Silicon

A native macOS utility for inspecting, extracting and verifying disk images and archives, with an explicitly reviewed space-reclaim workflow for supported inputs. DiskLift is built with SwiftUI and a native C++ engine.

## Requirements

- Apple Silicon Mac (`arm64`)
- macOS 14 or later (tested natively on macOS 27.3; macOS 14 deployment target)
- Adequate free space and permissions for the selected operation; incremental reclaim supports only eligible verified formats and uses a safety reserve.

## Highlights

- Master build 105: native startup integrity checks, pinned Ed25519 release verification, guarded offline signing, actionable error guidance, redacted support diagnostics and narrowly scoped preference reset.

- Trusted and local-development app workflows with clear publisher-trust boundaries, exact filenames, verified staging, and non-overwrite protection.
- ZIP/TAR extraction, Archive Power Tools, package payload and bounded nested archive preview, and watched folders with explicit review rules.
- Read-only compatibility reports, SHA-256 verification, a guided welcome, and an optional menu-bar companion.
- Lifetime verified space-reclaimed telemetry, recovery controls and Lift Out app-data previews with individually confirmed Trash.
- Reworked dashboard layout and safer recovery handling; sanitizer and malformed-input regression coverage.

## Developer & Support

- Developer: **Shubham Yadav** ([@dev-shubhamyadav](https://github.com/dev-shubhamyadav))
- Support: [disklift.app@gmail.com](mailto:disklift.app@gmail.com?subject=DiskLift%201.0.0%20Feedback)
- Official repository: [dev-shubhamyadav/DiskLift](https://github.com/dev-shubhamyadav/DiskLift)
- [Report an issue or request a feature](https://github.com/dev-shubhamyadav/DiskLift/issues)

About DiskLift, the Welcome sheet and the Help menu provide contact actions, including copying the email and repository URL. The buttons open your own email client or browser only when you choose; DiskLift does not send feedback on your behalf.

## Check for updates

Choose **Check for Updates…** from DiskLift’s menu or About panel, dashboard or menu-bar companion. Daily checks are **off by default**; enabling the optional preference permits a check at most once per day while DiskLift is active. Manual checks use the official GitHub Releases HTTPS endpoint and show a clear result if no public release is available yet, if the network is offline, or if GitHub rate-limits requests. Automated tests use mocked responses and do not contact GitHub.

When a newer supported release has an official DMG, an exact matching SHA-256 sidecar and a valid detached Ed25519 signature bound to the release tag and digest, you can explicitly request **Download & Verify DMG**. DiskLift requires both SHA-256 and its pinned release signature before publishing without overwriting an existing Downloads file. Missing or invalid signatures, digests and mismatching candidates are refused. The release signature establishes possession of the established release-signing key, not Developer ID notarization or runtime safety. This is a download checker, not an unattended installer: it never opens, installs, or executes the downloaded update. Keep any saved recovery job intact and complete it in its original version before updating.

## Download and integrity check

Download `DiskLift-1.0.0-arm64.dmg`, its matching `.sha256` and `.sig` files, and optionally `DiskLift-1.0.0-source.zip` from the same verified release. With the installer and checksum file in the same folder, run:

```sh
shasum -a 256 -c DiskLift-1.0.0-arm64.dmg.sha256
```

A matching checksum proves the file matches the published digest. Verify the detached signature as well, using the public-key verification commands in [PUBLIC-RELEASE-README.md](PUBLIC-RELEASE-README.md). Neither check substitutes for Developer ID notarization. Do not proceed if the digest differs. Open the disk image and install the app only when no DiskLift recovery job is pending. Never delete a saved plan or partial source to force an update.

## Signing and first launch

This distribution is ad-hoc signed for local Apple Silicon integrity checks; it is **not Developer ID signed or notarized**. macOS Gatekeeper may therefore decline it. Prefer a Developer ID signed, notarized distribution for general users. If macOS blocks this developer build, review your trust in the release/source and its integrity before making any decision. Apple's official [Safe opening guidance](https://support.apple.com/en-us/102445) explains its per-app Privacy & Security decision, including when “Open Anyway” may be available. Never disable Gatekeeper globally or override a malware/damage warning. DiskLift itself does not change Gatekeeper settings or quarantine policy.

## Verification

Native verification: **33/33 release-gate groups, 84/84 live GUI checks, 24/24 measured window geometry combinations, zero compiler warnings and zero ASan/UBSan reports**. Strict hardened-runtime app and CLI signatures, DMG checksum and independent Ed25519 release signature verified. Build 105; SHA-256 `eb3528e69b2a7d699292798e93d83061d5863e1c869c5afbf2e83ad639fe2995`. See `AUDIT-1.0.0.md` for test scope and limitations. DiskLift does not claim perfect recovery from arbitrary corruption or guarantee physical APFS space savings. Keep originals when there is any uncertainty.

Copyright © 2026 Shubham Yadav. All rights reserved.
