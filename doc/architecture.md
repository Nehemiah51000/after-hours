# Architecture

| Folder        | Holds                                      |
| ------------- | ------------------------------------------ |
| `app/`        | Routes, layout and global styles           |
| `components/` | UI components                              |
| `lib/game/`   | Pure game rules, with no React             |
| `data/`       | Card decks and board layout                |
| `stores/`     | Zustand stores                             |
| `hooks/`      | React hooks connecting stores to the UI    |
| `utils/`      | Helpers, including the storage abstraction |

Folders are created when their first file is added.

## Roadmap

1. Together mode: one shared phone
2. Apart mode: two phones joined by a room code

## Turn flow

`idle → rolling → moving → landed → idle`

- `lib/game/turn.ts` decides what happens at each beat.
- `hooks/useTurnSequence.ts` decides when it happens.
- `stores/gameStore.ts` holds and saves the state through `utils/storage.ts`.

## Screens

`components/App.tsx` shows the age gate, then the lobby, then the game.
Lobby choices live in `stores/settingsStore.ts`.

## Later

- Custom cards written by players (in the original HTML version)
