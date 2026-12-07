---
title: The Astro rebuild
period: December 2026
order: 9
sites: [hub]
---
By December the site index no longer matched what was running. Some simulations had never deployed and some older deploy workflows still referred to an obsolete branch. I inventoried the repositories and rebuilt the hub on Astro.

The project index, shared header and Log now read from one manifest. The chart above is generated from Git history; these notes give the context the commit counts can’t.
