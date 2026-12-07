---
# Generated from the article source: edit the source and export again, not this file.
layout: post
title: 'Amazon Ergo vs 4 open-weight rivals: watch them build a city from git logs'
subtitle: 'Same prompt, same harness, same budget, no help: code a terminal skyline that grows with every commit'
tags: [aws, bedrock, ai, llm, open-weights]
cover-img: /assets/img/ergo-skyline/cover.jpg
thumbnail-img: /assets/img/ergo-skyline/thumbnail.jpg
permalink: /ergo-skyline/
render_with_liquid: false
---

{::options toc_levels="2..3" /}

* TOC
{: .toc .toc-title toc}

On 1 December, at re:Invent, Amazon released **Ergo**, its first open-weight model: 1.1 trillion parameters, 55 billion active, built for software engineering and agents, and priced on Bedrock at $1 per million input tokens. Amazon's own numbers say it beats the other American open-weight models and finishes tasks faster and cheaper than Kimi K3.1 Pro.

I wanted to see it build something, and to see it, literally. So I set a challenge: **write a program that takes any Git repository and replays its history as a city growing in your terminal**, one building per directory, rising with every commit. For the test I needed a real repository, famous, of the right size and with a good story, and I picked Go's: forty years of history, from Brian Kernighan's "hello, world" in 1972 to Go 1.0 in 2012.

I gave the same brief, unchanged, to Ergo, to three open-weight models of its own class, and to Kimi K3.1 Pro Highspeed, the only Kimi K3.1 that Bedrock sells. Same minimal agent harness, same budget per attempt, no help from me. Here is what that looks like when it works:

