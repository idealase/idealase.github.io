---
title: First light
period: April to August 2025
order: 1
sites: [hub]
---
The repository opened in April 2025 and the first pages that survive are from July: plain HTML for an about page, a documents page and an essay on food, lit by a little arrow visualisation and a cool-night palette that never really left.

A password-protected `private.html` arrived soon after, with its backdoors left in on purpose. It was never security; it was a story about security, and a place to hide things for people who went looking.

Then August happened. 117 commits in one month. The static pages became a React and TypeScript single-page app, routed through a hash so GitHub Pages would follow along without server rewrites. Three pull requests untangled the hybrid of old HTML and new React. CodeQL, Snyk, secret scanning, OWASP ZAP and SonarCloud were bolted on, which is a lot of guard dogs for a personal homepage, and was mostly the point.

Most of that work was written by Copilot's coding agent from issues, one plan and one pull request at a time. The site was a playground, and the playground was the lesson: what happens if you describe a thing and let an agent build it?
