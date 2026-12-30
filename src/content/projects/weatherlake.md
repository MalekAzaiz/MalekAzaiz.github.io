---
title: WeatherLake
summary: A cloud data pipeline that collected weather data for 15 cities and prepared it for a Power BI dashboard.
proof: 324 of 340 pipeline runs succeeded
status: complete
order: 3
tools: [Python, pandas, Azure Data Lake Storage, Azure Data Factory, Azure Functions, GitHub Actions, Power BI]
result: 324 of 340 pipeline runs succeeded on GitHub Actions between June and August 2026 (95%).
image: ./images/weatherlake.svg
imageAlt: Diagram of the pipeline. The Open-Meteo API feeds a raw layer, then a silver layer, then a gold layer, read by a Power BI dashboard.
imageCaption: Data flow, from the weather API to the dashboard.
repo: https://github.com/MalekAzaiz/WeatherLake
---

## The problem

Weather data from an API arrives as raw files that a dashboard cannot use directly. The goal was a pipeline that runs on its own, never loses the original data, and delivers small tables ready to display.

## What I built

- **Three data layers** on Azure Data Lake Storage: the raw API responses, kept unchanged; a cleaned version; and three tables ready for the dashboard.
- **A Power BI dashboard** with current conditions, a 24-hour trend and a 7-day forecast for each city.
- **Two ways to run it** every four hours: a simple one on GitHub Actions, and an Azure version with Data Factory and Azure Functions.

I defined the dashboard’s indicators first and designed the pipeline from them. The scheduled runs have since stopped; the code is public and can be run again.
