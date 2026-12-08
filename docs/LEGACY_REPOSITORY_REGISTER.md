# Legacy repository consolidation register

Assessment date: 8 December 2026

| Repository | Source preserved | Disposition |
| --- | --- | --- |
| `itservices-zaukriti/Zaukriti-TalentForge` | `main` at `a1aed3b452077b268320ca27925b16823fca7521` and annotated tag `v1.2-stable` | Retain as the TalentForge historical record. The relaunch branch contains the independent public brand site. Confirm active deployment dependencies before archiving. |
| `itservices-zaukriti/Vidya-Forge` | `main` at `b514a2262fef32d11d5da92ffdf0969d13022921`. Nine commits and no advertised tags. A local mirror passed `git fsck --full`. | Retain pending ownership and licence review. The education prototype has distinct source and is not confirmed as a byte-for-byte duplicate of a current repository. |

The legacy account's public inventory returned these two repositories and no
separate VidyaArth repository. GitHub reported no Actions workflows configured
on either repository. No repository-level licence was reported for either.

The Vidya comparison covered the complete legacy default tree and the default
trees of ten likely successors. Branch and tag inventories were recorded for
those candidates. No matching file blobs or common legacy commits were found
on the default branches checked. Current systems cover related tutoring,
mobile, evaluation and conversation workflows. That functional overlap does
not establish source equivalence across every branch or establish permission to
reuse individual files. The original prototype should be retained while relevant
owners review its unique material and any third-party components.

The official website is maintained on the `codex/website-production` branch.
TalentForge continues to have its original default branch and historical tag.
The visibility, archival status and deployment configuration of the legacy
repositories are preserved pending evidence that they have no active consumers.
