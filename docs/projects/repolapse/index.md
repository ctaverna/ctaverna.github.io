---
layout: project
project: repolapse
title: repolapse
subtitle: Time-lapse for Git repositories
permalink: /projects/repolapse/
css:
  - /assets/css/repolapse.css
---

<div class="rl-hero">
  <video autoplay muted loop playsinline preload="metadata" poster="{{ '/assets/img/repolapse/poster.jpg' | relative_url }}"
         aria-label="Forty years of Go in eight seconds: a city grows from a single building site in 1972 to a skyline in 2012">
    <source src="{{ '/assets/img/repolapse/hero.mp4' | relative_url }}" type="video/mp4">
  </video>
  <p class="rl-caption">Skyline view: the history of Go, from Brian Kernighan's "hello, world" (dated 1972) to Go 1.0 (2012), in eight seconds.</p>
</div>

<p class="rl-actions">
  <a class="btn btn-primary" href="{{ '/projects/repolapse/install/' | relative_url }}">Install it</a>
  <a class="btn btn-outline-primary" href="{{ '/projects/repolapse/gallery/' | relative_url }}">Browse the gallery</a>
  <a class="btn btn-outline-secondary" href="https://github.com/ctaverna/repolapse">Source on GitHub</a>
</p>

repolapse turns the history of a Git repository into a time-lapse. The commits play in order and the project grows on screen: files appear, change and go quiet, and every author has a colour. You can draw it as a city skyline, as a treemap or as colonies in a petri dish.

repolapse is one binary that reads `git log` and draws the replay in your terminal. There is no server and no account. A history can also be exported to a small file and played in the browser, which is how the [gallery]({{ '/projects/repolapse/gallery/' | relative_url }}) works.

## What you get

- **Three views.** A [skyline]({{ '/projects/repolapse/views/skyline/' | relative_url }}), a [treemap]({{ '/projects/repolapse/views/treemap/' | relative_url }}) and a [petri dish]({{ '/projects/repolapse/views/petri/' | relative_url }}), all from the same data and the same colours: every author has one.
- **Life in the picture.** Each view has its own scenery: trees, weather and traffic in the city, flashing and fading tiles in the map, drifting colonies in the dish. Every piece can be switched off.
- **Panels.** A header, an authors board, a year calendar, the commit on show, and a summary at the end. They are the same in every view, and each can be switched off.
- **Any window of time.** Replay a whole history, or only the months around a big refactor, with `--since` and `--until`.
- **Shareable files.** `repolapse export` writes a history as a JSON file with no email addresses, no full hashes and no local paths. Anyone can play it in the browser, also for a private repository: see [Share your history]({{ '/projects/repolapse/share/' | relative_url }}).

## Three ways to see a history

The same history, in each view. Click one to read about it.

<ul class="rl-views">
  <li><a href="{{ '/projects/repolapse/views/skyline/' | relative_url }}"><img src="{{ '/assets/img/repolapse/view-skyline-postgres.jpg' | relative_url }}" alt="PostgreSQL as a city skyline" loading="lazy"><strong>Skyline</strong><span>Directories are buildings.</span></a></li>
  <li><a href="{{ '/projects/repolapse/views/treemap/' | relative_url }}"><img src="{{ '/assets/img/repolapse/view-treemap-redis.jpg' | relative_url }}" alt="Redis as a treemap" loading="lazy"><strong>Treemap</strong><span>Files are tiles on a map.</span></a></li>
  <li><a href="{{ '/projects/repolapse/views/petri/' | relative_url }}"><img src="{{ '/assets/img/repolapse/view-petri-postgres.jpg' | relative_url }}" alt="PostgreSQL as petri colonies" loading="lazy"><strong>Petri</strong><span>Territories are colonies.</span></a></li>
</ul>

## Very different cities

Each of these is the last picture of a replay. Click one to watch it.

<ul class="rl-strip">
  <li><a href="{{ '/projects/repolapse/gallery/' | relative_url }}#redis"><img src="{{ '/assets/img/repolapse/gallery/redis.jpg' | relative_url }}" alt="The city of Redis" loading="lazy"><span>Redis</span></a></li>
  <li><a href="{{ '/projects/repolapse/gallery/' | relative_url }}#postgres"><img src="{{ '/assets/img/repolapse/gallery/postgres.jpg' | relative_url }}" alt="The city of PostgreSQL" loading="lazy"><span>PostgreSQL</span></a></li>
  <li><a href="{{ '/projects/repolapse/gallery/' | relative_url }}#awesome"><img src="{{ '/assets/img/repolapse/gallery/awesome.jpg' | relative_url }}" alt="The city of the awesome list" loading="lazy"><span>awesome</span></a></li>
</ul>

## Where to go next

- [Views]({{ '/projects/repolapse/views/' | relative_url }}): the three styles, how to read each, and what each can draw.
- [Share your history]({{ '/projects/repolapse/share/' | relative_url }}): publish the file of your own repository, even a private one, and make a link to it.
- [Reference]({{ '/projects/repolapse/reference/' | relative_url }}): every option, panel and link parameter.
- [Install and try it]({{ '/projects/repolapse/install/' | relative_url }}): Homebrew, Scoop, Go or a plain binary, and a first replay in a minute.
- [The gallery]({{ '/projects/repolapse/gallery/' | relative_url }}): fourteen histories of well-known projects, with a note on what to watch in each.
- [The story behind it]({{ '/ergo-skyline/' | relative_url }}): the blog post where five AI models were asked to build this kind of program from the same brief.
- [Source code and issues](https://github.com/ctaverna/repolapse). It is open source, under the MIT license.
