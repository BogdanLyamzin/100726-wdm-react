import { useState } from 'react';

import FocusDemo from './components/FocusDemo/FocusDemo.jsx';
import ChatScrollDemo from './components/ChatScrollDemo/ChatScrollDemo.jsx';
import VideoPlayerDemo from './components/VideoPlayerDemo/VideoPlayerDemo.jsx';
import TimerDemo from './components/TimerDemo/TimerDemo.jsx';
import PriceDemo from './components/PriceDemo/PriceDemo.jsx';
import ModalDemo from './components/ModalDemo/ModalDemo.jsx';
import { Example } from './components/Example/Example.jsx';
import './App.css';

export default function App() {
  const [showTimer, setShowTimer] = useState(true);
  const toggleTimer = ()=> setShowTimer(prevState => !prevState);
  return (
    <main className="playground">
      {/* <Example /> */}
      <header id="invite-link" className="playground-header">
        <h1>React <span>useRef</span> Playground</h1>
        <p>A hands-on lab for browser events and DOM elements in React.</p>
      </header>

      {/* <section className="playground-section" aria-labelledby="dom-part-title">
        <h2 className="playground-section-title" id="dom-part-title">
          Part 1 — Working with DOM elements
        </h2>
        <FocusDemo />
        <ChatScrollDemo />
        <VideoPlayerDemo />
      </section> */}

      <section className="playground-section" aria-labelledby="advanced-part-title">
        <h2 className="playground-section-title" id="advanced-part-title">
          Part 2 — Advanced useRef patterns
        </h2>
        {/* <button onClick={toggleTimer}>Toggle timer</button>
        {showTimer && <TimerDemo />} */}
        <PriceDemo />
        <ModalDemo />
      </section>
    </main>
  );
}
