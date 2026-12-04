# Legacy campaign migration note

This folder is retained for the initial setup notes only. **New campaigns must be stored separately under `../campaigns/<campaign-id>/`** and registered in `../campaigns/index.json`.

The existing SoloQuest campaign is currently stored in browser storage, and its export has not yet been provided. Do not create a replacement ledger or overwrite campaign data from memory. Export each existing campaign separately from SoloQuest, then migrate each exact JSON export into its own campaign folder.

See `../campaigns/README.md` for the folder structure and `../CAMPAIGN_LEDGER_PROTOCOL.md` for the update and recovery procedure.
