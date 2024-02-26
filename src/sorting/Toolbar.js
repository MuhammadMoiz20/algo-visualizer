import React from 'react';

export default function Toolbar({ size, setSize, speed, setSpeed, algo, setAlgo, onShuffle, onStart, running }) {
  return (
    <div className="toolbar">
      <button onClick={onShuffle} disabled={running}>shuffle</button>
      <select value={algo} onChange={e => setAlgo(e.target.value)} disabled={running}>
        <option value="bubble">bubble</option>
        <option value="selection">selection</option>
        <option value="insertion">insertion</option>
        <option value="merge">merge</option>
        <option value="quick">quick</option>
      </select>
      <button onClick={onStart} disabled={running}>sort</button>
      <label>size <input type="range" min="10" max="200" value={size} onChange={e => setSize(+e.target.value)} disabled={running} /></label>
      <label>speed <input type="range" min="0" max="100" value={speed} onChange={e => setSpeed(+e.target.value)} /></label>
    </div>
  );
}
