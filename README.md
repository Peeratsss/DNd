# SoloQuest

A lightweight, local-first solo tabletop RPG companion. The prototype is a single HTML file with no build step or external front-end dependencies.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser (Chrome, Edge, or Opera).
3. Create a campaign, make a character, and start exploring.

Campaigns are stored in the browser's local storage on that PC and browser. Use **Saves & settings → Export current campaign** or **Export all campaigns** to make JSON backups. Import a JSON backup to restore it.

## Current features

- Campaign creation with 5e SRD-compatible, Homebrew, and custom ruleset choices.
- Editable character sheet with five editable sample character templates.
- 14 × 10 tile map with floor, wall, water, door, player, and enemy tiles.
- Click-to-move player token with speed-based movement limits and blocked terrain.
- Turn-based combat with initiative order, enemy HP/AC, damage, healing, and death saves.
- Ability checks that roll a d20 plus the selected ability modifier against a chosen DC.
- Dice roller for common dice and expressions such as `2d6+3`, plus ability checks.
- Journal entries and local campaign save/load.
- JSON backup export and import.
- AI Dungeon Master chat using an OpenAI-compatible chat-completions endpoint.
- Per-campaign DM conversation history and campaign/character/house-rule context passed to the DM.

## Configure the AI Dungeon Master

Open **Dungeon Master** in the app and enter:

- **API endpoint:** the chat-completions endpoint supplied by your AI provider.
- **Model name:** the model identifier supported by that endpoint.
- **API key:** optional for local servers; required by many hosted providers.

The app defaults to an Ollama-compatible local endpoint as an example. You must install and start Ollama or another compatible server yourself, download a model, and configure browser-origin/CORS access if the browser blocks the request. This app does not install or launch an AI model.

AI requests are only sent when you press **Send action**. With a local endpoint, the request can stay on your PC. With a hosted provider, your current campaign context and recent conversation are sent to that provider.

## Rulesets

The 5e option provides a character-sheet and campaign foundation compatible with the 5e SRD approach; it does not bundle complete paid rulebooks or reproduce copyrighted rulebook text. Homebrew and Custom let you write your own campaign rules and DM instructions.

## Privacy and backups

Campaign saves, DM conversation history, and AI settings are stored in this browser profile. API keys are stored in browser local storage and are not encrypted. Clearing browser site data can erase saves and settings, so export backups regularly.