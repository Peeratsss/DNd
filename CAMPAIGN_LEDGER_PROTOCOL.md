# SoloQuest Campaign Ledger Protection Protocol

This repository is the campaign's persistent storage. The current campaign ledger remains the single source of truth ("Actual Ledger"). Do not split authoritative facts across separate files unless the user explicitly changes this design.

## Ledger update transaction

For every DM turn that changes campaign state:

1. Fetch the latest Actual Ledger from the repository. Never build a New Ledger from memory or from an older copy.
2. Keep an unchanged copy of the fetched Actual Ledger as the pre-update snapshot.
3. Resolve the player's action using the current ledger and the agreed DM rules.
4. Prepare the complete New Ledger. Preserve every existing field and confirmed fact unless the turn explicitly changes it.
5. Validate the New Ledger before saving:
   - It parses as valid JSON (if the ledger is JSON).
   - Required top-level sections and existing fields are present.
   - Character stats, HP, XP, resources, inventory, equipment, spells, quests, NPCs, relationships, locations, map, lore, journal, and campaign terms are preserved unless a justified change is recorded.
   - Inventory quantities and equipped-item references are consistent.
   - No unresolved placeholders, accidental empty sections, or truncated content.
   - The changes are explainable by the current turn.
6. Create a timestamped recovery snapshot of the current Actual Ledger before replacing it. Never overwrite an existing snapshot.
7. Save the New Ledger using the exact current Git blob SHA. This prevents overwriting a newer concurrent version.
8. Fetch the saved ledger again and verify its contents match the intended New Ledger.
9. Only after verification, call it the new Actual Ledger and report the commit.
10. If any step fails, do not claim the save succeeded. Keep the old Actual Ledger authoritative, preserve the proposed New Ledger as a clearly named pending recovery file when possible, and report what failed.

## Recovery rules

- Git commit history is an additional recovery source; never rewrite history or force-push to recover a ledger.
- Keep timestamped snapshots in `campaign/backups/`, named like `ledger-YYYY-MM-DDTHH-mm-ssZ.json`.
- Keep at least the latest 10 snapshots. Do not automatically delete older snapshots unless the user approves a retention policy.
- A pending update belongs in `campaign/pending/` and must never be treated as authoritative until verified.
- Before restoring a backup, fetch and preserve the current Actual Ledger too. Restore only after comparing the candidate backup with the current version.
- Never silently resolve conflicting facts. Preserve both versions and ask the user if the correct state cannot be determined.

## Important current limitation

The existing SoloQuest website currently stores campaigns in the browser (IndexedDB with localStorage fallback) and exports/imports JSON backups. This protocol does not itself migrate a browser campaign into GitHub or make the website read GitHub. The actual campaign must first be exported from SoloQuest and committed to the repository before this repository can serve as its authoritative ledger. Do not invent or initialize a replacement campaign ledger when the user's existing ledger has not been supplied.

## Authority

- Actual Ledger: latest repository ledger that passed save verification.
- New Ledger: proposed complete update for the current turn.
- Snapshot: immutable copy of the previous Actual Ledger.
- Pending Ledger: proposed update that has not passed save verification.
