---
layout: project
project: repolapse
title: Install repolapse
subtitle: One binary, a minute to set up, and a first replay right after
permalink: /projects/repolapse/install/
css:
  - /assets/css/repolapse.css
---

{::options toc_levels="2..2" /}

* TOC
{: .toc .toc-title toc}

## Before you start

repolapse runs `git` to read a history, so [Git](https://git-scm.com) must be on your `PATH`. You need nothing else. To replay a history file from the [gallery]({{ '/projects/repolapse/gallery/' | relative_url }}) you do not even need Git.

Use a terminal of at least 80×24 (120×40 looks best). For the full colours, use one with true colour support. On Windows use [Windows Terminal](https://aka.ms/terminal); the old console window is not supported.

## Install

Pick one way.

### macOS and Linux: Homebrew

```bash
brew install ctaverna/tap/repolapse
```

### Windows: Scoop

```powershell
scoop bucket add ctaverna https://github.com/ctaverna/scoop-bucket
scoop install repolapse
```

### Any system: Go

```bash
go install github.com/ctaverna/repolapse/cmd/repolapse@latest
```

You need Go 1.24 or later. The binary goes to `$(go env GOPATH)/bin`, which must be on your `PATH`.

### Any system: a downloaded binary

Download the archive for your system from the [releases page](https://github.com/ctaverna/repolapse/releases), check it against `checksums.txt`, and put the file anywhere on your `PATH`. It is a single static file.

On macOS, a file downloaded by hand needs this once, because it is not notarized (Homebrew does it for you):

```bash
xattr -d com.apple.quarantine repolapse
```

Check that it works:

```bash
repolapse --version
```

## Your first replay

Replay any repository you have on disk:

```bash
repolapse /path/to/any/repo
```

The replay takes 60 seconds, then the last picture stays on screen for three seconds with a summary. Press `q` to quit at any time.

No repository at hand? Replay one from the gallery. This downloads a small history file and plays it, with no Git needed:

```bash
curl -O https://ctaverna.github.io/repolapse-gallery/gallery/bitcoin-2009-2012.json.gz
repolapse --style petri bitcoin-2009-2012.json.gz
```

You can also give the address of a public repository. repolapse clones it into a temporary folder, without file contents, and removes the folder at the end:

```bash
repolapse https://github.com/golang/go --until 2012-03-29T00:00:00
```

Give dates with a time, as above. A date alone means "that day at the current time of day", so the number of commits could change depending on when you run it.

## Make it yours

| Option | What it does |
|---|---|
| `--since DATE`, `--until DATE` | replay only a window of the history |
| `--duration SECONDS` | length of the replay (default 60) |
| `--style NAME` | `skyline` (the default), `treemap` or `petri`: see [the three views]({{ '/projects/repolapse/views/' | relative_url }}) |
| `--scenery LIST` | what the style draws to look alive: `all`, `none`, or a list of the names of that style |
| `--hud LIST` | panels to draw, the same for every style: `all`, `none`, or a list of `header`, `board`, `calendar`, `ticker`, `summary` |
| `--color MODE` | `auto`, `truecolor`, `256`, `16` or `none`, if the colours look wrong |

For example, the same history as a map, with only the header and the ticker:

```bash
repolapse --style treemap --hud header,ticker MY_REPO
```

All options are in the [reference]({{ '/projects/repolapse/reference/' | relative_url }}).

Three commands are worth knowing:

```bash
repolapse stats MY_REPO                          # commits, authors, files: size up a history first
repolapse snapshot --at 2012-01-05 MY_REPO       # a single frame, to look at one moment
repolapse export -o my.json.gz MY_REPO           # a history file you can share
```

`export` writes a file with no email addresses, no full hashes and no local paths. Add `--anonymize` to also replace author, directory and file names by labels, so you can share the shape of a private project and not its names. The file plays in the browser at [the web player](https://ctaverna.github.io/repolapse/play/). To show it to other people with a link, even for a private repository, see [Share your history]({{ '/projects/repolapse/share/' | relative_url }}).

## Something wrong?

- **Colours look odd.** Try `--color 256` or `--color 16`. `NO_COLOR=1` draws with characters only.
- **A very large history is slow to start.** The whole history is read before the replay begins. Go's, with 69,000 commits, takes about five seconds on a laptop. For millions of commits, replay a window with `--since` and `--until`.
- **Anything else.** Open an [issue on GitHub](https://github.com/ctaverna/repolapse/issues). The full reference is in the [README](https://github.com/ctaverna/repolapse#readme).
