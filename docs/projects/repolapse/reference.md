---
layout: project
project: repolapse
title: Reference
permalink: /projects/repolapse/reference/
css:
  - /assets/css/repolapse.css
---

{::options toc_levels="2..2" /}

* TOC
{: .toc .toc-title toc}

## Replay

```
repolapse [options] REPO
```

`REPO` is a local folder, the `https://` address of a public repository, or a history file made by `repolapse export`.

| Option | Default | What it does |
|---|---|---|
| `--since DATE`, `--until DATE` | whole history | the window to replay, passed to `git log` |
| `--duration SECONDS` | 60 | length of the replay |
| `--fps N` | 24 | frames per second |
| `--style NAME` | `skyline` | `skyline`, `treemap` or `petri` (see [Views]({{ '/projects/repolapse/views/' | relative_url }})) |
| `--scenery LIST` | `all` | what the style draws to look alive: `all`, `none`, or a list of its names (below) |
| `--hud LIST` | `header,board,calendar,ticker` | which panels to draw: `all`, `none`, or a list of `header`, `board`, `calendar`, `ticker`, `summary` |
| `--color MODE` | `auto` | `auto`, `truecolor`, `256`, `16` or `none` |
| `--plain` | | print the frames as text instead of drawing them |
| `--clone-timeout DURATION` | `2m` | the longest time to clone a repository given as an address |
| `--version` | | print the version |

Keys: `q` quits; Ctrl+C quits with exit code 130.

Give dates with a time (`2012-03-29T00:00:00`). A date alone means that day at the current time of day.

## Panels

The panels are the same for every style.

| Name | What it shows |
|---|---|
| `header` | the repository, the date and the counts |
| `board` | the busiest authors, each with their colour |
| `calendar` | the year, one square per day, with the days of the replay lit |
| `ticker` | the commit on show, on the last row |
| `summary` | a summary of the history, while the last picture is held |

## Scenery

Each style has its own names.

| Style | `--scenery` names |
|---|---|
| [Skyline]({{ '/projects/repolapse/views/skyline/' | relative_url }}) | `trees`, `weather`, `traffic` |
| [Treemap]({{ '/projects/repolapse/views/treemap/' | relative_url }}) | `gaps`, `flash`, `fade` |
| [Petri]({{ '/projects/repolapse/views/petri/' | relative_url }}) | `motion`, `life`, `flash`, `fade` |

## Other commands

| Command | What it does |
|---|---|
| `repolapse stats REPO` | commits, authors and files, to size up a history first |
| `repolapse snapshot --at DATE REPO` | one picture, for a date (or `--frame N`); takes `--style`, `--scenery`, `--hud`, `--size WxH` and `--summary` |
| `repolapse export -o FILE REPO` | writes a history file; `--anonymize` replaces names by labels; `--since`, `--until` and `--max-commits N` limit it |

See [Share your history]({{ '/projects/repolapse/share/' | relative_url }}) for what an exported file holds.

## The web player

[ctaverna.github.io/repolapse/play/](https://ctaverna.github.io/repolapse/play/) plays a history file in the browser. The link says what to play and how:

| In the link | Meaning | Default |
|---|---|---|
| `src` | the address of the file (https) | none: the page asks for one |
| `style` | `skyline`, `treemap` or `petri` | `skyline` |
| `scenery` | `all`, `none`, or a list of the style's names | `all` |
| `hud` | `all`, `none`, or a list of panels | `header,board,calendar,ticker` |
| `duration` | length of the replay in seconds (0.1 to 600) | 60 |
| `fps` | frames per second (1 to 60) | 24 |
| `t` | start at this many seconds | 0 |
| `loop=1` | start again at the end | off |
| `embed=1` | only the picture and a play button, for a frame in another page | off |
| `options=1` | with `embed=1`: also the gear button | off |
| `font=N` | the font size to start from, 8 to 40: a smaller one gives a sharper picture | 16 |

The gear button opens a panel with the style on top, then the scenery of that style, then the panels. Keys: space plays and pauses, left and right move one second, `Home` goes to the start, `f` is full screen.

The full documentation is in the [README](https://github.com/ctaverna/repolapse#readme) and in the [web player notes](https://github.com/ctaverna/repolapse/blob/main/docs/web-player.md).
