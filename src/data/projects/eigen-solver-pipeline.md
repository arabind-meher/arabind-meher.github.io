---
title: LLM Reliability in Linear Algebra
summary: A study of how well a language model solves eigenvalue and eigenvector problems step by step, and whether giving it verified results helps.
result: Working alone, gpt-4o-mini got 17.9% of the eigenvalues right across 55 problems.
tags: [Python, OpenAI API, NumPy, SymPy]
status: finished
order: 5
repo: https://github.com/arabind-meher/eigen-solver-pipeline
---

The dataset has 55 problems with matrices from 3×3 to 5×5. NumPy and SymPy provide the correct answer for every step. The study compares three ways of prompting gpt-4o-mini: with only the matrix, with the verified final answers, and with every verified step.

The most useful finding is about the steps in between. Even with the correct final answers in hand, the model was no better at working out the characteristic polynomial than it was alone.
