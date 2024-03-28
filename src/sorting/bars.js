export function randomArray(n, max = 300) {
  const a = [];
  for (let i = 0; i < n; i++) a.push(Math.floor(Math.random() * (max - 5)) + 5);
  return a;
}
