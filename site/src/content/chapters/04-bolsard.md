---
title: The harness
period: February 2026
order: 4
sites: [bolsard]
---
[Bolsard Codex](https://bolsard.sandford.systems) is a story about a world after a catastrophe, told through the objects it left behind. You read fragments, learn a protocol, capture glyphs, and only then get to choose.

The interesting part is how it was made. Bolsard came with a harness: a main developer agent that orchestrates the work and hands each step to a sub-agent with one job. A feature planner turns a request into test-first steps. A test developer writes the Playwright and pytest cases before any code. Documentation keeps the docs honest. QA and release is the last gate. Around them sit hard rules: strict TDD, schema-first contracts on both sides of the API, stable test selectors, and determinism everywhere.

With that in place the full first version, frontend, backend and end-to-end tests, came together on a single February day. It was an early look at a way of working that later became ordinary: ask for one large thing, and let a well-briefed team of agents carry it through.
