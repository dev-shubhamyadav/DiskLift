# DiskLift security model and reporting

DiskLift opens files that the user selects. Treat archives, disk images, metadata, package payloads and symbolic links as untrusted, even when they look familiar. Trusted installation requires the existing strict publisher and signature checks. Local development mode is explicitly separate and does not establish publisher trust. macOS Gatekeeper, quarantine and XProtect remain in effect. Unsupported or ambiguous operations fail closed; DiskLift does not silently overwrite destinations or discard partially consumed recovery state.

Startup integrity validates the expected bundle identity/copyright, regular helper and Apple's strict bundle/helper code-signature checks. This detects inconsistent or changed signed contents; an ad-hoc signature alone is not a Developer ID identity, proof of provenance, or protection against a fully replaced and re-signed application. The application is not a malware scanner. A valid hash or release signature does not guarantee safe runtime behavior.

The update checker uses the fixed GitHub release repository with HTTPS and bounded inputs. New release downloads require an explicit action and exact SHA-256 and an Ed25519 signature bound to the release tag/digest with a pinned public key. The private release-signing key must stay outside the repository, source archive and build artifacts, protected and backed up offline. Never share the private key or regenerate it silently: losing the established key requires a planned migration; a compromised key requires a new trusted build and an explicit public notice. No automatic update execution or installation, no silent overwrite, and quarantine preserved. An untrusted host, invalid/missing signature or checksum refuses the candidate. The system does not claim notarization, malware immunity or complete coverage of every malformed format.

## Report a security concern

Contact **disklift.app@gmail.com** with a short description, DiskLift version/build, macOS version and a *redacted* minimal reproduction. Do not include passwords, release keys, full logs, personal file paths, proprietary archives or private data. For a potential security issue, email privately rather than publishing exploit details; general issues/feature requests can go to [the GitHub issues page](https://github.com/dev-shubhamyadav/DiskLift/issues). No response-time guarantee is implied.

Copyright © 2026 Shubham Yadav. All rights reserved.
