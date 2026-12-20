---
layout: project
project: repolapse
title: Petri
permalink: /projects/repolapse/views/petri/
css:
  - /assets/css/repolapse.css
---

A history drawn as colonies of bacteria in a dish. It shows best which parts of the code change together.

<div class="rl-shot"><img src="{{ '/assets/img/repolapse/view-petri-postgres.jpg' | relative_url }}" alt="The history of PostgreSQL as colonies in a petri dish, last picture"></div>

## How to read it

Each territory is a colony. Each file is a tile in the colour of the author who touched it last, and flashes, turns red or fades to grey just as in the [treemap]({{ '/projects/repolapse/views/treemap/' | relative_url }}).

- **Colonies grow.** A colony grows from a fixed seed into an irregular patch: a new file takes the free place next to the colony nearest its seed, bent by a noise, so the patch grows in lobes. Two colonies never touch.
- **Colonies that change together pull each other.** Colonies whose files change in the same commits drift together, so parts of the code that are tied end up side by side. The others push each other away, so when the work moves on, colonies part again.
- **The busy ones are in the middle.** Busy colonies gather around the centre of the work, and quiet ones are pushed out to the edges.
- **The dish is alive.** A slow current turns it and eddies wander over it, so it never settles. The view pulls back smoothly as the colonies spread.
- **Labels.** A small colony has its label beside it.

## Scenery

`--scenery` takes `all`, `none`, or a list of these names:

| Name | What it draws |
|---|---|
| `motion` | the forces between colonies and the current of the dish |
| `life` | wobbling edges, specks of colour around busy colonies, and the breathing rim |
| `flash` | a tile lights up when its file changes |
| `fade` | an untouched tile turns grey with time |

```bash
repolapse --style petri MY_REPO
repolapse --style petri --hud header,ticker --scenery motion,flash MY_REPO
```

## Good for

Finding the parts of a code base that are tied together, and watching them part when the work moves on. It is also the most fun to look at.

## Other styles

[Skyline]({{ '/projects/repolapse/views/skyline/' | relative_url }}) draws the same territories as buildings, and [Treemap]({{ '/projects/repolapse/views/treemap/' | relative_url }}) as a map.
