# SoloQuest Campaign Ledger Protection Protocol

The repository can hold multiple campaigns. **Each campaign is isolated in its own folder** under `campaigns/`. A campaign's ledger is authoritative only for that campaign. Never mix data between campaigns.

## Campaign folder structure

```
campaigns/
├── index.json
├── campaign-id/
│   ├── actual-ledger.json
│   ├── backups/
│   └── pending/
└── another-campaign/
    ├── actual-ledger.json
    ├── backups/
    └── pending/
```

- `campaigns/index.json` is the campaign registry used by the SoloQuest dashboard.
- Each registry entry has a unique folder ID and a display name.
- Each campaign's Actual Ledger lives at `campaigns/<campaign-id>/actual-ledger.json`.
- Backups and pending files stay inside that same campaign folder.
- Use the selected campaign ID for every fetch, update, backup, and verification step.
- Never use one campaign's ledger as the basis for another campaign.
- Do not move, merge, or copy campaign state unless the user explicitly asks.

## Ledger update transaction

For every DM turn that changes campaign state:

1. Confirm which campaign is active. If it is unclear, ask before changing any ledger.
2. Fetch the latest Actual Ledger from that campaign's folder. Never build a New Ledger from memory or from an older copy.
3. Keep an unchanged copy of the fetched Actual Ledger as the pre-update snapshot.
4. Resolve the player's action using that campaign's current ledger and the agreed DM rules.
5. Prepare the complete New Ledger. Preserve every existing field and confirmed fact unless the turn explicitly changes it.
6. Validate the New Ledger before saving:
   - It parses as valid JSON (if the ledger is JSON).
   - Required top-level sections and existing fields are present.
   - Character stats, HP, XP, resources, inventory, equipment, spells, quests, NPCs, relationships, locations, map, lore, journal, and campaign terms are preserved unless a justified change is recorded.
   - Inventory quantities and equipped-item references are consistent.
   - No unresolved placeholders, accidental empty sections, or truncated content.
   - The changes are explainable by the current turn.
7. Create a timestamped recovery snapshot of the current Actual Ledger in that campaign's `backups/` folder before replacing it. Never overwrite an existing snapshot.
8. Save the New Ledger using the exact current Git blob SHA. This prevents overwriting a newer concurrent version.
9. Fetch the saved ledger again and verify its contents match the intended New Ledger.
10. Only after verification, call it the new Actual Ledger and report the commit.
11. If any step fails, do not claim the save succeeded. Keep the old Actual Ledger authoritative, preserve the proposed New Ledger in that campaign's `pending/` folder when possible, and report what failed.

## Recovery rules

- Git commit history is an additional recovery source; never rewrite history or force-push to recover a ledger.
- Keep timestamped snapshots in that campaign's `backups/`, named like `ledger-YYYY-MM-DDTHH-mm-ssZ.json`.
- Keep at least the latest 10 snapshots per campaign. Do not automatically delete older snapshots unless the user approves a retention policy.
- A pending update belongs in that campaign's `pending/` and must never be treated as authoritative until verified.
- Before restoring a backup, fetch and preserve the current Actual Ledger too. Restore only after comparing the candidate backup with the current version.
- Never silently resolve conflicting facts. Preserve both versions and ask the user if the correct state cannot be determined.

## Important current limitation

The existing SoloQuest website currently stores campaigns in the browser (IndexedDB with localStorage fallback) and exports/imports JSON backups. The repository registry and dashboard do not automatically migrate browser campaigns. Each existing campaign must first be exported from SoloQuest and added to its own folder under `campaigns/`. Do not invent or initialize a replacement campaign ledger when the user's existing ledger has not been supplied.

## Authority

- Campaign Registry: `campaigns/index.json`, which lists available campaign IDs and display names.
- Actual Ledger: latest repository ledger in the selected campaign folder that passed save verification.
- New Ledger: proposed complete update for the current turn in the selected campaign.
- Snapshot: immutable copy of the previous Actual Ledger for that campaign.
- Pending Ledger: proposed update for that campaign that has not passed save verification.
