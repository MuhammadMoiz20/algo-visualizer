import React, { useEffect, useRef, useState } from 'react';
import { randomArray } from './bars';
import { drawBars } from './draw';

export default function SortView() {
  const canvasRef = useRef(null);
  const [arr, setArr] = useState(() => randomArray(50));

  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d');
    drawBars(ctx, arr);
  }, [arr]);

  return (
    <div>
      <button onClick={() => setArr(randomArray(50))}>shuffle</button>
      <canvas ref={canvasRef} width={800} height={320} style={{border:'1px solid #ccc', display:'block'}} />
    </div>
  );
}
