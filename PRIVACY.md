# DiskLift privacy

DiskLift operates on files you select, or on explicitly enabled watched-folder rules. Archive contents, file paths, hashes, history, preferences, recovery journals and lifetime-space telemetry are processed locally. DiskLift does not send analytics, advertising telemetry, tracking identifiers or diagnostic reports automatically. Local files may contain personal information; review selections before extracting or sharing them.

## Network activity is optional

Manual **Check for Updates…** sends a normal HTTPS request to the official GitHub release API. Automatic daily checks are disabled by default; opting in permits periodic checks while the app runs. A user-requested download retrieves the public release assets and verification sidecars from GitHub's release infrastructure. GitHub sees ordinary network metadata (such as IP address and request headers); its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) applies. DiskLift does not upload selected archives, file contents, local hashes or diagnostics to determine available updates. No unattended install or execution. Self-tests use mocks and do not contact GitHub.

## Contact and local data

The support actions open the link or email client you choose, or copy a contact to your clipboard. DiskLift does not send email on your behalf. The redacted diagnostic action copies a bounded local report only on request; review it before sharing. Optional native notifications use macOS authorization. Preference reset is limited to the listed interface settings and does not clear recovery state. Explicitly reviewed Trash actions, and deliberate supported source-reclaim workflows, may change selected files; read-only diagnostics never do so.

Contact: **disklift.app@gmail.com**.

Copyright © 2026 Shubham Yadav. All rights reserved.
