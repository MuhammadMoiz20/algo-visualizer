export function* bfs(grid, start, end) {
  const rows = grid.length, cols = grid[0].length;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const parent = Array.from({ length: rows }, () => Array(cols).fill(null));
  const q = [start];
  visited[start.r][start.c] = true;
  while (q.length) {
    const cur = q.shift();
    yield { type: 'visit', cell: cur };
    if (cur.r === end.r && cur.c === end.c) break;
    for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nr = cur.r + dr, nc = cur.c + dc;
      if (nr<0||nc<0||nr>=rows||nc>=cols) continue;
      if (visited[nr][nc] || grid[nr][nc].wall) continue;
      visited[nr][nc] = true;
      parent[nr][nc] = cur;
      q.push({ r: nr, c: nc });
    }
  }
  // path
  const path = [];
  let cur = end;
  while (cur && !(cur.r === start.r && cur.c === start.c)) {
    path.push(cur);
    cur = parent[cur.r][cur.c];
  }
  for (const p of path.reverse()) yield { type: 'path', cell: p };
}
