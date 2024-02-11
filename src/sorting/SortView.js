import React, { useEffect, useRef, useState } from 'react';
import { randomArray } from './bars';

export default function SortView() {
  const canvasRef = useRef(null);
  const [arr, setArr] = useState(() => randomArray(50));

  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    const w = c.width / arr.length;
    for (let i = 0; i < arr.length; i++) {
      ctx.fillStyle = '#39a';
      ctx.fillRect(i * w, c.height - arr[i], w - 1, arr[i]);
    }
  }, [arr]);

  return (
    <div>
      <button onClick={() => setArr(randomArray(50))}>shuffle</button>
      <canvas ref={canvasRef} width={800} height={320} style={{border:'1px solid #ccc', display:'block'}} />
    </div>
  );
}
