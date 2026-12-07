---
title: An agent harness for Bolsard
period: February 2026
order: 4
sites: [bolsard]
---
[Bolsard Codex](https://bolsard.sandford.systems) is a story told through the objects left behind after a catastrophe. The player reads fragments and learns a protocol before making a decision.

I used it to test a development harness. A main agent coordinated a feature planner, a test developer, documentation and release review. The planner wrote test-first steps, the test developer prepared Playwright and pytest cases, and the frontend and backend shared schema-first contracts.

The first version, including its end-to-end tests, came together in a day. The structure made a fairly large request possible without leaving one agent to decide what “done” meant.
