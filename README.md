# Data Structures Visualizer

An interactive web application that visually demonstrates how core data structures operate in real-time. Built with **Vanilla JavaScript**, **HTML**, and **CSS** — no frameworks, no dependencies.

---

## Live Demo

Run locally:

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

---

## Supported Data Structures

| Structure | Operations | Layout |
| :--- | :--- | :--- |
| **Array** | Insert End, Insert Start, Remove End, Remove Start | Horizontal |
| **Stack** | Push (Top), Pop (Top) | Vertical (LIFO) |
| **Queue** | Enqueue (Rear), Dequeue (Front) | Horizontal (FIFO) |
| **Hash Table** | Put (Key, Value), Remove by Key | Bucket + Chain |
| **Binary Search Tree** | Insert Node, Reset | Recursive Hierarchy |

---

## Features

- **Premium Dark Mode UI** with glassmorphism panels and neon accent colors.
- **Micro-Animations** — elements pop in and scale out smoothly on insertion and removal.
- **Real-Time Complexity Badges** — the UI dynamically shows the Big-O cost of each operation (e.g., $O(1)$ for stack push, $O(n)$ for array shift).
- **Hash Table Chaining** — visually demonstrates collision resolution by chaining entries in the same bucket.
- **BST Recursive Rendering** — the tree is rendered using pure CSS Flexbox with empty node placeholders (`∅`).

---

## Tech Stack

- **Vite** — Lightning-fast dev server and build tool.
- **Vanilla JavaScript** — No React, no Vue, no frameworks.
- **CSS3** — Custom properties, Flexbox, `backdrop-filter` for glass effects, and `@keyframes` for animations.
- **Google Fonts** — Outfit (UI) + JetBrains Mono (code/data).

---

## Project Structure

```text
data-structures-visualizer/
├── index.html          # Main HTML layout
├── src/
│   ├── main.js         # Core visualization engine
│   └── style.css       # Premium dark theme + animations
├── public/
├── package.json
└── README.md
```
