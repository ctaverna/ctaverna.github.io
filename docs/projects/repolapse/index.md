---
layout: project
project: repolapse
title: repolapse
subtitle: Replay the history of any Git repository as a city skyline
permalink: /projects/repolapse/
css:
  - /assets/css/repolapse.css
---

<div class="rl-hero">
  <video autoplay muted loop playsinline preload="metadata" poster="{{ '/assets/img/repolapse/poster.jpg' | relative_url }}"
         aria-label="Forty years of Go in eight seconds: a city grows from a single building site in 1972 to a skyline in 2012">
    <source src="{{ '/assets/img/repolapse/hero.mp4' | relative_url }}" type="video/mp4">
  </video>
  <p class="rl-caption">The history of Go, from Brian Kernighan's "hello, world" (dated 1972) to Go 1.0 (2012), in eight seconds.</p>
</div>

<p class="rl-actions">
  <a class="btn btn-primary" href="{{ '/projects/repolapse/install/' | relative_url }}">Install it</a>
  <a class="btn btn-outline-primary" href="{{ '/projects/repolapse/gallery/' | relative_url }}">Browse the gallery</a>
  <a class="btn btn-outline-secondary" href="https://github.com/ctaverna/repolapse">Source on GitHub</a>
</p>

Every directory is a building. As the commits play, buildings rise, windows light up in the colour of whoever is working there, new districts go up under scaffolding, and the camera pulls back as the city outgrows the screen.

repolapse is one binary that reads `git log` and draws the replay in your terminal. There is no server and no account. A history can also be exported to a small file and played in the browser, which is how the [gallery]({{ '/projects/repolapse/gallery/' | relative_url }}) works.

## What you get

- **A city per repository.** Directories are buildings, floors are files, lit windows are commits, and every author has a colour. A small project and a huge one look very different.
- **Life in the streets.** Trees, weather and traffic move around the towers, and the sky runs through day and night. Each of these can be switched off.
- **Panels.** An authors board, a year calendar, the current commit, and a summary that stays on screen at the end.
- **Any window of time.** Replay a whole history, or only the months around a big refactor, with `--since` and `--until`.
- **Shareable files.** `repolapse export` writes a history as a JSON file with no email addresses, no full hashes and no local paths. Anyone can play it in the browser.

## Very different cities

Each of these is the last picture of a replay. Click one to watch it.

<ul class="rl-strip">
  <li><a href="{{ '/projects/repolapse/gallery/' | relative_url }}#redis"><img src="{{ '/assets/img/repolapse/gallery/redis.jpg' | relative_url }}" alt="The city of Redis" loading="lazy"><span>Redis</span></a></li>
  <li><a href="{{ '/projects/repolapse/gallery/' | relative_url }}#postgres"><img src="{{ '/assets/img/repolapse/gallery/postgres.jpg' | relative_url }}" alt="The city of PostgreSQL" loading="lazy"><span>PostgreSQL</span></a></li>
  <li><a href="{{ '/projects/repolapse/gallery/' | relative_url }}#awesome"><img src="{{ '/assets/img/repolapse/gallery/awesome.jpg' | relative_url }}" alt="The city of the awesome list" loading="lazy"><span>awesome</span></a></li>
</ul>

## Where to go next

- [Install and try it]({{ '/projects/repolapse/install/' | relative_url }}): Homebrew, Scoop, Go or a plain binary, and a first replay in a minute.
- [The gallery]({{ '/projects/repolapse/gallery/' | relative_url }}): fourteen histories of well-known projects, with a note on what to watch in each.
- [The story behind it]({{ '/ergo-skyline/' | relative_url }}): the blog post where five AI models were asked to build this kind of program from the same brief.
- [Source code and issues](https://github.com/ctaverna/repolapse). It is open source, under the MIT license.
