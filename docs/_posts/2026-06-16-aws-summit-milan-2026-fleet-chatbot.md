---
# Generated from the article source: edit the source and export again, not this file.
layout: post
title: Our chatbot had all the right answers and still missed the point
subtitle: How a token-hungry PoC became a multi-agent assistant for fleet management on Amazon Bedrock
tags: [aws, bedrock, ai, agents, architecture]
cover-img: /assets/img/aws-summit-milan-2026-fleet-chatbot/cover.jpg
thumbnail-img: /assets/img/aws-summit-milan-2026-fleet-chatbot/thumbnail.jpg
permalink: /aws-summit-milan-2026-fleet-chatbot/
render_with_liquid: false
---

{::options toc_levels="2..3" /}

* TOC
{: .toc .toc-title toc}

*A write-up of a session at the AWS Summit Milano 2026, with Luisa Bertoli, AI Strategist at the AWS
Generative AI Innovation Center: "How Tierra reinvented fleet management with Agentic AI on AWS".*

## The problem: complexity was the real enemy of usability

Tierra builds telematics for fleets of machines and vehicles, end to end: devices on the machines,
connectivity, cloud processing and the platform where customers look at their data. At the time of
the talk that meant about 210,000 connected units, 430,000 tracked assets, more than 200 million
data packages a day, in more than 170 countries, across construction, agriculture, automotive,
surveying and IoT.

![Tierra in numbers](/assets/img/aws-summit-milan-2026-fleet-chatbot/01-tierra-in-numbers.jpg){: .centered}

All of that complexity ends up modelled inside one strategic product: the fleet management
platform. Its job is to shield the end user from the complexity, but the domain keeps growing (new
machines, new assets, new industries) and every new thing becomes a new section, a new filter, a
new tab.

## The idea: from UI-based to intent-based

The idea was not to build a new AI-native product, but to modernize the existing core platform with
generative AI, moving from a **UI-based** approach (the user must know paths, tabs and filters) to
an **intent-based** one (the user says what they want, the system does the rest).

![Before and after: UI-based vs intent-based](/assets/img/aws-summit-milan-2026-fleet-chatbot/03-idea-ui-vs-intent.jpg){: .centered}

On paper the benefits were obvious: lower cognitive load, the user is fully shielded from the
inevitable complexity of an extremely powerful and feature-rich platform, tasks take seconds instead of minutes, and the assistant can be sold as a
premium feature. The hard part was the implementation, with three constraints:

- **effectiveness**: accurate answers and behaviour you can monitor;
- **efficiency**: costs that stay sustainable at scale;
- **integration**: new technology inside an established architecture, which is harder than
  building something new.

## The first PoC: the idea was right, the economics were not

We started from two questions: how can we reduce the complexity users perceive without losing any
of the platform's power, and how can we let a language model call the APIs in place of the
front-end?

The obvious answer was a chatbot inside the platform, built with a standard ReAct loop: the model
reasons and plans an action, acts by calling our back-end APIs, observes the data that comes back,
and repeats until it's satisfied with the answer. The data went straight into the prompt, session
memory was a simple in-memory store, and the answers were text plus a bit of generative UI.

![The PoC architecture: a ReAct loop calling the back-end APIs](/assets/img/aws-summit-milan-2026-fleet-chatbot/04-poc-architecture.jpg){: .centered}

The PoC told us two things right away.

**The core idea was there.** Asking a question and getting a concrete answer from your own fleet
data clearly gave our users something valuable.

**Something was missing between the chat and the platform.** The chatbot lived in a corner of the
screen, and after every good answer you were left with a feeling of *"ok, nice, and now what?"*. What's
the next step?

And then there were the numbers: token explosion and bloated context, lost context in multi-turn
dialogues, around 10 seconds of latency, economics that didn't hold up, and a design that would
not scale.

## "Where is my vehicle?"

The fix for the "now what?" feeling came from one typical question, asked in the very first tests:
*"Where is the vehicle with plate XY?"*

- **Version 1** answered with latitude and longitude. Correct, and useless: nobody can work with
  that.
- **Version 2** added reverse geocoding: *"Your vehicle is in Piazza Duomo, Milan."* Much better,
  until the answer becomes *"Your vehicle is at km 42 of a state road."*
- **Version 3** added a small map inside the chat.

At that point we noticed what we were doing: one feature at a time, we were rebuilding inside the
chatbot what the platform already did, and did well, with solid tools that our users had already
put to the test.

That's when the idea came: **the agent doesn't always need to ingest the data. It can just drive to
the screen that already shows it.**

![A strategic intuition: the agent drives the UI](/assets/img/aws-summit-milan-2026-fleet-chatbot/06-strategic-intuition.jpg){: .centered}

Ask *"How much fuel did my fleet use last week?"* and the assistant doesn't compute the answer in
the chat. It gives you a link, or triggers an event, that opens the fuel consumption report already
filtered for your fleet and that week. From there you keep using the platform: click the one
vehicle that looks wrong, open its details, and so on. The question becomes a shortcut into the
product, not a replacement for it.

