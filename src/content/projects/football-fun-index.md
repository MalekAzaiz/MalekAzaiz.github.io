---
title: Football Fun Index
summary: A score for how entertaining a football match was, and a model that tries to predict it before kickoff.
proof: 9,600+ matches scored, updated twice a day
status: live
order: 2
tools: [Python, dbt, DuckDB, scikit-learn, MLflow, FastAPI, Streamlit, Docker, Airflow, BigQuery, Terraform, Google Cloud Run, GitHub Actions, Claude Code]
result: More than 9,600 matches scored so far. Predicting the score before kickoff is much harder. On the test season, the selected model’s average error was 24.33 points, against 24.37 for always predicting the average, a gain too small to rule out luck.
image: ./images/football-fun-index.png
imageAlt: Dashboard page ranking ten football teams from most to least fun, with Racing Santander first at 63.5 out of 100, next to a line chart of its average over the last five matches.
imageCaption: The most fun teams of the 2026/27 season so far, in the Premier League and La Liga.
moreImages:
  - image: ./images/football-fun-index-upcoming.png
    alt: Dashboard page ranking upcoming matches by predicted fun, with Roma v Frosinone first at 62.7 out of 100, next to bars comparing the recent form of both teams and the chances from the bookmaker odds.
    caption: Upcoming matches ranked before kickoff, with what the model knows about the first one.
  - image: ./images/football-fun-index-match.png
    alt: Dashboard page for Tottenham Hotspur 3-4 Chelsea. Fun score 99.5 out of 100, with a bar for each of the four categories and a sentence explaining the score.
    caption: One past match, with its score explained.
demo: https://dashboard-xslfwifhxa-ew.a.run.app
api: https://api-xslfwifhxa-ew.a.run.app/docs
repo: https://github.com/MalekAzaiz/football-fun-index
---

## The problem

No football dataset has a "fun" column. To rank matches by entertainment, or predict it, you first have to define it and measure it from match statistics.

## What I built

- **A fun score from 0 to 100** that averages four categories: goals, a close result, comebacks after half-time, and chances for both teams.
- **A tested data pipeline** with dbt and DuckDB, covering five leagues since 2021/22. Tests check that predictions only use what was known before kickoff. On Google Cloud, a scheduled job refreshes the data twice a day, and new data goes online only if every test passes. Each code change that passes the tests goes online by itself.
- **An honest evaluation:** models are compared on past seasons in time order, then tested once on a season kept aside.
- **An API and a dashboard** that explain past scores, rank teams from calm to fun, and rank upcoming matches. They use a simpler linear model, which did better than the selected one in four of five seasons. Both are public, and everything also runs on a computer with one Docker command.

The ranking of upcoming matches is only a light hint, because form and odds say little about how fun a match will be. The cloud resources are described with Terraform. The same dbt models also build on BigQuery, and Airflow can run the schedule on a computer. The online app sleeps when nobody uses it, so the first page can take about 15 seconds. Match data comes from [football-data.co.uk](https://www.football-data.co.uk/). Built with Claude Code as a pair programmer.
