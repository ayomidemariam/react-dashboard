# React Dashboard — Contribution Plan

## Overview

An analytics dashboard built with React and Vite that displays revenue, user stats, and transaction data. Work items are tracked as scoped GitHub issues and assigned during sprint cycles. Each issue includes acceptance criteria, scope, and relevant component references.

---

## Issue Types

### Bug Fixes

- **Bar chart overflow**: Fix bars exceeding the chart container height when revenue values spike above the current maximum.
- **Sidebar active state persistence**: Ensure the correct nav link stays highlighted after a full page reload.
- **Table sorting stability**: Fix rows that re-order unexpectedly when data updates.
- **Mobile sidebar collapse**: Ensure the sidebar properly collapses into a hamburger menu below 768px.

### New Features

- **Real-time data polling**: Add `useInterval` hook that refreshes stats and chart data every 30 seconds from a mock API.
- **Date range picker**: Allow users to filter the chart and table by custom date ranges.
- **Export to CSV**: Add a button that downloads the transactions table as a `.csv` file.
- **Dark / light theme**: Implement a full theme system with CSS custom properties and a toggle in the top bar.
- **Notifications dropdown**: Build a dropdown panel triggered by the bell icon with mock notification items.

### Documentation

- **Component API docs**: Document `StatCard`, `BarChart`, and `DataTable` with prop types and default values.
- **Mock data guide**: Explain how to replace the in-memory data with real API endpoints.
- **Theme customization**: Document the CSS custom property system for branding.

### Testing

- **Unit tests**: Add `vitest` tests for `StatCard`, `BarChart`, and the data-filtering utility functions.
- **Chart rendering tests**: Verify bars render at correct heights for known data inputs using `jsdom`.
- **Responsive tests**: Use Playwright to test layout at 375px, 768px, and 1280px.
- **Accessibility**: Ensure all interactive elements have visible focus indicators and proper ARIA labels.

### Performance & Optimization

- **Memoization**: Wrap `BarChart` and `StatCard` in `React.memo` to prevent unnecessary re-renders.
- **Virtualized table**: Replace the plain `<table>` with a virtualized list for pages with hundreds of rows.
- **Bundle analysis**: Run `vite-bundle-visualizer` and identify large dependencies for code splitting.

---

## Contributor Guidelines

- All PRs must pass `npm run build` without errors.
- Use functional components with hooks throughout.
- Write descriptive commit messages that reference the issue number.
- Request review once all CI checks pass.
