import React, { useState } from 'react';
import { makeGrid } from './grid';

const ROWS = 20, COLS = 40;

export default function PathView() {
  const [grid, setGrid] = useState(() => makeGrid(ROWS, COLS));
  const [drag, setDrag] = useState(false);

  function toggleWall(r, c) {
    setGrid(prev => prev.map((row, ri) => row.map((cell, ci) =>
      ri === r && ci === c ? { ...cell, wall: !cell.wall } : cell
    )));
  }

  return (
    <div className="grid" onMouseUp={() => setDrag(false)}>
      {grid.map((row, r) => (
        <div key={r} className="row">
          {row.map(cell => (
            <div
              key={cell.c}
              className={'cell ' + (cell.wall ? 'wall' : '') + (cell.visited ? ' visited' : '') + (cell.path ? ' path' : '')}
              onMouseDown={() => { setDrag(true); toggleWall(cell.r, cell.c); }}
              onMouseEnter={() => drag && toggleWall(cell.r, cell.c)}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
