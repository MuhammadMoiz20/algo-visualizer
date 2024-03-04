export function makeGrid(rows, cols) {
  const g = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) row.push({ r, c, wall: false, visited: false, path: false });
    g.push(row);
  }
  return g;
}
