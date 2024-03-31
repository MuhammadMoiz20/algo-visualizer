import React, { useEffect, useRef, useState } from 'react';
import { randomArray } from './bars';
import { drawBars } from './draw';
import Toolbar from './Toolbar';
import { ALGOS } from './algos';

export default function SortView() {
  const canvasRef = useRef(null);
  const [size, setSize] = useState(50);
  const [arr, setArr] = useState(() => randomArray(50));
  const [running, setRunning] = useState(false);
  const [algo, setAlgo] = useState('bubble');
  const [speed, setSpeed] = useState(10);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => setArr(randomArray(size)), [size]);
  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d');
    drawBars(ctx, arr);
  }, [arr]);

  async function start() {
    setRunning(true);
    const t0 = performance.now();
    const ctx = canvasRef.current.getContext('2d');
    let lastArr = arr;
    for (const step of ALGOS[algo](arr)) {
      lastArr = step.arr;
      drawBars(ctx, step.arr, step.highlight);
      await new Promise(r => setTimeout(r, speed));
    }
    const finalHi = {};
    for (let i = 0; i < lastArr.length; i++) finalHi[i] = '#0c0';
    drawBars(ctx, lastArr, finalHi);
    setRunning(false);
    setElapsed(performance.now() - t0);
  }

  return (
    <div>
      <Toolbar size={size} setSize={setSize} speed={speed} setSpeed={setSpeed} algo={algo} setAlgo={setAlgo} onShuffle={() => { setArr(randomArray(size)); setElapsed(0); }} onStart={start} running={running} />
      <div>elapsed: {elapsed.toFixed(0)} ms</div>
      <div style={{fontSize:12, color:'#666', margin:'4px 0'}}>{algo}</div>
      <canvas ref={canvasRef} width={900} height={360} style={{border:'1px solid #ccc', display:'block'}} />
    </div>
  );
}
