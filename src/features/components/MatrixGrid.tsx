import { COLS, ROWS } from "../constants";
import type { CellId, GridState } from "../types";
import { CellInput } from "./CellInput";

type MatrixGridProps = {
  grid: GridState;
  calculated: GridState;
  editingCell: CellId | null;
  onCellFocus: (cell: CellId) => void;
  onCellBlur: () => void;
  onCellChange: (cell: CellId, value: string) => void;
};

export function MatrixGrid({
  grid,
  calculated,
  editingCell,
  onCellFocus,
  onCellBlur,
  onCellChange,
}: MatrixGridProps) {
  return (
    <div className="grid">
      <div className="corner" />

      {COLS.map((col) => (
        <div key={col} className="header">
          {col}
        </div>
      ))}

      {ROWS.map((row) => (
        <div className="row-fragment" key={row}>
          <div className="header">{row}</div>

          {COLS.map((col) => {
            const cell = `${col}${row}`;
            const isEditing = editingCell === cell;

            return (
              <CellInput
                key={cell}
                cell={cell}
                rawValue={grid[cell]}
                calculatedValue={calculated[cell]}
                isEditing={isEditing}
                onFocus={onCellFocus}
                onBlur={onCellBlur}
                onChange={onCellChange}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}