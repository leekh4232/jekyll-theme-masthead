---
title: Math and Diagrams
description: Formulas with MathJax and diagrams with Mermaid, switched on per post.
date: 2026-11-16 09:00:00 +0000
categories: [Showcase]
tags: [math, mermaid]
math: true
mermaid: true
---

This post has no cover image on purpose, so you can see the plain header. Formulas and diagrams load only on posts that ask for them.

```yaml
math: true
mermaid: true
```

## Formulas

The mean of $n$ values is $\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i$, and the variance measures the distance from it.

$$
s^2 = \frac{1}{n-1}\sum_{i=1}^{n}\left(x_i - \bar{x}\right)^2
$$

## A flowchart

```mermaid
flowchart LR
  A[Draft] --> B{Reviewed?}
  B -- yes --> C[Publish]
  B -- no --> D[Edit]
  D --> B
```

## A sequence

```mermaid
sequenceDiagram
  participant W as Writer
  participant G as GitHub Actions
  participant P as Pages
  W->>G: git push
  G->>G: Build and test
  G->>P: Deploy
```