It's a simple shift, but it changed everything:

- **token efficiency**: no more giant JSON payloads in the prompt, so costs came under control;
- **cleaner reasoning**: with less noise in the context, the models reasoned noticeably better, a
  side effect we didn't expect;
- **feature reuse**: the platform already knows how to filter, chart and render data with a
  deterministic UI, so we didn't have to rebuild any of that in the chat.

In other words, the LLM stops being a data processor. Its job becomes understanding what the user
wants and clicking the right buttons for them.

## The architecture: boring choices, one key enabler

For the second iteration we reused what the company already knew: the back-end of the assistant is
Java, Spring Boot and **Spring AI**, so the team could tackle a new domain with familiar languages,
frameworks and monitoring tools. Models run on **Amazon Bedrock** (Amazon Nova) with **Bedrock
Guardrails**, everything runs on **Amazon EKS**, and **MLflow** handles observability.

![The new architecture](/assets/img/aws-summit-milan-2026-fleet-chatbot/08-new-architecture.jpg){: .centered}

The part that made "drive the UI" possible is the blue box. The platform's front-end was already
built as **event-driven micro-frontends**: the chatbot front-end and the platform front-end talk
through an event bus. So the assistant can send an event that changes the state of the main
application. You ask a question in the chat, and as a side effect the platform navigates to the
right view with the right filters.

## From ReAct to multiple specialised agents

The other big change was the agentic pipeline. ReAct is great when the model has to improvise. Our
use cases needed the opposite: rigour, structure and clean reasoning. So we split the flow into
three agents with clear roles.

![The multi-agent interaction flow](/assets/img/aws-summit-milan-2026-fleet-chatbot/09-multi-agent-flow.jpg){: .centered}

1. **Intent detector.** Users don't always express themselves precisely, and they forget things.
   This agent rewrites the request in correct domain language, extracts the entities (vehicle IDs,
   VINs), asks for anything missing, and outputs clean JSON that the rest of the pipeline can
   understand 100%.
2. **Planner.** The most complex stage, and the only one with full knowledge of the system. From the
   intent it builds an action plan: which APIs to call, which tools to use, which UI events to send.
3. **Executor.** The least smart of the three, on purpose. It knows all the tools and APIs, but its
   only job is to run the plan in sequence or in parallel, adjust when needed, emit the UI events,
   and produce the answer.

This structure worked much better from day one. But it was not ready for production yet.

## Five dimensions to get to production

We knew where the gaps were: costs, latency, memory (better, but not good enough), and, like any
serious production system, security and observability. This is where the collaboration with the
AWS Generative AI Innovation Center started.

![The five dimensions of a production-ready strategy](/assets/img/aws-summit-milan-2026-fleet-chatbot/10-five-dimensions.jpg){: .centered}

### Observability first

The first and most important decision was to start from observability. In our industry we
(guiltily) tend to leave it for last: first make it work, then worry about security and monitoring.
With LLM systems that's a mistake. They are not deterministic, their output is hard to evaluate,
and without good observability you can't even tune them.

After evaluating a few MLOps tools we picked **MLflow**, which became our central hub: every
conversation is traced and stored with the metrics we thought might be useful, including token
consumption per turn, and MLflow also holds our synthetic datasets.

On top of that we adopted **LLM-as-a-judge**, because, frankly, humans are terrible at deciding
whether one model works better than another. A second model, ideally a different one from the
model that answered, compares the question, the answer and the expected answer from the synthetic
dataset, and scores metrics such as relevance and correctness. Every change to the system becomes
measurable: better or worse, not "feels better".

![LLM-as-a-judge: relevant, but not correct](/assets/img/aws-summit-milan-2026-fleet-chatbot/11-llm-as-a-judge.jpg){: .centered}

The example on the slide is a good one: the answer is relevant to the question, but the judge marks
it as not correct, because the coordinates don't match the expected ones.

### Cost: the surprise was in step one

We used observability to decide where to optimize. For every stage of the pipeline we defined a
complexity score (how big the system prompt is, how many tools it knows, and so on) and compared it
with that stage's token consumption.

![Cost decomposition: complexity vs token consumption per agent](/assets/img/aws-summit-milan-2026-fleet-chatbot/12-cost-decomposition.jpg){: .centered}

The result surprised us: the most expensive step was not the planner but the **intent detector**,
the first and supposedly simplest one, because of heavier processing, repeated calls and the fact
that it runs on every single interaction.

Then three moves:

- **Strategic model selection.** Bedrock let us switch the model "with a click": moving intent
  detection from Amazon Nova Pro to **Amazon Nova 2 Lite** gave a huge saving with comparable
  effectiveness, and it was a drop-in replacement, with no rewrite.
