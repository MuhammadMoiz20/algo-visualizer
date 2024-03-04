import React, { useState } from 'react';
import { makeGrid } from './grid';

const ROWS = 20, COLS = 40;

export default function PathView() {
  const [grid, setGrid] = useState(() => makeGrid(ROWS, COLS));
  return (
    <div className="grid">
      {grid.map((row, r) => (
        <div key={r} className="row">
          {row.map(cell => <div key={cell.c} className={'cell ' + (cell.wall ? 'wall' : '')} />)}
        </div>
      ))}
    </div>
  );
}
