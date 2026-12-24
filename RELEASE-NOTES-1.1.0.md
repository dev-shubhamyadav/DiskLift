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

The historical helper `publish-update.sh` is not compatible with this protected output layout. It must not be run for this release: it expects older asset paths and performs broad tag/push operations. Publication remains a separate, explicitly reviewed step.

Developer: Shubham Yadav (@dev-shubhamyadav) · disklift.app@gmail.com

Copyright © 2026 Shubham Yadav. All rights reserved.
