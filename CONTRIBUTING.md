# Contributing to DiskLift

Thank you for helping improve DiskLift. The core native source is maintained privately; this public repository welcomes documentation feedback, feature suggestions, and release testing.

## Suggest a feature

Start a [Discussion](https://github.com/dev-shubhamyadav/DiskLift/discussions) describing the problem, your intended workflow, and what a useful outcome would look like. Review the [roadmap](ROADMAP.md) first. For a specific, actionable request, use [Issues](https://github.com/dev-shubhamyadav/DiskLift/issues).

## Report a bug

Use the bug-report template in [Issues](https://github.com/dev-shubhamyadav/DiskLift/issues/new/choose). Include:

- DiskLift version and build number, macOS version, and Apple Silicon model.
- Steps to reproduce the problem using a small, non-sensitive test fixture.
- Expected and actual results, including a redacted error message.
- Whether the operation was an inspection, extraction, installation, or recovery.

Use **Help → Copy Redacted Support Diagnostic** to collect the diagnostic block. Review and redact it again before sharing. Never post credentials, personal file paths, real archive contents, private keys, or recovery journals. Report suspected security issues through the private contact in [SECURITY.md](SECURITY.md), not a public issue.

## Test a release

Download the official [release artifacts](https://github.com/dev-shubhamyadav/DiskLift/releases) and follow the verification and installation guidance in the [README](README.md). Test with disposable fixtures and keep originals and recovery journals safe. Report the exact version, platform, and outcome. Do not disable macOS security protections.

Documentation suggestions are welcome. Core implementation changes are coordinated by the maintainer; the public repository is not the native implementation checkout. All rights are reserved under [LICENSE](LICENSE).
