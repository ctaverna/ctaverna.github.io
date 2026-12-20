---
layout: project
project: repolapse
title: Treemap
permalink: /projects/repolapse/views/treemap/
css:
  - /assets/css/repolapse.css
---

A history drawn as a map. It shows best which files are alive and which are left alone.

<div class="rl-shot"><img src="{{ '/assets/img/repolapse/view-treemap-redis.jpg' | relative_url }}" alt="The history of Redis as a treemap, last picture"></div>

## How to read it

Each territory is a group of files, with its name and its number of files written on it. Each file is a tile, in the colour of the author who touched it last.

- **A tile flashes** when its file is added or changed, and turns dark red for a moment when it is deleted.
- **Grey means untouched.** A tile turns grey as time passes without anyone touching it, and is mostly grey after a year. What is still worked on stands out.
- **The layout is fixed.** Each territory is a rectangle of tiles, laid out in a fixed order, so none jumps to the other side of the map.
- **The map grows.** It starts small in the middle. When it would no longer fit, the tiles get smaller (4×4 pixels, then 3×3, 2×2, 2×1, 1×1, then a pixel for several files) and the map grows again.
- **The label bar** of a busy territory takes the colour of its busiest recent author. How busy a territory is counts the changes to its files, halved every 30 days of history.

## Scenery

`--scenery` takes `all`, `none`, or a list of these names:

| Name | What it draws |
|---|---|
| `gaps` | the space between tiles; only while tiles are 3 pixels or more, so early on and in small histories |
| `flash` | a tile lights up when its file changes |
| `fade` | an untouched tile turns grey with time |

```bash
repolapse --style treemap MY_REPO
repolapse --style treemap --scenery flash MY_REPO    # no grey fading
```

## Good for

Spotting what is dead weight and what is the live core of a project. With `fade` on, a repository that is mostly grey is a repository that is mostly finished.

## Other styles

[Skyline]({{ '/projects/repolapse/views/skyline/' | relative_url }}) draws the same territories as buildings, and [Petri]({{ '/projects/repolapse/views/petri/' | relative_url }}) as colonies.
