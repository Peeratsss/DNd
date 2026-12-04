# Campaign data

The intended authoritative campaign file is `actual-ledger.json`.

**Migration is pending.** The existing campaign is currently stored in the old SoloQuest app's browser storage, and its export has not yet been provided in this repository. Do not create a replacement ledger or overwrite campaign data from memory. Export the existing campaign JSON from SoloQuest, then migrate that exact file here.

- `actual-ledger.json`: authoritative campaign state (to be migrated).
- `backups/`: timestamped snapshots created before every ledger replacement.
- `pending/`: proposed updates that have not passed save verification.

See `../CAMPAIGN_LEDGER_PROTOCOL.md` for the required update and recovery procedure.
