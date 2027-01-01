---
title: swim-analytics
summary: A dashboard that turns smartwatch swim data into clear performance indicators for triathlon training.
proof: 50 automated tests, public code
status: complete
order: 3
tools: [Python, pandas, Streamlit, Plotly, pytest, GitHub Actions, Claude Code]
result: 50 automated tests check the indicators, the data reader and the demo data on every change to the main branch.
image: ./images/swim-analytics.png
imageAlt: Dashboard showing average pace, distance per stroke and end-of-session pace drop, each with its trend over the sessions.
imageCaption: Part of the key metrics tab, shown with synthetic demo data.
demo: https://swim-analytics.streamlit.app
repo: https://github.com/MalekAzaiz/swim-analytics
---

## The problem

A watch records every pool length, but its app says little about what matters for a 1500&nbsp;m triathlon swim: is my pace improving, does it come from better technique, and do I fade at the end? The raw data also contains lengths the watch got wrong.

## What I built

- **A data reader** for Samsung Health exports that filters out wrongly detected lengths and converts everything to one checked format, so another watch brand can be added without touching the calculations.
- **Performance indicators:** pace, distance per stroke, pace drop at the end of a session, personal records and training load. Speed changes are split into stroke length and stroke rate.
- **A dashboard** with three views: key metrics, progress over time, and one session in detail.
- **A demo mode** with synthetic data, so anyone can try it without a watch.

Heart rate is marked as indicative only, because wrist sensors are unreliable in water. The online demo sleeps when nobody uses it: if so, click the button to wake it up and allow about a minute. Built with Claude Code as a pair programmer.
