import { useRef } from "react";

import "./FocusDemo.css";

export default function FocusDemo() {
  const inputRef = useRef(null);

  const onFocus = (event) => {
    inputRef.current.focus();
  };

  const onBlur = () => {
    inputRef.current.blur();
  };

  const onSelect = () => {
    inputRef.current.select();
  };

  return (
    <section className="demo-card" aria-labelledby="focus-title">
      <h2 id="focus-title">Focus and text selection</h2>

      <div className="focus-demo-field">
        <label htmlFor="invite-link">Invite link</label>
        <input
          ref={inputRef}
          type="text"
          defaultValue="https://example.com/invite/123"
          spellCheck={false}
          autoComplete="off"
        />
      </div>

      <div className="demo-actions">
        <button
          className="demo-button demo-button--primary"
          type="button"
          onClick={onFocus}
        >
          Focus
        </button>
        <button className="demo-button" type="button" onClick={onBlur}>
          Blur
        </button>
        <button className="demo-button" type="button" onClick={onSelect}>
          Select all
        </button>
      </div>
    </section>
  );
}
