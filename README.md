# MathIsFun!

A math learning game for kids in grades 2–6, designed around two scenarios where every calculation has real consequences. Sibling to [melody-vocab](https://github.com/jcheng14/melody-vocab).

🎮 **[Play it here](https://jcheng14.github.io/melody-math/)**

## Two scenarios

### 🐱 Cat Care
Take care of a kitten by solving math problems. Wrong answers mean the cat doesn't get fed correctly — health drops, the cat shrinks, gets sad or sick. Right answers grow the cat back to health and earn coins.

### 🚀 Rocket Launch
Build and launch a rocket by configuring 4 components (fuel, power, wiring, payload). **Every** calculation must be correct or the rocket explodes during launch. Teaches that small mistakes have big consequences in complex systems.

## Daily scenarios

Each session, a random story is picked from a pool of 12+ scenarios:

- 🐣 A New Tiny Kitten · 🤒 Whiskers is Sick · 🏃 Adventure Day · 🌧️ Rainy Day Comfort · 🎂 Birthday · 💊 Vet Visit
- 🛰️ Satellite Network · 🔧 Recovery Mission · 🪐 Mars Mission Prep · ⛈️ Beat the Storm · 👨‍🚀 ISS Resupply · ✨ Maiden Voyage

Each scenario has a story, a goal (10–15 problems for cat, 1–4 launches for rocket), a sense of urgency, and a visual condition that reflects the scene state.

## Features

- **Grades 2–6** with grade-appropriate math (whole numbers → fractions → decimals/percentages)
- **Per-player profiles** (Melody / Max) with independent progress
- **Galleons** earned per correct answer · 1000 = $1 real reward
- **Buddy emoji** rides a progress bar with contextual encouragement
- **Visual food** — fractions shown as filled measuring cups, whole numbers as countable items
- **Launchpad scene** with math labels floating around the rocket
- **Adaptive difficulty** — scales up after correct streaks, down after mistakes
- **Mobile-friendly** — works on iPad and phones

## Running locally

No build step. Open `index.html` in a browser, or run a local server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Tech stack

Vanilla HTML + CSS + ES modules. No dependencies, no build, no framework. Total ~25 files. State persists per-profile in `localStorage`.

## Structure

```
index.html           # Entry point
css/                 # All styles (variables, layout, themes, animations, celebration)
js/
  app.js             # Router
  state.js           # Game state singleton with per-profile localStorage
  scenarios.js       # Daily scenario definitions
  math/              # Problem generators (whole / fractions / decimals)
  components/        # Cat avatar, rocket, food visual, goal bar, celebrations
  screens/           # Profile select, home, grade select, topic select, cat game, rocket game
  utils/             # DOM helpers, math utilities, storage
```

## License

MIT — built for personal family use, but open for anyone to adapt for their own kids.
