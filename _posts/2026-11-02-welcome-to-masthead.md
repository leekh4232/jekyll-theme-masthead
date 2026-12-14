---
title: Welcome to Masthead
description: A short tour of the front page, the sidebar and the tabs that keep your place.
date: 2026-11-02 09:00:00 +0000
categories: [Guide, Start here]
tags: [masthead, getting started]
pin: true
image:
  path: /assets/img/covers/skyline.jpg
  alt: Colored bars standing like a skyline at night
---

The front page works like the cover of a magazine. The newest post, or the one you pin, takes the lead, and the rest follow as cards.

## The front page

Give a post an `image` and it fills the whole header, with the title set on top. A dark veil behind the text keeps it readable on bright pictures. A post without an image gets a plain cover made of its category name, so the page never has holes.

```yaml
---
title: Welcome to Masthead
description: One or two sentences for the cover.
categories: [Guide, Start here]
tags: [masthead]
image:
  path: /assets/img/covers/skyline.jpg
  alt: What the picture shows
---
```

## The sidebar

Categories open in the sidebar. While you read, the posts next to the current one are listed below their category, the way a file explorer lists a folder.

## Tabs

On a wide screen every post you open stays as a tab. Each tab remembers where you stopped reading.

- <kbd>←</kbd> and <kbd>→</kbd> move between tabs
- <kbd>Delete</kbd> closes the focused tab
- Closing the last tab returns to the front page

> Tabs live in the current browser tab only. Nothing is sent to a server.
{: .prompt-info }

## Next steps

1. Change the title, address and author in `_config.yml`{: .filepath }.
2. Replace `assets/img/avatar.png`{: .filepath } and the favicons.
3. Delete the sample posts and write your own.
