import { bfs } from './bfs';
import { dfs } from './dfs';
import { dijkstra } from './dijkstra';
import { astar } from './astar';
import { recursiveMaze } from './maze';
import React, { useState } from 'react';
import { makeGrid } from './grid';

const ROWS = 20, COLS = 40;

export default function PathView() {
  const [grid, setGrid] = useState(() => makeGrid(ROWS, COLS));
  const [drag, setDrag] = useState(false);
  const [pathAlgo, setPathAlgo] = useState('bfs');
  const [visited, setVisited] = useState(0);
  const start = { r: 5, c: 5 };
  const end = { r: 14, c: 34 };

  function toggleWall(r, c) {
    setGrid(prev => prev.map((row, ri) => row.map((cell, ci) =>
      ri === r && ci === c ? { ...cell, wall: !cell.wall } : cell
    )));
  }

  async function run() {
    let count = 0;
    const gen = ({ bfs, dfs, dijkstra, astar }[pathAlgo])(grid, start, end);
    const next = grid.map(row => row.map(c => ({ ...c, visited: false, path: false })));
    for (const step of gen) {
      next[step.cell.r][step.cell.c][step.type === 'visit' ? 'visited' : 'path'] = true;
      if (step.type === 'visit') count++;
      // small delay batching for speed

      setGrid(next.map(r => r.map(c => ({ ...c }))));
      await new Promise(r => requestAnimationFrame(r));
    }
    setVisited(count);
  }

  return (
    <div>
      <select value={pathAlgo} onChange={e => setPathAlgo(e.target.value)}>
        <option value="bfs">bfs</option>
        <option value="dfs">dfs</option>
        <option value="dijkstra">dijkstra</option>
        <option value="astar">a*</option>
      </select>
      <button onClick={run}>run</button>
      <button onClick={() => setGrid(recursiveMaze(ROWS, COLS))}>maze</button>
      <button onClick={() => setGrid(makeGrid(ROWS, COLS))}>clear</button>
      <span style={{marginLeft:8}}>visited: {visited}</span>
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
