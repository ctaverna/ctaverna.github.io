---
layout: project
project: repolapse
title: Share your history
permalink: /projects/repolapse/share/
css:
  - /assets/css/repolapse.css
js:
  - /assets/js/repolapse-link.js
---

You can show the history of your own repository to anyone with a link, even if the repository is private. The people who open the link need no install and no access to your code. The steps:

1. Write the history to a small file on your computer.
2. Put the file in a public place, such as a public GitHub repository.
3. Make a link to the player for that file, with the style and panels you like.

## 1. Write the file

```bash
repolapse export --anonymize -o my-project.json.gz /path/to/my-repo
```

The file holds the shape of the history: when each commit happened, who made it (by label), and which files it touched. It never holds file contents, email addresses, full hashes or local paths. `repolapse export` reads only `git log` and the trees, so it is the same for a private repository as for a public one.

**Private repository?** Use `--anonymize`. Without it the file holds real author names, real directory and file names and the first line of every commit message, and anyone with the link can read them. With it they become labels such as `Author 1`, `dir-05` and `file-12`. The city keeps its shape, and the colours change.

To share only a part of the history, add `--since` and `--until`. The format is described in the [history format](https://github.com/ctaverna/repolapse/blob/main/docs/history-format.md).

## 2. Put it online

The player must be able to fetch the file from a public `https` address, from a site that allows other sites to read it. These do:

- **A public GitHub repository.** Make one (for example `my-histories`), add the file, and use the Raw address of the file: `https://raw.githubusercontent.com/YOU/my-histories/main/my-project.json.gz`.
- **GitHub Pages**, for a file in a site you already publish.

A file in a private repository does not work, because the player has no way to sign in. The file you share is the exported one, not your repository, so a public repository for histories does not expose your code.

If the file is large, check its size first: `repolapse stats` and `ls -lh` tell you. Go's history, with 69,000 commits, is 4.5 MB compressed.

## 3. Make the link

Paste the address of the file and choose how it should look. The link is made in this page and nothing is sent anywhere.

<div class="rl-maker" id="rl-maker">
  <label for="rl-src">Address of the file</label>
  <input type="url" id="rl-src" placeholder="https://raw.githubusercontent.com/YOU/my-histories/main/my-project.json.gz" autocomplete="off">

  <label for="rl-style">Style</label>
  <select id="rl-style">
    <option value="skyline">Skyline</option>
    <option value="treemap">Treemap</option>
    <option value="petri">Petri</option>
  </select>

  <fieldset><legend>Scenery of this style</legend><div id="rl-scenery"></div></fieldset>
  <fieldset><legend>Panels</legend><div id="rl-panels"></div></fieldset>

  <label for="rl-duration">Length of the replay, in seconds</label>
  <input type="number" id="rl-duration" value="60" min="1" max="600" style="width: 6rem; padding: .3rem .5rem;">
  <label style="font-weight: 400;"><input type="checkbox" id="rl-loop"> Start again at the end</label>

  <label>Link</label>
  <output id="rl-link"></output>
  <p id="rl-note" class="rl-error" role="status"></p>
  <div class="rl-maker-actions">
    <button type="button" id="rl-copy" class="btn btn-primary" hidden>Copy the link</button>
    <a id="rl-open" class="btn btn-outline-primary" href="#" hidden target="_blank" rel="noopener">Open it</a>
  </div>

  <label>To put it in a page</label>
  <output id="rl-iframe"></output>
</div>

The visitor can still change the style, the scenery and the panels with the gear button of the player: the link only sets where it starts.

## Good to know

- The file is read in the visitor's browser. The player sets no cookie and stores nothing. It counts how it is used (the style, the seconds played, whether the replay reached the end), never the address or the content of the file, and not at all when the browser asks not to be tracked.
- A link is the file address plus the choices. If you move or delete the file, the link stops working.
- To take a history down, delete the file from the public repository. Git keeps the old versions, so if the file held names it should not have, delete the repository, not only the file.
- The [gallery]({{ '/projects/repolapse/gallery/' | relative_url }}) is made this way. Its files live in the [repolapse-gallery](https://github.com/ctaverna/repolapse-gallery) repository.
