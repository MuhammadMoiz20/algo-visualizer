import { bfs } from './bfs';
import React, { useState } from 'react';
import { makeGrid } from './grid';

const ROWS = 20, COLS = 40;

export default function PathView() {
  const [grid, setGrid] = useState(() => makeGrid(ROWS, COLS));
  const [drag, setDrag] = useState(false);
  const start = { r: 5, c: 5 };
  const end = { r: 14, c: 34 };

  function toggleWall(r, c) {
    setGrid(prev => prev.map((row, ri) => row.map((cell, ci) =>
      ri === r && ci === c ? { ...cell, wall: !cell.wall } : cell
    )));
  }

  async function run() {
    const gen = bfs(grid, start, end);
    const next = grid.map(row => row.map(c => ({ ...c, visited: false, path: false })));
    for (const step of gen) {
      next[step.cell.r][step.cell.c][step.type === 'visit' ? 'visited' : 'path'] = true;
      setGrid(next.map(r => r.map(c => ({ ...c }))));
      await new Promise(r => setTimeout(r, 10));
    }
  }

  return (
    <div>
      <button onClick={run}>bfs</button>
      <div className="grid" onMouseUp={() => setDrag(false)}>
      {grid.map((row, r) => (
        <div key={r} className="row">
          {row.map(cell => (
            <div
              key={cell.c}
              className={'cell ' + (cell.wall ? 'wall' : '') + (cell.visited ? ' visited' : '') + (cell.path ? ' path' : '') + (cell.r === start.r && cell.c === start.c ? ' start' : '') + (cell.r === end.r && cell.c === end.c ? ' end' : '')}
              onMouseDown={() => { setDrag(true); toggleWall(cell.r, cell.c); }}
              onMouseEnter={() => drag && toggleWall(cell.r, cell.c)}
            />
          ))}
        </div>
      ))}
      </div>
    </div>
  );
}
