# Live-Calculating Matrix UI

A lightweight spreadsheet-style web application built with React, TypeScript, and Vite. The application supports real-time formula evaluation, dependency tracking, and circular dependency detection while maintaining a responsive user experience.

## Live Demo

https://gitrabbit7.github.io/spotgamma-frontend-takehome/

## Features

### Editable 10x10 Matrix
- Built using CSS Grid
- Columns labeled A–J
- Rows labeled 1–10
- Spreadsheet-like editing experience

### Formula Support
Cells accept either raw text or formulas.

Supported examples:

```text
=A1+B1
=A1*B1
=(A1+B1)/2
=SUM(A1:A5)
=SUM(B1:D3)
```

### Real-Time Updates
When a referenced cell changes, all dependent cells are automatically recalculated and updated immediately.

### Circular Dependency Detection
The application prevents invalid dependency chains.

Example:

```text
A1 = =B1
B1 = =A1
```

When a circular dependency is detected:
- The update is blocked
- A user-friendly error message is displayed
- The application remains stable

### Formula Engine
Supported operations:
- Addition (+)
- Subtraction (-)
- Multiplication (*)
- Division (/)
- Parentheses
- Cell references
- SUM ranges

## Tech Stack

- React
- TypeScript
- Vite
- CSS Grid
- GitHub Pages

## Project Structure

```text
src/
├── features/
│     ├── components/
│     │   ├── CellInput.tsx
│     │   └── MatrixGrid.tsx
│     ├── constants.ts
│     ├── formulas.ts
│     └── types.ts
├── App.tsx
└── App.css
```

## Local Development

```bash
npm install
npm run dev
```

## Deployment

```bash
npm run deploy
```