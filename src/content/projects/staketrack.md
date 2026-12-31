---
title: StakeTrack
summary: A dashboard that shows what shares in rental properties really earn, next to the yield that was advertised.
proof: 1,174 transactions matched to source
status: complete
order: 5
tools: [Python, pandas, Streamlit, Plotly, PostgreSQL (Supabase), GitHub Actions, Claude Code]
result: On 31 December 2026, all 1,174 transactions from the investment platform were in the database, and the 43 purchases added up exactly to the payments made.
image: ./images/staketrack.png
imageAlt: Dashboard overview with the amount invested, dividends, yearly yield and wallet balance, a bar chart of monthly dividends, two properties that stopped paying, and the ten best yields.
imageCaption: Overview page, shown with made-up demo data.
demo: https://staketrack-demo.streamlit.app
repo: https://github.com/MalekAzaiz/getstake-demo
---

## The problem

Platforms that sell shares in rental properties advertise a yearly yield for each one. With many small payments across many properties, it is hard to see what you really earn, or to notice when a property stops paying. I wanted one page that answers both.

## What I built

- **A real yield:** the dividends of the last 12 months, divided by the average amount invested during that time, so a recent purchase is not penalised for months it was not held.
- **Late payment alerts** that flag any property without a payment for more than 45 days.
- **A weekly sync** on GitHub Actions that saves new transactions to a PostgreSQL database. It handles one payment covering several properties, and one purchase paid in two parts.
- **A public demo** with made-up data that follows today's date, so anyone can try it.

The private sync once failed for six months before I noticed, so my own dashboard now warns me after more than eight days without new data. The demo's code is public; the sync and my real data stay private. The online demo sleeps when nobody uses it: if so, click the button to wake it up. Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors. Built with Claude Code as a pair programmer.
