import React, { useEffect, useRef, useState } from 'react';
import { randomArray } from './bars';
import { drawBars } from './draw';
import { bubbleSort } from './bubble';
import { selectionSort } from './selection';
import { insertionSort } from './insertion';

export default function SortView() {
  const canvasRef = useRef(null);
  const [arr, setArr] = useState(() => randomArray(50));
  const [running, setRunning] = useState(false);
  const [algo, setAlgo] = useState('bubble');

  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d');
    drawBars(ctx, arr);
  }, [arr]);

  async function start() {
    setRunning(true);
    const ctx = canvasRef.current.getContext('2d');
    const gen = algo === 'bubble' ? bubbleSort(arr) : algo === 'selection' ? selectionSort(arr) : insertionSort(arr);
    for (const step of gen) {
      drawBars(ctx, step.arr, step.highlight);
      await new Promise(r => setTimeout(r, 10));
    }
    setRunning(false);
  }

  return (
    <div>
      <button onClick={() => setArr(randomArray(50))} disabled={running}>shuffle</button>
      <select value={algo} onChange={e => setAlgo(e.target.value)} disabled={running}>
        <option value="bubble">bubble</option>
        <option value="selection">selection</option>
        <option value="insertion">insertion</option>
      </select>
      <button onClick={start} disabled={running}>sort</button>
      <canvas ref={canvasRef} width={800} height={320} style={{border:'1px solid #ccc', display:'block'}} />
    </div>
  );
}
