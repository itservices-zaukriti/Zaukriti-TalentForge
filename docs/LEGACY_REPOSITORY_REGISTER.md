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

Keep the existing website history as the predecessor record. A dedicated
website-only repository under the current company account is the preferred
long-term layout. Establish its deployment association and previous-site
rollback before transferring production or retiring the predecessor.

Archive, migration and integration changes remain pending. Both access paths
available to this chat reported read-only permissions on the legacy repositories.
