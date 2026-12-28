# Penny's Pack (prototype)

A cozy dungeon crawler: Penny leads five schnauzers, each a D&D class. Plain JS and canvas, no build step.

    python3 -m http.server 8064 --directory ~/pennys-pack

- `js/data.js`: the floor, steps, dogs and critters. Start here to change things.
- `js/main.js`: walking, commands, encounters, drawing. `js/art.js`: sprites, hats, tiles. `js/sound.js`: sounds, read-aloud.
- `?speed=4` runs faster and exposes `window.game` for testing.

Art is borrowed from our other games. Hats, tiles and doors are drawn in code.
