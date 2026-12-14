---
title: Code, Tables and Prompts
description: The building blocks of a technical post on one page.
date: 2026-11-09 09:00:00 +0000
categories: [Guide, Writing]
tags: [code, table]
image:
  path: /assets/img/covers/code.jpg
  alt: Rows of colored blocks that look like highlighted source code
---

This page shows the blocks you will use most. Open its source next to it and copy what you need.

## Code

Code stays dark in both color modes. The language name and the copy button sit in the corner.

```python
from dataclasses import dataclass


@dataclass
class Reading:
    station: str
    celsius: float

    def fahrenheit(self) -> float:
        """Convert the reading."""
        return self.celsius * 9 / 5 + 32


readings = [Reading("harbor", 18.5), Reading("summit", -3.0)]
for r in readings:
    print(f"{r.station:<8}{r.fahrenheit():>6.1f}")
```

Add a file name when it helps the reader.

```js
export const range = (n) => Array.from({ length: n }, (_, i) => i);
```
{: file="src/range.js" }

## Tables

| Station | Height (m) | Morning | Evening |
| :------ | ---------: | ------: | ------: |
| Harbor  |          4 |    18.5 |    16.2 |
| Orchard |        210 |    15.1 |    12.8 |
| Summit  |      1,480 |    -3.0 |    -6.4 |

## Prompts

> A tip saves the reader some time.
{: .prompt-tip }

> A warning belongs right before the step it is about.
{: .prompt-warning }

> A plain quote looks like this.

## Lists

- [x] Write the draft
- [x] Run every command once
- [ ] Publish
