import React, { useEffect, useRef, useState } from 'react';
import { randomArray } from './bars';
import { drawBars } from './draw';
import { bubbleSort } from './bubble';

export default function SortView() {
  const canvasRef = useRef(null);
  const [arr, setArr] = useState(() => randomArray(50));
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d');
    drawBars(ctx, arr);
  }, [arr]);

  async function start() {
    setRunning(true);
    const ctx = canvasRef.current.getContext('2d');
    for (const step of bubbleSort(arr)) {
      drawBars(ctx, step.arr, step.highlight);
      await new Promise(r => setTimeout(r, 10));
    }
    setRunning(false);
  }

  return (
    <div>
      <button onClick={() => setArr(randomArray(50))} disabled={running}>shuffle</button>
      <button onClick={start} disabled={running}>bubble sort</button>
      <canvas ref={canvasRef} width={800} height={320} style={{border:'1px solid #ccc', display:'block'}} />
    </div>
  );
}
