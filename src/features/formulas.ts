import { COLS, ROWS } from "./constants";
import type { CellId, GridState } from "./types";

export function makeGrid(): GridState {
  const grid: GridState = {};

  for (const col of COLS) {
    for (const row of ROWS) {
      grid[`${col}${row}`] = "";
    }
  }

  return grid;
}

export function expandRange(range: string): CellId[] {
  const [start, end] = range.split(":");

  const startCol = start[0];
  const startRow = Number(start.slice(1));
  const endCol = end[0];
  const endRow = Number(end.slice(1));

  const startColIdx = COLS.indexOf(startCol);
  const endColIdx = COLS.indexOf(endCol);

  const cells: CellId[] = [];

  for (let c = startColIdx; c <= endColIdx; c++) {
    for (let r = startRow; r <= endRow; r++) {
      cells.push(`${COLS[c]}${r}`);
    }
  }

  return cells;
}

export function getDependencies(raw: string): CellId[] {
  if (!raw.startsWith("=")) return [];

  const deps = new Set<CellId>();

  const ranges = raw.match(/[A-J](10|[1-9]):[A-J](10|[1-9])/g) || [];

  for (const range of ranges) {
    expandRange(range).forEach((cell) => deps.add(cell));
  }

  const cells = raw.match(/[A-J](10|[1-9])/g) || [];

  for (const cell of cells) {
    deps.add(cell);
  }

  return [...deps];
}

export function hasCycle(
  grid: GridState,
  start: CellId,
  current: CellId,
  visited = new Set<CellId>()
): boolean {
  if (visited.has(current)) return false;

  visited.add(current);

  const deps = getDependencies(grid[current] || "");

  for (const dep of deps) {
    if (dep === start) return true;
    if (hasCycle(grid, start, dep, visited)) return true;
  }

  return false;
}

export function evaluateCell(
  cell: CellId,
  grid: GridState,
  cache: GridState,
  stack = new Set<CellId>()
): string {
  if (cache[cell] !== undefined) return cache[cell];

  const raw = grid[cell] || "";

  if (!raw.startsWith("=")) {
    cache[cell] = raw;
    return raw;
  }

  if (stack.has(cell)) {
    cache[cell] = "CYCLE!";
    return "CYCLE!";
  }

  stack.add(cell);

  try {
    let expr = raw.slice(1);

    expr = expr.replace(
      /SUM\(([A-J](10|[1-9]):[A-J](10|[1-9]))\)/g,
      (_, range) => {
        const sum = expandRange(range).reduce((acc, id) => {
          const value = Number(evaluateCell(id, grid, cache, stack)) || 0;
          return acc + value;
        }, 0);

        return String(sum);
      }
    );

    expr = expr.replace(/[A-J](10|[1-9])/g, (id) => {
      const value = Number(evaluateCell(id, grid, cache, stack)) || 0;
      return String(value);
    });

    if (!/^[0-9+\-*/().\s]+$/.test(expr)) {
      throw new Error("Invalid expression");
    }

    const result = Function(`"use strict"; return (${expr})`)();
    cache[cell] = String(result);
  } catch {
    cache[cell] = "ERROR";
  }

  stack.delete(cell);

  return cache[cell];
}