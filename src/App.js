import React, { useState } from 'react';
import SortView from './sorting/SortView';
import PathView from './pathfinding/PathView';

export default function App() {
  const [tab, setTab] = useState('sort');
  return (
    <div>
      <h1>algo viz</h1>
      <nav>
        <button onClick={() => setTab('sort')}>sorting</button>
        <button onClick={() => setTab('path')}>pathfinding</button>
      </nav>
      {tab === 'sort' ? <SortView /> : <PathView />}
    </div>
  );
}
