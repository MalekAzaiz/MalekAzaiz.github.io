---
title: kora-elo
summary: Strength ratings for football clubs in Europe’s five big leagues, updated every day and served by a public API and web page.
proof: 46,000+ matches rated since 2000
status: live
order: 1
tools: [Python, FastAPI, SQLite, Docker, Google Cloud Run, Cloud Build, React, TypeScript, Claude Code]
result: End-of-season ratings rank teams almost like the final league table, with a rank correlation of 0.945 averaged over 25 seasons and five leagues (1 would be a perfect match).
image: ./images/kora-elo.png
imageAlt: Line chart of the ratings of five Premier League clubs, from the 2000-01 season to 2026-27.
imageCaption: Ratings of five Premier League clubs since 2000-01, on the live site.
demo: https://kora-elo.web.app
api: https://kora-elo-api-495689321181.europe-west1.run.app/docs
---

## The problem

A league table says who has the most points, not how strong a team is today or how it compares with its own past. I wanted one number per club that follows its strength match after match, computed from open data and kept up to date without any manual step.

## What I built

- **A rating engine** based on Elo, the system used in chess. It accounts for home advantage, the goal margin, promoted teams and the summer break, and covers more than 46,000 matches since 2000-01.
- **A daily pipeline** that downloads only the files that changed, checks them, and rebuilds the whole database. Bad data stops the build, and the API keeps serving the last good version.
- **A public API and web page** to browse league tables on any date and compare the history of clubs.
- **Automated delivery:** every push to the main branch is tested, then deployed to Google Cloud.

Each league is rated on its own scale, so ratings from two different leagues cannot be compared yet. The code is not public yet. Match data comes from [football-data.co.uk](https://www.football-data.co.uk/). Built with Claude Code as a pair programmer.
