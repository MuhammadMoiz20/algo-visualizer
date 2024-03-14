// dijkstra with uniform weights, behaves like bfs but written w/ priority queue
class MinPQ {
  constructor() { this.data = []; }
  push(item, p) { this.data.push({ item, p }); this.data.sort((a,b) => a.p - b.p); }
  pop() { return this.data.shift(); }
  get size() { return this.data.length; }
}

export function* dijkstra(grid, start, end) {
  const rows = grid.length, cols = grid[0].length;
  const dist = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  const parent = Array.from({ length: rows }, () => Array(cols).fill(null));
  dist[start.r][start.c] = 0;
  const pq = new MinPQ();
  pq.push(start, 0);
  while (pq.size) {
    const { item: cur, p } = pq.pop();
    if (p > dist[cur.r][cur.c]) continue;
    yield { type: 'visit', cell: cur };
    if (cur.r === end.r && cur.c === end.c) break;
    for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nr = cur.r + dr, nc = cur.c + dc;
      if (nr<0||nc<0||nr>=rows||nc>=cols) continue;
      if (grid[nr][nc].wall) continue;
      const nd = p + 1;
      if (nd < dist[nr][nc]) {
        dist[nr][nc] = nd;
        parent[nr][nc] = cur;
        pq.push({ r: nr, c: nc }, nd);
      }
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
