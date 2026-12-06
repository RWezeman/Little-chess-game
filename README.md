# Little Chess Garden

A tiny chess mini-game for young children: collect stars and catch walking pawns with a rook, bishop, queen, knight, king or a team of pieces. Every finished puzzle earns a sticker.

Play: https://rwezeman.github.io/Little-chess-game/

- `index.html` – the whole game in one file (this is what GitHub Pages serves)
- `src/` – sources: `build.py` assembles `template.html` + `extra.html` + `core.js` (rules, solver, hints) + `newlevels.json` + `main.js` into `index.html`; `gen.js` generates and checks levels

Progress is saved in the browser on each device. Use "Grown-ups: backup code" in the sticker book to save or restore it.

Features: 7 puzzle worlds on a map path, stars and stickers, mystery eggs with rare stickers (one per 5 stickers), dress-up hats and colours unlocked by stars, hint button, and two extra modes: Pawn race (2 players or vs phone) and Little monsters (you are the pawns).

Next level tab: guard puzzles (Safe squares, Run away!, Free or protected?, Protect a friend, Find the safe path). Enemy pieces stand still but capture any unprotected piece they can reach. Levels are generated with `src/gen_nextlevel.js` and checked by the solver in `core.js`.