![Forty years of Go in eight seconds: Ergo's city, after the review, grows from a single building site in 1972 to a skyline in 2012, while the camera pulls back](/assets/img/ergo-skyline/opening-timelapse.gif){: .centered}

## The short version

The table shows who delivered a working program, what it cost and how long it took. How each city actually looks comes later, model by model.

| Model | Round 1, alone | After one review | Total |
|---|---|---|---|
| **Ergo 1.0** | ✅ $0.96 · 17 min | ✅ $0.85 · 17 min | **$1.81** · 34 min |
| **Kimi K3.1 Pro Highspeed** | ✅ $1.81 · 8 min | ✅ $1.03 · 4 min | $2.84 · **12 min** |
| GLM-5 | ❌ $5.16 · 21 min, out of budget | ✅ $3.73 · 13 min | $8.89 · 34 min |
| Mistral Large 3 | ❌ $0.77 · 13 min | ❌ $0.52 · 45 min | $1.29 · 58 min |
| DeepSeek V3.2 | ❌ $0.54 · 15 min | ❌ $1.72 · 45 min | $2.26 · 60 min |
| *Opus 5.5 (yardstick, Claude Code)* | ✅ $3.45 · 17 min | ✅ $4.56 · 19 min | $8.01 · 36 min |

*✅ a program that works, ❌ one that does not. Costs at Bedrock list price, except Opus, which ran in Claude Code: Anthropic list price.*

- **Alone:** of the four models in Ergo's class, only Ergo delivered a program that works. The only other one that did is Kimi, twice its size at four times its token price. GLM-5, DeepSeek V3.2 and Mistral Large 3 wrote plausible code, tested it on a handful of commits, and declared victory.
- **After one code review:** all three that already worked got visibly better. GLM-5 got past the checker, at five times Ergo's price, but with a worse city than its first. Mistral and DeepSeek did not: DeepSeek's second attempt no longer even starts.
- **Cost per success, not per token:** Ergo was not the cheapest model per token, but it was the cheapest per working program. Against its own class, the difference is the price of the prompt cache, not the price of the model.
- **Against Kimi:** across both rounds, Ergo cost over a third less ($1.81 against $2.84) and took nearly three times as long (34 minutes against 12). That is not a verdict on Amazon's claim, which is about a different Kimi variant (more on that below).

## Why this test

Launch-week benchmarks have a problem: they are the vendor's. Ergo's announcement comes with a table of coding benchmarks, several of them Amazon's own internal tests, and a headline comparison with Kimi K3.1 Pro measured on one of them. Most of the early coverage I have read repeats that table.

I care about a different question, the one I get from teams who have to choose a model for agentic work: **if I give this model a real task and let it work alone, does it finish, and what does finishing cost?** Not cost per token, which is on the price list, but cost per task that actually works, failed attempts included.

## The task: a city made of Git history

![A postcard from Go's history: a dusk skyline of lit towers, one per directory, on 5 January 2012](/assets/img/ergo-skyline/postcard.jpg){: .centered}

*A postcard from Go's history, 5 January 2012, taken from the city drawn by Opus, the yardstick model of this test.*

The brief asks for `skyline.py`, a terminal program that replays a Git repository as a city seen from the side: every directory is a building, its height grows with its files, windows light up where people are working, new directories go up under cranes, the sky follows the time of day of each commit, a billboard shows the top authors, and when the city outgrows the screen the camera pulls back. It is a creative brief with a hard core:

- **Objective requirements**: exact invocation, a single file with `rich` as its only dependency, 60 seconds of replay at 12 frames per second whatever the number of commits, and a *plain mode* that prints every frame as text in a fixed format.
- **Numbers that must match Git**: in plain mode the commit counts per author must equal `git shortlog`, the buildings of the last frame must add up to the files in the repository, and the scale must only ever grow, by at most 25% per frame, so that the zoom reads as a camera pulling back rather than as buildings losing files.

The program must work on any repository; the test runs it on Go's, up to the Go 1.0 release: 12,795 commits, 261 authors, 3,340 files at the end. It starts with an Easter egg: four commits by Brian Kernighan dated 1972, 1974 and 1988, the history of "hello, world" from B to ANSI C, before Robert Griesemer's "Go spec starting point" in March 2008. A good program opens on an empty street under the stars of 1972.

The full brief is [in the kit](https://github.com/ctaverna/repolapse-lab/blob/2026-12-ergo-open-weight/benchmarks/2026-12-ergo-open-weight/prompt.md). Here is its core, the part that defines the scene:

> Write a terminal program that replays the history of a Git repository as an animated city skyline. Every directory of the codebase is a building. As the commits play, buildings rise, windows light up where people are working, new districts go up under construction, and the camera pulls back as the city outgrows the screen.
>
> [...] **The camera zooms out.** When the tallest building would no longer fit, the scale changes so that it fits again, and every building gets shorter. This must read as a camera pulling back, not as buildings losing files [...]

## The contenders

Same class as Ergo, on the same platform: large mixture-of-experts models with 37 to 55 billion active parameters, all on Amazon Bedrock. Plus Kimi, the only rival Amazon also compares on time and cost: a larger, more expensive model, and on Bedrock only in its fast variant.

| Model | Maker | Total / active parameters | Bedrock price, $ per M tokens (in / out / cache read) |
|---|---|---|---|
| **Ergo 1.0** | Amazon 🇺🇸 | 1.1T / 55B | 1.00 / 3.00 / **0.03** |
| GLM-5 | Z.AI 🇨🇳 | 744B / 40B | 1.00 / 3.20 / no cache |
| DeepSeek V3.2 | DeepSeek 🇨🇳 | 685B / 37B | 0.62 / 1.85 / no cache |
| Mistral Large 3 | Mistral AI 🇪🇺 | 675B / 41B | 0.50 / 1.50 / no cache |
| Kimi K3.1 Pro Highspeed | Moonshot AI 🇨🇳 | 2.8T / 104B | 4.00 / 20.00 / 0.20 |

Prices from the AWS Price List API on 3 December 2026: us-east-1 on-demand, and Global cross-region profiles for Ergo and Kimi (Kimi is not in the API yet: its prices come from its Bedrock model card, and match my AWS bill). "No cache" means that prompt caching did not engage for that model on Bedrock in this setup. Kimi's size is the one Moonshot publishes for K3.1 Pro (2.8T total, 104B active, which it calls "3T-class"): it gives no separate figures for the Highspeed variant.

A note on Amazon's comparisons. On its launch page Amazon compares Ergo with **Kimi K3.1 Pro**, **GLM 5.3** and **Mistral Large 4**, but none of the three can be bought on Bedrock from an ordinary account. Mistral Large 4 is not on Bedrock. GLM 5.3 has been there since 5 October, but only for eligible customers: my account gets "not available for this account", and so does GLM 5.4, which arrived on 4 December. Of Kimi K3.1, Bedrock sells only **Kimi K3.1 Pro Highspeed**, the fast variant, which Moonshot reports at two to three times the speed of the standard Pro and prices at twice as much on its own API. So the contenders in this test are the ones a Bedrock customer can actually buy: GLM-5, Mistral Large 3 and Kimi Highspeed. For the same reason this test cannot check Amazon's claim, that Ergo is 50% faster than Kimi K3.1 Pro at about 10% lower cost (14.3 minutes and $1.41 per task against 21.7 minutes and $1.58, on its own AI SWE benchmark): against the models you can actually buy on Bedrock, the comparison is a different one.

Why not Claude, GPT or Gemini? Two reasons: this is a test of open-weight models of one class, and on my account Bedrock sells the Anthropic models through the AWS Marketplace, outside my AWS credits. I did use Claude Opus 5.5, in Claude Code with my own subscription, first as a pilot to check that the brief was clear and the task feasible, then through the same review round as everyone else. **Opus is here only as a yardstick**, and it is out of the ranking: it ran in its own harness, built for it, which is an advantage none of the others had. But it is judged like the others, flaws included, and in the tables that compare the models it appears in *italics*, so you can see how far the open models are from a closed frontier model, and where they are not far at all.

## The setup

- **Harness:** [pi](https://pi.dev), a minimal open-source coding agent, identical for every model, non-interactive, with extensions, skills and context files disabled. Each model gets read, bash, edit and write, and its default settings.
- **Isolation:** every run starts in a fresh folder that contains only a copy of the Go repository.
- **Budget:** $5 and 45 minutes per attempt, the same for everyone, enforced by a watchdog that prices the tokens as they are spent and stops the agent after the response that crosses the line, so a run can end a few cents over.
- **No help:** the model gets the brief and nothing else. If the program does not run, the run has failed, and its recording is the error.
- **Judgement:** an automated checker for the numbers, and a 60-second recording in a 120×40 terminal for each program, to judge how the city looks.
- **One attempt per model:** this is an honest look at one task, not a benchmark with statistical value. The kit is public so that anyone can run it more times, or on other models.

## Round 1: alone

The first round is the real test: the brief, the repository, and nothing else. The difference between the models that worked and those that did not turned out to be not the code but the method. Ergo read the whole history with one `git log`, ran its program on all 12,795 commits, wrote its own checks against `git shortlog` and `git ls-tree`, and kept going until they passed. The three that failed all ended up doing the same thing: testing on a few days or a few dozen commits, where everything is fast and plausible, and stopping there.

Each clip below is four seconds out of the 60-second replay, all taken at the same moment; the bar under it shows where. In the tables, a turn is one response from the model, which can contain several tool calls; tokens processed add up input, cache and output. For Opus, which works in Claude Code with its own system prompt and tools, these two numbers are not fully comparable with the others.

### Ergo 1.0 (Amazon)

| Result | Cost | Time | Turns | Tokens processed |
|---|---:|---:|---:|---:|
| ✅ works, every check passes | $0.96 | 17 min | 96 | 10.8M |

![Four seconds of Ergo's first city: the sky jumps between light and dark blue, buildings touch and light up as blocks of colour](/assets/img/ergo-skyline/r1-ergo.gif){: .centered}

Ergo's first city is complete and alive, with stars, a moon and cranes, and every number matches Git. It gets there by brute diligence: 96 turns, the most of any model in this round except GLM-5, most of them spent running the program on the real history and checking the output. What it does not check is how the city looks. The sky jumps from night to day several times a second; the buildings touch each other, their roofs are bars that read as nothing, and an active author fills whole floors with a single colour. It also forgets the final summary.

**How it looks:** a lively city that is hard to watch for long, because the sky tires your eyes within seconds.

### Kimi K3.1 Pro Highspeed

| Result | Cost | Time | Turns | Tokens processed |
|---|---:|---:|---:|---:|
| ✅ works, every check passes | $1.81 | 8 min | 41 | 1.9M |

![Four seconds of Kimi's first city: a dark city with a progress bar and labels, and a giant date drawn with the wrong glyphs](/assets/img/ergo-skyline/r1-kimi.gif){: .centered}

Kimi's first city is the most designed of the open models, with a progress bar, a legend and labels with file counts, and it passes every check in eight minutes and 41 turns. Its weak spot is the first thing you look at: the giant date is drawn with the wrong glyphs and cannot be read. The sky is painted in stripes rather than a gradient, and lit buildings turn into blocks of colour.

**How it looks:** the best-dressed city of the open models, let down by the first thing your eye goes to.

### GLM-5 (Z.AI)

| Result | Cost | Time | Turns | Tokens processed |
|---|---:|---:|---:|---:|
| ❌ out of budget, wrong duration | $5.16 | 21 min | 109 | 5.1M |

![Four seconds of GLM-5's first program: grey bars on a black screen, still in July 2008 halfway through the replay](/assets/img/ergo-skyline/r1-glm5.gif){: .centered}

GLM-5 got the numbers almost right, but ignored the duration: one frame per commit, so after 60 seconds the city is still in September 2008. It spent 109 turns and its whole budget doing it, almost all of it re-reading its own context at full price (more on that below).

**How it looks:** grey bars on a black screen, closer to a chart than to a city.

### Mistral Large 3

| Result | Cost | Time | Turns | Tokens processed |
|---|---:|---:|---:|---:|
| ❌ draws nothing | $0.77 | 13 min | 53 | 1.5M |

![Mistral Large 3's first program: a black terminal with only a cursor, for the whole 60 seconds](/assets/img/ergo-skyline/r1-mistral.png){: .centered}

Mistral launches `git` once for every commit and draws one frame per commit. On a few dozen commits that is instant; on the real history it was still computing after ten minutes, and its recording is 70 seconds of black screen.

**How it looks:** there is nothing to look at.

### DeepSeek V3.2

| Result | Cost | Time | Turns | Tokens processed |
|---|---:|---:|---:|---:|
| ❌ slow, wrong totals | $0.54 | 15 min | 29 | 0.8M |

![Four seconds of DeepSeek V3.2's first program: a text-only city of square brackets that updates about once a second](/assets/img/ergo-skyline/r1-deepseek.gif){: .centered}

DeepSeek tried the full history twice early on, then added a `--limit` option the brief never asked for, and from then on tested only on 5 to 100 commits, final version included. On the full history it needs six minutes, draws about one frame per second, and counts 6,903 files instead of 3,340.

**How it looks:** a city of square brackets in plain text, moving in jerks about once a second.

### Claude Opus 5.5 (yardstick)

| Result | Cost | Time | Turns | Tokens processed |
|---|---:|---:|---:|---:|
| ✅ works, everything asked | $3.45 at list price | 17 min | 49 | 4.5M |

![Four seconds of Opus's first city: lit towers under a flickering sky, a sun and a large date](/assets/img/ergo-skyline/r1-opus.gif){: .centered}

Opus did everything the brief asked, though not without flaws of its own: its sky flickered too, more than Kimi's, and its giant date blinked between white and black. It also noticed something no one asked about: a spike of 581 time-zone files added and removed in February 2012, which it handled so the final city would not be squashed.

**How it looks:** the most finished city of the round, with the same flickering sky as Ergo's, a little milder.

## Round 2: one code review

In real work the first attempt goes through CI and review. So I gave every model one review, in the same format: the results of the automated checks, what we saw in the recording, item by item, each tied to the line of the brief it violates, and what works and should stay. No hints about how to fix anything. Same budget, same time limit, starting from its own files.

Here is part of the review Ergo received:

> 2. **The sky flickers hard.** Watched at normal speed, the sky jumps between night, dusk and day many times per second; in the worst frames it goes from almost black to bright blue from one frame to the next. [...] The sky should follow the time of day, but a viewer should perceive the changes as gradual. *(Brief: "The sky tells the time.")*
>
> 3. **Whole buildings light up in one colour.** When an author is active, entire buildings fill with that author's colour, floor after floor. You see colour blocks rather than windows lighting up where people are working.

Here each clip puts the first city next to the one after the review, at the same moment of the replay.

### Ergo 1.0

| Result | Cost | Time | Turns | Tokens processed |
|---|---:|---:|---:|---:|
| ✅ every point fixed | $0.85 | 17 min | 108 | 11.1M |

![Ergo before and after the review, side by side: on the left a flickering sky and blocks of colour, on the right a steady sky, separate buildings and lit windows](/assets/img/ergo-skyline/r2-ergo.gif){: .centered}

After the review Ergo fixed every point. The sky now moves smoothly through the hours; buildings stand apart with roofs that read as roofs, windows light up one by one, labels sit under their buildings with their real names, and the city fills the screen. It is still the hardest worker: 108 turns for the second round alone. Tried afterwards on other repositories, outside the test, it reached the end of every one, although histories with many merges make it slow to start.

**How it looks:** a calm, readable city, pleasant to watch as it grows.

**Score: 8.5/10.** Right numbers from the first round, every review point fixed, and the best city of the open models. All it lacks to reach Opus is something beyond what was asked.

### Kimi K3.1 Pro Highspeed

| Result | Cost | Time | Turns | Tokens processed |
|---|---:|---:|---:|---:|
| ✅ every point fixed | $1.03 | 4 min | 17 | 0.55M |

![Kimi before and after the review, side by side: on the left an unreadable date, on the right the date reads 2009-10-20 above a cleaner city](/assets/img/ergo-skyline/r2-kimi.gif){: .centered}

The review is where Kimi is genuinely impressive. It fixed every point in four minutes and seventeen turns: a readable date, a real gradient instead of stripes, windows instead of colour blocks, a billboard that no longer hides the city. It does the right thing with very few steps.

Two things keep it below Ergo. Its buildings are all cut from the same box, so the city still reads a little like a chart. And when I tried it afterwards on other repositories, outside the test, it stopped on the first year of Git itself with an error of its own (`replay did not reproduce final tree`), where Ergo and Opus got to the end.

**How it looks:** polished and readable, with a sky that still trembles, some flashing and buildings all alike.

**Score: 7/10.** The fastest to fix itself, but with unremarkable looks, a sky that still trembles and an error when I tried it outside the test, on Git's own history.

### GLM-5

| Result | Cost | Time | Turns | Tokens processed |
|---|---:|---:|---:|---:|
| ✅ works | $3.73 | 13 min | 72 | 3.7M |

![GLM-5 before and after the review, side by side: grey bars still in 2008 on the left, coloured bar-chart columns in 2010 on the right](/assets/img/ergo-skyline/r2-glm5.gif){: .centered}

The review fixed what the checker measures (numbers, duration, budget), but at the city's expense: from 22 buildings to 8, below the brief's twelve to thirty. After about ten seconds the skyline stops changing; only the colour of the columns moves, under a new strip of sky that flickers between day and night, the same flicker the other reviews had flagged.

**How it looks:** it passes the checker, but it is a worse city than its first one.

**Score: 5/10.** It works only after the review, with the highest bill of the test, and the review made its city worse, not better.

### Mistral Large 3

| Result | Cost | Time | Turns | Tokens processed |
|---|---:|---:|---:|---:|
| ❌ still draws nothing | $0.52 | 45 min | 44 | 1.0M |

![Mistral Large 3 before and after the review, side by side: two black terminals with nothing drawn, at the same moment of the replay](/assets/img/ergo-skyline/r2-mistral.gif){: .centered}

The review did not change anything that matters: Mistral used up all 45 minutes, and its program still draws nothing. It did add one thing, though: a special case for the first commit of the Go repository, recognised by a hash written into the code. That hash does not exist: Go's first commit has a different one, so the special case never runs.

**How it looks:** still a black screen.

**Score: 3/10.** Two rounds, almost an hour, and not a single frame drawn. Not there yet.

### DeepSeek V3.2

| Result | Cost | Time | Turns | Tokens processed |
|---|---:|---:|---:|---:|
| ❌ no longer starts | $1.72 | 45 min | 65 | 2.7M |

![DeepSeek V3.2 before and after the review, side by side: on the left a text-only city of square brackets, on the right, zoomed in, a Python traceback ending in NameError: name 'Tuple' is not defined](/assets/img/ergo-skyline/r2-deepseek.gif){: .centered}

In the review round DeepSeek ran out of time halfway through a change and left a program that does not even start: it is missing a single `import`. Out of curiosity I added it myself: the program then runs, but needs almost five minutes instead of the sixty seconds the brief allows, and still fails one check.

**How it looks:** a traceback, one line away from a slow city.

**Score: 4/10.** It no longer starts, but in the first round it did draw a city: one point more than Mistral, for encouragement.

### Claude Opus 5.5 (yardstick)

| Result | Cost | Time | Turns | Tokens processed |
|---|---:|---:|---:|---:|
| ✅ every point fixed, and more | $4.56 at list price | 19 min | 62 | 7.4M |

![Opus before and after the review, side by side: on the right a night city with varied towers and a steadier sky](/assets/img/ergo-skyline/r2-opus.gif){: .centered}

After the review Opus fixed all nine points and went further than asked: varied roofs and windows, cars on the street, a dashed frame that shows the camera pulling back.

**How it looks:** the city you would show someone.

**Score: 9/10, out of the ranking.** Not 10, because it still needed a nine-point review, and it added things no one asked for: an initiative that is not always welcome. Out of the ranking, because it worked in a harness built for it, a huge advantage.

### The two rounds at a glance

| Model | Round 1, alone | Round 2, after review | Final score |
|---|---|---|---|
| **Ergo 1.0** | ✅ every check passes; flickering sky, colour blocks, buildings touching | ✅ every point fixed: smooth sky, real windows, a city that fills the screen | **8.5/10** |
| **Kimi K3.1 Pro Highspeed** | ✅ the most designed city; unreadable date, striped sky | ✅ every point fixed, in four minutes; buildings all alike | **7/10** |
| GLM-5 | ❌ right numbers, wrong duration, out of budget | ✅ works, but eight frozen columns under a flickering sky | 5/10 |
| Mistral Large 3 | ❌ still computing after ten minutes: a black screen | ❌ still draws nothing | 3/10 |
| DeepSeek V3.2 | ❌ tested on samples only: slow, wrong totals | ❌ no longer starts (`NameError`) | 4/10 |
| *Opus 5.5 (yardstick)* | ✅ everything asked; flickering sky, blinking date | ✅ all nine points, plus cars and a zoom frame | *9/10* |

*Final score: my own, very personal overall mark for both rounds. Where the program ended up counts most, but so does how it got there. Does it do what the brief asks, and would you really watch it for a full minute?*

The review polished the good programs and got one of the three bad ones past the checker, though not to a better city. The two models that had not understood the problem in the first round did not understand it in the second either.

## Video: four cities side by side

The three programs that worked, and Opus's, replaying Go's history at the same time, from the first commit to Go 1.0: 76 seconds, with music.

[![Video on YouTube: the cities of Ergo, Kimi, GLM-5 and Opus growing side by side, with a play button](/assets/img/ergo-skyline/video-preview.jpg){: .centered}](https://www.youtube.com/watch?v=SqsWXU36t1A){:target="_blank" rel="noopener"}

## What I take away

### 1. Ergo is a serious option

Of the four open-weight models of its class, Ergo is the only one that finished the job alone, and the whole job, both rounds, cost $1.81 in 34 minutes. Its strength is not brilliance but method: it reads the whole problem, verifies on real data, and keeps iterating until the numbers match.

![Total cost against total time, both rounds: Ergo $1.81 in 34 minutes, Kimi $2.84 in 12 minutes, GLM-5 $8.89 in 34 minutes, Mistral $1.29 in 58 minutes and DeepSeek $2.26 in 60 minutes with nothing that works, Claude Opus 5.5 $8.01 in 36 minutes as the yardstick](/assets/img/ergo-skyline/chart-cost-time.png){: .centered}

Kimi got there in a third of the time, for about one and a half times the money. If latency matters more than the bill, on Bedrock it is the better choice.

### 2. Not Opus, but close

The closed frontier model, in its own harness, still did the best work in both rounds, and it was the only one to go beyond the brief. But look at the two cities side by side.

![Ergo and Opus after the review, at the same commit in January 2011: Ergo's plain towers under a day sky, Opus's varied towers under a dusk sky with stars](/assets/img/ergo-skyline/opus-vs-ergo.jpg){: .centered}

For a well-specified task, with a checker and one round of review, Ergo and Kimi delivered a program that does everything asked, and Ergo did it for less than a quarter of Opus's bill. Ergo certainly does not make the frontier models obsolete, but it is a credible, inspectable, much cheaper option for most everyday work, the kind that does not need the best.

### 3. Price per token is not the bill

Obvious, perhaps, but it is the number a buyer actually cares about. On the price list the cheapest models here are Mistral Large 3 and DeepSeek V3.2, then Ergo and GLM-5 at the same price, then Kimi at four times as much. The bill tells a different story.

![Three panels for the same six models. List price per million input tokens: Mistral and DeepSeek cheapest, Ergo and GLM-5 at $1, Kimi and Opus at $4. Actually paid per million tokens processed: Ergo $0.08, all the others between $0.52 and $1.15. The bill for both rounds: Ergo $1.81, Kimi $2.84, GLM-5 $8.89, Opus $8.01, while Mistral ($1.29) and DeepSeek ($2.26) paid for nothing that works](/assets/img/ergo-skyline/chart-token-price-vs-bill.png){: .centered}

Ergo paid 8 cents for every million tokens it processed, a tenth of what GLM-5 paid at the same list price, and GLM-5 ended at $8.89. Kimi, the most expensive model on the list, delivered a working program for a third of that. Mistral and DeepSeek kept their bills low and bought nothing with them: no program that works.

### 4. The cache makes the difference

An agent re-sends its whole conversation at every turn. In its first run Ergo moved 10.5 million input tokens, almost all of them read from the prompt cache at $0.03 per million, for $0.32 instead of $10.50 at full price. With the cache there is almost no input at full price: each new token is paid once, when it is written to the cache, then re-read at every turn for a fraction of the price. GLM-5 had no cache in this setup, and $5.07 of the $5.16 that stopped its first run went on re-reading its context. That is a property of the platform and of the integration, not of the models' intelligence, but it is the number that ends up on your bill.

![Cost of both rounds split by what it paid for: Ergo, Kimi and Opus pay mostly for output and cache, GLM-5, Mistral and DeepSeek almost entirely for input at full price; GLM-5 reaches $8.89](/assets/img/ergo-skyline/chart-cost-breakdown.png){: .centered}

The cache decides what a success costs, not whether it happens: Mistral and DeepSeek failed their first round having spent less than a dollar each. They did not run out of money; they declared victory too early.

### 5. Tidy code is not good code

I also ran the final programs through two static analysis tools, ruff and radon. At first glance the weaker programs look like the better ones: GLM-5, Mistral and DeepSeek put a docstring on eight or nine functions out of ten and get the highest maintainability scores, but mostly because their programs are short and do little. Ergo, Kimi and Opus document far less.

The real difference is in the mistakes a linter finds on its own, such as variables never used or names never defined. Ergo, Kimi and Opus have at most one every 250 lines; the other three have one every 30 to 40. DeepSeek's final program, for example, does not start because it uses a name it never imported: a linter would have caught it in a second.

![Two panels for the programs after the review. Functions with a docstring: Ergo 18%, Kimi 4%, GLM-5 90%, Mistral 80% and DeepSeek 88% with programs that do not work, Opus 21%. Likely defects per 100 lines: Ergo 0.3, Kimi 0.1, GLM-5 2.8, Mistral 3.6, DeepSeek 2.4, Opus 0.4](/assets/img/ergo-skyline/chart-code-quality.png){: .centered}

Reading the code by hand gives the same result. Kimi's is the cleanest of all, Opus included: it reads the whole history with a single `git log`. Mistral, on the other hand, had to write a program for any repository, but it treats Go's first commit as a special case, recognised by its hash. And that hash does not exist.

## Try it on your own repositories

If, like me, you ended up more interested in the city than in the benchmark: I am turning this idea into a small open-source tool, **repolapse**, that replays any Git repository this way, in your terminal. [github.com/ctaverna/repolapse](https://github.com/ctaverna/repolapse) If you found this article useful or enjoyed it, a star on GitHub is the best thanks.

All the material behind the tests in this article is in [repolapse-lab](https://github.com/ctaverna/repolapse-lab/tree/2026-12-ergo-open-weight/benchmarks/2026-12-ergo-open-weight): the brief, the review messages, the harness, the checker, the code analysis, and what every model left behind, with the tokens and the cost of each run. Run it again, or on other models: that is what it is for.

---

#### Sources

- Amazon, [Introducing Amazon Ergo](https://www.aboutamazon.com/amazon-ergo), 1 December 2026.
- CNBC, [AWS releases open-weight Ergo AI model](https://www.cnbc.com/2026/12/01/aws-ergo-open-weight-ai-model.html).
- Z.AI, [GLM-5 technical report](https://arxiv.org/abs/2602.15763) (parameters).
- Mistral AI, [Introducing Mistral 3](https://mistral.ai/news/mistral-3) (parameters).
- DeepSeek, [DeepSeek-V3.2 model card](https://huggingface.co/deepseek-ai/DeepSeek-V3.2) (parameters).
- AWS Price List API, Amazon Bedrock, 3 December 2026 (prices: us-east-1 on-demand, Global cross-region profiles for Ergo and Kimi).
- Amazon Bedrock, [Kimi K3.1 Pro - Highspeed model card](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-moonshot-ai-kimi-k3-1-highspeed.html) (model ID and prices).
- Amazon Bedrock, [GLM 5.3 model card](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-zai-glm-5-3.html) (availability and restricted access).
- Moonshot AI, [Kimi K3.1 Pro model card](https://huggingface.co/moonshotai/Kimi-K3.1-Pro) (parameters).
- AWS, [Introducing Kimi K3.1 Pro on Amazon Bedrock](https://aws.amazon.com/blogs/machine-learning/introducing-kimi-k3-1-pro-on-amazon-bedrock/) (Highspeed speed against the standard Pro).
- [pi](https://pi.dev), the coding agent used as the harness (version 1.5.0).
- [VHS](https://github.com/charmbracelet/vhs), used for the recordings.
