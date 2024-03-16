class MinPQ {
  constructor() { this.data = []; }
  push(item, p) { this.data.push({ item, p }); this.data.sort((a,b) => a.p - b.p); }
  pop() { return this.data.shift(); }
  get size() { return this.data.length; }
}

function h(a, b) { return Math.abs(a.r - b.r) + Math.abs(a.c - b.c); }

export function* astar(grid, start, end) {
  const rows = grid.length, cols = grid[0].length;
  const g = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  const parent = Array.from({ length: rows }, () => Array(cols).fill(null));
  g[start.r][start.c] = 0;
  const pq = new MinPQ();
  pq.push(start, h(start, end));
  while (pq.size) {
    const { item: cur } = pq.pop();
    yield { type: 'visit', cell: cur };
    if (cur.r === end.r && cur.c === end.c) break;
    for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nr = cur.r + dr, nc = cur.c + dc;
      if (nr<0||nc<0||nr>=rows||nc>=cols) continue;
      if (grid[nr][nc].wall) continue;
      const ng = g[cur.r][cur.c] + 1;
      if (ng < g[nr][nc]) {
        g[nr][nc] = ng;
        parent[nr][nc] = cur;
        pq.push({ r: nr, c: nc }, ng + h({ r: nr, c: nc }, end));
      }
    }
  }
  const path = [];
  let cur = end;
  while (cur && parent[cur.r][cur.c]) { path.push(cur); cur = parent[cur.r][cur.c]; }
  for (const p of path.reverse()) yield { type: 'path', cell: p };
}
