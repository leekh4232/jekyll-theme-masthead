---
title: Folders in the Sidebar
description: This post sits three folders deep, and only its file path says so.
date: 2026-11-30 09:00:00 +0000
tags: [sidebar, getting started]
---

This file is saved as `_posts/Guide/Writing/Layout/2026-11-30-folders-in-the-sidebar.md` and has no `categories` line. The sidebar shows it under **Guide**, **Writing**, **Layout**.

## Two ways to build the tree

- Save the post in a folder below `_posts`, like this one.
- Or write the folders in the front matter: `categories: [Guide, Writing, Layout]`.

Both can be used on one site, and there is no limit to the depth.

## Order

Folders are sorted by name. Put numbers of the same length in front of the names, such as `01` and `02`, to set the order. Posts follow their file path, or `nav_order` when it is set.

## Keyboard

| Key | Result |
| :-- | :-- |
| Up, Down | Move between the visible items |
| Right | Open the folder |
| Left | Close the folder, or go to the parent folder |
