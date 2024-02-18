export function drawBars(ctx, arr, highlights = {}) {
  const w = ctx.canvas.width / arr.length;
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  for (let i = 0; i < arr.length; i++) {
    let color = '#4a90c8';
    if (highlights[i]) color = highlights[i];
    ctx.fillStyle = color;
    ctx.fillRect(i * w, ctx.canvas.height - arr[i], w - 1, arr[i]);
  }
}
