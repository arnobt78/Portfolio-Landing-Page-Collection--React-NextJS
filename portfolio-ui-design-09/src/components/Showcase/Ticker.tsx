'use client';

import { useState, useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export default function Ticker() {
  const [paused, setPaused] = useState(false);
  const ready = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  return <div className="ticker">
    <div className="ticker-track" data-paused={paused} data-ready={ready} aria-hidden="true">DESIGN WITH INTENTION <span>✳</span> BUILD WITH CURIOSITY <span>✳</span> MAKE IT FEEL ALIVE <span>✳</span> DESIGN WITH INTENTION <span>✳</span> BUILD WITH CURIOSITY <span>✳</span> MAKE IT FEEL ALIVE <span>✳</span></div>
    {ready && <button className="ticker-toggle" type="button" onClick={() => setPaused((value) => !value)}>{paused ? 'Resume motion' : 'Pause motion'}</button>}
  </div>;
}
