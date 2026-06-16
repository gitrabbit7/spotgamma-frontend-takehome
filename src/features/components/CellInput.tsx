import type { CellId } from "../types";

type CellInputProps = {
  cell: CellId;
  rawValue: string;
  calculatedValue: string;
  isEditing: boolean;
  onFocus: (cell: CellId) => void;
  onBlur: () => void;
  onChange: (cell: CellId, value: string) => void;
};

export function CellInput({
  cell,
  rawValue,
  calculatedValue,
  isEditing,
  onFocus,
  onBlur,
  onChange,
}: CellInputProps) {
  return (
    <input
      className="cell"
      value={isEditing ? rawValue : calculatedValue}
      onFocus={() => onFocus(cell)}
      onBlur={onBlur}
      onChange={(event) => onChange(cell, event.target.value)}
      placeholder={cell}
      aria-label={`Cell ${cell}`}
    />
  );
}