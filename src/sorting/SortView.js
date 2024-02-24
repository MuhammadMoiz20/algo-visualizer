import React, { useEffect, useRef, useState } from 'react';
import { randomArray } from './bars';
import { drawBars } from './draw';
import { bubbleSort } from './bubble';
import { selectionSort } from './selection';
import { insertionSort } from './insertion';
import { mergeSort } from './merge';
import { quickSort } from './quick';

export default function SortView() {
  const canvasRef = useRef(null);
  const [arr, setArr] = useState(() => randomArray(50));
  useEffect(() => setArr(randomArray(size)), [size]);
  const [running, setRunning] = useState(false);
  const [algo, setAlgo] = useState('bubble');
  const [speed, setSpeed] = useState(10);
  const [size, setSize] = useState(50);

  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d');
    drawBars(ctx, arr);
  }, [arr]);

  async function start() {
    setRunning(true);
    const ctx = canvasRef.current.getContext('2d');
    const gen = ({ bubble: bubbleSort, selection: selectionSort, insertion: insertionSort, merge: mergeSort, quick: quickSort }[algo])(arr);
    for (const step of gen) {
      drawBars(ctx, step.arr, step.highlight);
      await new Promise(r => setTimeout(r, speed));
    }
    setRunning(false);
  }

  return (
    <div>
      <button onClick={() => setArr(randomArray(size))} disabled={running}>shuffle</button>
      <label>size <input type="range" min="10" max="200" value={size} onChange={e => setSize(+e.target.value)} disabled={running} /></label>
      <select value={algo} onChange={e => setAlgo(e.target.value)} disabled={running}>
        <option value="bubble">bubble</option>
        <option value="selection">selection</option>
        <option value="insertion">insertion</option>
        <option value="merge">merge</option>
        <option value="quick">quick</option>
      </select>
      <button onClick={start} disabled={running}>sort</button>
      <label>speed <input type="range" min="0" max="100" value={speed} onChange={e => setSpeed(+e.target.value)} /></label>
      <canvas ref={canvasRef} width={800} height={320} style={{border:'1px solid #ccc', display:'block'}} />
    </div>
  );
}
