---
title: ragferee
tagline: Settles football rules arguments by quoting the rulebook.
summary: Ask a question in plain words. It finds the right passages in the official Laws of the Game, answers from them, and cites the Law, section and page. If the Laws don't cover it, it says so.
result: Finds the right section in its top five results for 24 of 27 held-out test questions.
tags: [Python, FastAPI, PostgreSQL, pgvector, Streamlit, Docker]
status: finished
order: 1
featured: true
repo: https://github.com/arabind-meher/ragferee
steps:
  - title: Your question
    detail: Can you be offside from a throw-in?
  - title: Search the Laws of the Game
    detail: Finds the passages that matter
  - title: Write the answer from them
    detail: Plain language, with the rule cited
  - title: No, you can't
    detail: "Law 11, section 3: No offence"
---

ragferee reads the official PDF of the 2026/27 Laws, splits it by section and page, and stores it in PostgreSQL with pgvector. Each question is matched by meaning and by keywords, and the two rankings are merged.

The model answers only from the passages that were found and refers to them by number. The code turns those numbers into citations and drops any that don't exist, so a Law, section or page can't be made up.

I measured the search on 63 hand-checked questions: 36 for tuning and 27 held out to confirm the choices. Counting keyword matches for a quarter as much as meaning improved the combined search on both sets.

It runs locally, with a chat page, a web API and a command line.
