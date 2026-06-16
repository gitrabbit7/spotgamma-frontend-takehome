import { useMemo, useState } from "react";
import "./App.css";

import { MatrixGrid } from "./features/components/MatrixGrid";
import {
  evaluateCell,
  hasCycle,
  makeGrid,
} from "./features/formulas";
import type { CellId, GridState } from "./features/types";

export default function App() {
  const [grid, setGrid] = useState<GridState>(makeGrid);
  const [editingCell, setEditingCell] = useState<CellId | null>(null);
  const [error, setError] = useState("");

  const calculated = useMemo(() => {
    const cache: GridState = {};

    for (const cell of Object.keys(grid)) {
      evaluateCell(cell, grid, cache);
    }

    return cache;
  }, [grid]);

  function updateCell(cell: CellId, value: string) {
    const nextGrid = { ...grid, [cell]: value };

    if (hasCycle(nextGrid, cell, cell)) {
      setError(`Circular dependency detected. Update blocked for ${cell}.`);
      return;
    }

    setError("");
    setGrid(nextGrid);
  }

  return (
    <main className="app">
      <h1>Live-Calculating Matrix</h1>

      {error && <div className="error">{error}</div>}

      <MatrixGrid
        grid={grid}
        calculated={calculated}
        editingCell={editingCell}
        onCellFocus={setEditingCell}
        onCellBlur={() => setEditingCell(null)}
        onCellChange={updateCell}
      />
    </main>
  );
}