---
title: The Astro rebuild
period: December 2026
order: 9
sites: [hub]
---
When I checked the project links in December, I found a few simulations that had never gone live. Some older GitHub Actions workflows still pointed at a branch the projects no longer used. I went through the repos to see what was actually online, then rebuilt the hub in Astro.

I moved the site list into one file so the project index, shared header and log all use the same information. The chart above counts commits. These notes explain what I changed and why.
