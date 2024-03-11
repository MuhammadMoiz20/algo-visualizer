export function* dfs(grid, start, end) {
  const rows = grid.length, cols = grid[0].length;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const parent = Array.from({ length: rows }, () => Array(cols).fill(null));
  const stack = [start];
  while (stack.length) {
    const cur = stack.pop();
    if (visited[cur.r][cur.c]) continue;
    visited[cur.r][cur.c] = true;
    yield { type: 'visit', cell: cur };
    if (cur.r === end.r && cur.c === end.c) break;
    for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nr = cur.r + dr, nc = cur.c + dc;
      if (nr<0||nc<0||nr>=rows||nc>=cols) continue;
      if (visited[nr][nc] || grid[nr][nc].wall) continue;
      parent[nr][nc] = cur;
      stack.push({ r: nr, c: nc });
    }
  }
  const path = [];
  let cur = end;
  while (cur && parent[cur.r][cur.c]) {
    path.push(cur);
    cur = parent[cur.r][cur.c];
  }
  for (const p of path.reverse()) yield { type: 'path', cell: p };
}