- **Working backwards from the budget.** The budget was fixed and non-negotiable. The goal was not
  "as cheap as possible" but "satisfying functionality inside that budget".
- **Prompt caching.** Bedrock prompt caching (5-minute TTL) for everything static: OpenAPI specs,
  tool definitions, system prompts. Another small switch with a big effect on input tokens.

### Latency: beating the user's perception

We set aggressive targets: **under 3 seconds** for simple queries and **under 5 seconds** for
complex, multi-step ones. The reason is psychological. People badly underestimate how long they
take when they do something themselves: if a task takes them half a minute by hand and an automated
system takes 10 seconds, they're convinced they would have been faster. The system has to *be* fast
and also *feel* fast. Nova 2 Lite helped here too: same results, lower cost, much better response
time.

### Memory: "which vehicle are you talking about?"

In the early versions, a long conversation about one vehicle could suddenly end with *"I don't know
which vehicle you mean"*, a minute after talking about it. Three fixes:

- **multi-turn reliability**: tracking entities across the conversation (remembering which vehicle
  "it" refers to);
- **conversation memory management**: a sliding window plus summarization, to keep the context
  small and relevant;
- **decoupling conversation and state**, an idea that came from the Innovation Center: the
  conversation must stay in the context, but the key parameters needed to call the back-end
  (vehicle IDs, JWT tokens, recurring parameters) shouldn't be buried in it. They live in an
  external shared state, which keeps the whole flow much more focused.

### Security: guardrails and a small attack surface

Bedrock Guardrails gave us two building blocks with very little effort: **input filtering**, which
stops most prompt injection and jailbreak attempts before they enter the pipeline, and **output
filtering**, which prevents personal data from leaking through the chat (regex, word filters and
AI-based checks). On top of that, Spring AI binds tools statically, so the model simply cannot call
tools it isn't supposed to use.

## Results

![Results](/assets/img/aws-summit-milan-2026-fleet-chatbot/17-results.jpg){: .centered}

- **−36% average cost per query.** With margins this thin, it's a big deal.
- **About +60% queries per user within the same budget.** It's the same number seen from the user's
  side: the savings hit the heaviest requests (the intent detection ones), so each user can ask
  about 60% more questions a day for the same money.
- **Under 5 seconds**: the latency target was met.
- And two results that are really booleans: before, as a pilot, the system had **no guardrails** and
  **no evaluation framework**. Now it has both, and the evaluation framework will keep telling us,
  after every future change, whether we improved things or broke them.

## The road ahead

The collaboration also left us with a long to-do list:

- **Human in the loop**: collect feedback (thumbs up/down, comments) directly in the chat. Finding
  out from the data alone when the system works well turned out to be hard.
- **A RAG-based cache of intent–plan pairs**: store successful plans in a vector database, so that
  the same request phrased differently reuses a plan that already worked, maybe one users already
  liked, instead of planning from scratch.
- **Long-term memory with Amazon Bedrock AgentCore Memory**, the first candidate. We were still
  evaluating cost and approach.
- **A unified API facade** over the legacy fleet management APIs, to make them "agent-ready" with
  clear semantics for tool calling.

## Lessons learned

**GenAI is not just for new AI-native products.** Using
generative AI to modernize an existing strategic product is harder than starting from scratch
(established architecture, compatibility constraints, active users whose experience you can't
disrupt), but it's doable, it's worth it, and it can open new revenue streams. Look at your
existing products first.

**Make your APIs agent-ready.** If you're designing new APIs today, design them with agents as
consumers.

**Don't put the platform inside the chatbot.** If the product already has a good UI, the cheapest,
fastest and most reliable answer is often a shortcut to the right screen. The model understands the
intent; the platform shows the data.

**Measure from day one, and work backwards from constraints.** A fixed budget, latency targets and
an evaluation framework turned "it feels better" into decisions. And a platform like Bedrock that
lets you swap models in minutes means you can adopt the next good model as soon as it's out:
that's how intent detection moved to Nova 2 Lite.

## Pictures from the talk

![The Milan skyline with the AWS Summit Milano title](/assets/img/aws-summit-milan-2026-fleet-chatbot/summit-milano-skyline.jpg){: .centered}

![The screen outside the theatre announcing the session, 12:50 to 13:30](/assets/img/aws-summit-milan-2026-fleet-chatbot/session-sign.jpg){: .centered}

![Claudio Taverna on stage at the AWS Summit Milano 2026, presenting the new architecture](/assets/img/aws-summit-milan-2026-fleet-chatbot/on-stage-claudio-taverna.jpg){: .centered}

Tierra's own post about the session:
[Tierra at AWS Summit 2026: innovating fleet management with artificial intelligence](https://www.tierratelematics.com/2026/06/02/tierra-at-aws-summit-2026-innovating-fleet-management-with-artificial-intelligence/).

*Stage photo: Tierra. Skyline: [AWS Summit Milano](https://aws.amazon.com/it/events/summits/milano/), © Amazon Web Services.*
