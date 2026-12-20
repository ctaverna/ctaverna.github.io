---
layout: project
project: repolapse
title: Three ways to see a history
permalink: /projects/repolapse/views/
css:
  - /assets/css/repolapse.css
---

The same history can be drawn in three styles. All three read the same data and show the same panels. They differ in what a repository looks like.

<ul class="rl-views">
  <li><a href="{{ '/projects/repolapse/views/skyline/' | relative_url }}"><img src="{{ '/assets/img/repolapse/view-skyline-postgres.jpg' | relative_url }}" alt="PostgreSQL as a city skyline" loading="lazy"><strong>Skyline</strong><span>A city. Directories are buildings, files are floors, commits light windows.</span></a></li>
  <li><a href="{{ '/projects/repolapse/views/treemap/' | relative_url }}"><img src="{{ '/assets/img/repolapse/view-treemap-redis.jpg' | relative_url }}" alt="Redis as a treemap" loading="lazy"><strong>Treemap</strong><span>A map. Every file is a tile, and a group of files is a territory.</span></a></li>
  <li><a href="{{ '/projects/repolapse/views/petri/' | relative_url }}"><img src="{{ '/assets/img/repolapse/view-petri-postgres.jpg' | relative_url }}" alt="PostgreSQL as colonies in a petri dish" loading="lazy"><strong>Petri</strong><span>A dish. Each territory is a colony that grows, drifts and touches its neighbours.</span></a></li>
</ul>

## Which one to pick

| You want to see | Use |
|---|---|
| How big the project is, and where the work happens | Skyline |
| Which files are alive and which are left alone | Treemap |
| Which parts of the code change together | Petri |

## What they share

- **Territories.** The groups of files are the same in every style. In the skyline they are buildings.
- **Colours.** A file takes the colour of the last author who touched it, the same colour as on the authors board.
- **Panels.** The header, the authors board, the year calendar, the ticker with the commit on show, and a summary at the end. They are the same for every style, and each can be switched off with `--hud`.
- **Scenery.** What a style draws to look alive. Each style has its own, and it can be left out with `--scenery`.

## Choose a style

In the terminal:

```bash
repolapse --style treemap MY_REPO
```

In the browser, the gear button of the [web player](https://ctaverna.github.io/repolapse/play/) has the style on top, and a link made with `style=treemap` opens it directly. See [Share your history]({{ '/projects/repolapse/share/' | relative_url }}) to make such a link.
