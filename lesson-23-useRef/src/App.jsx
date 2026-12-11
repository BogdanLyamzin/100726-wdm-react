import FocusDemo from './components/FocusDemo/FocusDemo.jsx';
import ChatScrollDemo from './components/ChatScrollDemo/ChatScrollDemo.jsx';
import VideoPlayerDemo from './components/VideoPlayerDemo/VideoPlayerDemo.jsx';
import { Example } from './components/Example/Example.jsx';
import './App.css';

export default function App() {
  return (
    <main className="playground">
      {/* <Example /> */}
      <header id="invite-link" className="playground-header">
        <h1>React <span>useRef</span> Playground</h1>
        <p>A hands-on lab for browser events and DOM elements in React.</p>
      </header>

      {/* <FocusDemo /> */}
      <ChatScrollDemo />
      {/* <VideoPlayerDemo /> */}
    </main>
  );
}
