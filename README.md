# SoloQuest

A lightweight, local-first solo tabletop RPG companion. The first prototype is a single HTML file with no build step or external dependencies.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser (Chrome, Edge, or Opera).
3. Create a campaign, make a character, and start editing the dungeon map.

Campaigns are stored in the browser's local storage on that PC and browser. Use **Saves & settings → Export current campaign** or **Export all campaigns** to make JSON backups. Import a JSON backup to restore it.

## Prototype features

- Campaign creation with 5e SRD-compatible, Homebrew, and custom ruleset choices.
- Character sheet with editable fields and five editable sample character templates.
- 14 × 10 tile map with floor, wall, water, door, player, and enemy tiles.
- Dice roller for common dice and expressions such as `2d6+3`.
- Journal entries and local campaign save/load.
- JSON backup export and import
- AI Dungeon Master chat using an OpenAI-compatible API endpoint, with per-campaign conversation history
- Configurable hosted AI provider or a compatible local model server (for example, Ollama).

## Roadmap

The AI Dungeon Master chat connection is now implemented, but it requires you to configure a compatible AI provider. Tactical movement/combat rules and richer campaign tools are still planned. The current 5e option provides a compatible sheet/setup foundation; it does not include copyrighted rulebook text.

## Privacy

The prototype does not send campaign data to a server. Browser storage is local to the browser profile. Clearing browser site data can erase saves, so keep exported backups.


## AI setup

Open **Dungeon Master** and configure an OpenAI-compatible chat-completions endpoint, model name, and optional API key. AI requests are only sent when you press **Send action**. A local model server can keep requests on your PC, but must be installed and configured separately.
