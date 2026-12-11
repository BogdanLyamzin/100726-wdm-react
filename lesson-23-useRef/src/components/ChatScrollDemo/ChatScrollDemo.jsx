import { useRef } from "react";

import messages from "./messages.js";
import "./ChatScrollDemo.css";

export default function ChatScrollDemo() {
  const chatRef = useRef(null);

  const scrollToTop = () => {
    if (chatRef.current) {
      chatRef.current.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const scrollToBottom = () => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    <section className="demo-card" aria-labelledby="chat-title">
      <h2 id="chat-title">Chat</h2>

      <div className="chat-window">
        <header className="chat-contact">
          <span className="chat-avatar" aria-hidden="true">
            MP
          </span>
          <div>
            <p className="chat-contact-name">Maya Patel</p>
            <p className="chat-status">Online</p>
          </div>
        </header>

        <div
          ref={chatRef}
          className="chat-history"
          role="region"
          aria-label="Chat messages"
          tabIndex={0}
        >
          <p className="chat-date">Today</p>
          <ul className="chat-messages" role="list">
            {messages.map(({ id, direction, text, time }) => (
              <li
                key={id}
                className={`chat-message chat-message--${direction}`}
              >
                <span className="visually-hidden">
                  {direction === "incoming" ? "Maya Patel: " : "You: "}
                </span>
                <span>{text}</span>
                <time dateTime={time}>{time}</time>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="demo-actions">
        <button onClick={scrollToTop} className="demo-button" type="button">
          Scroll to top
        </button>
        <button
          onClick={scrollToBottom}
          className="demo-button demo-button--primary"
          type="button"
        >
          Scroll to bottom
        </button>
      </div>
    </section>
  );
}
