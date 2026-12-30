---
title: Football Fun Index
summary: A score for how entertaining a football match was, and a model that tries to predict it before kickoff.
status: in progress
order: 4
tools: [Python, dbt, DuckDB, scikit-learn, MLflow, FastAPI, Streamlit, Docker, Claude Code]
result: 9,651 matches scored. Predicting the score before kickoff is much harder. On the test season, the selected model’s average error was 24.33 points, against 24.37 for always predicting the average, a gain too small to rule out luck.
image: ./images/football-fun-index.svg
imageAlt: Diagram of the project. Match data is cleaned and tested with dbt, then gives a fun score and pre-match features. Both train a model, served by an API and a dashboard.
imageCaption: From match statistics to a prediction.
---

## The problem

No football dataset has a "fun" column. To rank matches by entertainment, or predict it, you first have to define it and measure it from match statistics.

## What I built

- **A fun score from 0 to 100** that averages four categories: goals, a close result, comebacks after half-time, and chances for both teams.
- **A tested data pipeline** with dbt and DuckDB, covering five leagues since 2021/22. Tests check that predictions only use what was known before kickoff.
- **An honest evaluation:** models are compared on past seasons in time order, then tested once on a season kept aside.
- **An API and a dashboard** that explain past scores and rank upcoming matches. They use a simpler linear model, which did better than the selected one in four of five seasons. Everything starts with one Docker command.

The project runs locally for now, and its code is not public yet. Match data comes from [football-data.co.uk](https://www.football-data.co.uk/). Built with Claude Code as a pair programmer.
