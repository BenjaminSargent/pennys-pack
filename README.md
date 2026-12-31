# Penny's Pack 

A cozy dungeon crawler: Penny leads five schnauzers, each a D&D class. Plain JS and canvas, no build step.

    python3 -m http.server 8064 --directory ~/pennys-pack

- `js/data.js`: the floor, steps, dogs and critters. Start here to change things.
- `js/story.js`: every word of the chapter: notes, puzzles, ending. `js/splash.js`: the studio splash.
- `js/market.js` and `js/story2.js`: chapter two, its map and its words. A new chapter is one more pair like this, added to `CHAPTERS` in `js/data.js`.
- `js/chapter3.js` to `js/chapter6.js`: one file a chapter, map and words together.
- `js/tale1.js` to `js/tale6.js`: Book Two, one file a chapter. `js/art2.js` paints its critters, scenery and doors.
- Words like `{dragon}` are filled in from the player's own choices.
- `js/main.js`: walking, commands, encounters, drawing. `js/art.js`: sprites, hats, tiles. `js/sound.js`: sounds, tap a word to hear it.
- `tools/publish.sh "message"` stamps a version and publishes.
- `?speed=4` runs faster and exposes `window.game` for testing.

Art is borrowed from our other games. Hats, tiles and doors are drawn in code.
