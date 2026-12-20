---
layout: project
project: repolapse
title: Skyline
permalink: /projects/repolapse/views/skyline/
css:
  - /assets/css/repolapse.css
---

The default style: a history drawn as a city. It shows best how big a project is and how it grew.

<div class="rl-shot"><img src="{{ '/assets/img/repolapse/view-skyline-postgres.jpg' | relative_url }}" alt="The history of PostgreSQL as a city skyline, last picture"></div>

## How to read it

A building is a directory, a floor is a number of files, a lit window is a commit, and its colour is the author's colour on the billboard.

- **The city.** A big directory is split into its subdirectories, and small ones share a building, so there are about twenty in all. The plan is made once, from the whole history, so buildings never jump around.
- **Floors are files.** The scale is files per floor, and it never goes down. When the tallest building would not fit, the camera pulls back and every building gets shorter. A ruler of ticks beside the city shows it, with no caption.
- **Windows are commits.** A new file flashes bright, a deleted one flashes red before it goes dark. New buildings go up under scaffolding, and empty ones come down in rubble.
- **The sky.** It runs through day and night and follows the times of day of the commits loosely. It is scenery, not data: the real date is in the header.

## Scenery

`--scenery` takes `all`, `none`, or a list of these names:

| Name | What it draws |
|---|---|
| `trees` | the avenue, with trees that change with the seasons |
| `weather` | rain, leaves, snow and clouds |
| `traffic` | the cars in the street |

```bash
repolapse --scenery trees,traffic MY_REPO     # no weather
repolapse --scenery none MY_REPO              # only the buildings
```

## Good for

Comparing sizes and shapes: a small project and a huge one look very different. Try the [gallery]({{ '/projects/repolapse/gallery/' | relative_url }}): Redis grows from one building, PostgreSQL is a metropolis.

## Other styles

[Treemap]({{ '/projects/repolapse/views/treemap/' | relative_url }}) and [Petri]({{ '/projects/repolapse/views/petri/' | relative_url }}) draw the same territories as a map and as colonies.
