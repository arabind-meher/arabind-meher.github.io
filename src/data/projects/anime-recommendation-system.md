---
title: Anime Recommendation System
summary: Recommends anime by combining two methods. One looks for titles similar to those a user rated, and the other learns from the ratings of all users.
result: The combined model beat both methods on their own in precision, recall, F1-score and catalog coverage.
tags: [Python, PySpark, ALS, pandas]
status: finished
order: 4
repo: https://github.com/arabind-meher/anime-recommendation-system
---

This was a two-person project. We cleaned a Kaggle dataset of 15,221 titles and 11 million ratings down to 10,057 titles and 8.9 million ratings.

The first method compares titles by features such as genre and episode count, using cosine similarity. The second uses ALS, a collaborative filtering method in PySpark's MLlib. A weighted sum combines the two scores, which helps with new users and with titles that have few ratings.
