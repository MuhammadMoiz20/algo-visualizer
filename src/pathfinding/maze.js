export function recursiveMaze(rows, cols) {
  const g = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) row.push({ r, c, wall: r===0||c===0||r===rows-1||c===cols-1, visited: false, path: false });
    g.push(row);
  }
  divide(g, 1, 1, rows-2, cols-2);
  return g;
}

function divide(g, r0, c0, r1, c1) {
  if (r1 - r0 < 2 || c1 - c0 < 2) return;
  const horizontal = (r1 - r0) > (c1 - c0);
  if (horizontal) {
    const r = r0 + 1 + Math.floor(Math.random() * (r1 - r0 - 1));
    const gap = c0 + Math.floor(Math.random() * (c1 - c0 + 1));
    for (let c = c0; c <= c1; c++) if (c !== gap) g[r][c].wall = true;
    divide(g, r0, c0, r-1, c1);
    divide(g, r+1, c0, r1, c1);
  } else {
    const c = c0 + 1 + Math.floor(Math.random() * (c1 - c0 - 1));
    const gap = r0 + Math.floor(Math.random() * (r1 - r0 + 1));
    for (let r = r0; r <= r1; r++) if (r !== gap) g[r][c].wall = true;
    divide(g, r0, c0, r1, c-1);
    divide(g, r0, c+1, r1, c1);
  }
}
