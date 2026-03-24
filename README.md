# LuxeBook — Premium Laptop Dashboard

A sleek, Apple-inspired dark dashboard for managing premium laptop sales. Built with pure HTML, CSS, and JavaScript — no frameworks, no build steps.

![LuxeBook Dashboard](https://img.shields.io/badge/LuxeBook-Premium_Dashboard-blue?style=for-the-badge)

## Features

- **Dashboard Overview** — KPI cards, revenue charts, category breakdowns, recent orders, and top products
- **Products Catalog** — Premium product cards with filtering, search, stock levels, and ratings
- **Orders Management** — Full order table with status tracking, pagination, and search
- **Analytics** — Daily sales charts, product line trends, traffic sources, and regional revenue
- **Customers** — Customer cards with tier badges (Platinum/Gold/Silver), spending history, and order counts
- **Settings** — Account, notifications, appearance, and billing management with toggle switches

## Design

- Glassmorphism UI with subtle gradients and backdrop blur
- Apple-inspired dark theme with premium typography (Inter font)
- Smooth CSS animations and hover transitions
- Responsive layout with collapsible sidebar
- Chart.js for interactive data visualization

## Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, grid, flexbox, glassmorphism, animations
- **JavaScript** — Vanilla ES6+, dynamic DOM rendering
- **Chart.js** — Line, area, and bar charts (loaded via CDN)
- **Google Fonts** — Inter typeface

## Getting Started

Just open `index.html` in your browser. No build tools or server required.

```bash
# Option 1: Open directly
open index.html

# Option 2: Use a simple server
python3 -m http.server 8000
# Then visit http://localhost:8000
```

## File Structure

```
├── index.html    — Full dashboard markup (all 6 pages)
├── styles.css    — Complete styling with dark theme
├── script.js     — Data, charts, navigation, rendering
└── README.md     — This file
```
