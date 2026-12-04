# Campaigns

Every campaign has its own isolated folder. Register each campaign in `index.json`.

## Structure

```
campaigns/
├── index.json
├── campaign-id/
│   ├── actual-ledger.json
│   ├── backups/
│   └── pending/
└── another-campaign-id/
    ├── actual-ledger.json
    ├── backups/
    └── pending/
```

- Use a stable, URL-safe folder ID (lowercase letters, numbers, and hyphens).
- Each `actual-ledger.json` is authoritative only for that campaign.
- Backups and pending updates stay inside that campaign's folder.
- Never copy facts, characters, inventory, quests, or other state between campaigns unless the user explicitly requests it.
- The dashboard reads `index.json` and lets the user choose a campaign.
- Add a campaign by creating its folder and ledger, then adding an entry to `index.json`.

The existing legacy `campaign/actual-ledger.json` path is retained only for the earlier migration notes; new campaigns belong under `campaigns/`.
