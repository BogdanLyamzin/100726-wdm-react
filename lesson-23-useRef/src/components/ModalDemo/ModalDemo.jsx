import { useEffect, useRef, useState } from 'react';
import './ModalDemo.css';

export default function ModalDemo() {
  const [profile, setProfile] = useState({
    username: 'Alex Morgan',
    email: 'alex.morgan@example.com',
  });
  const [draft, setDraft] = useState(null);
  const isOpen = draft !== null;

  // useRef хранит ссылку на DOM-элемент содержимого окна.
  const modalRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleMouseDown(event) {
      // contains() проверяет, находится ли элемент, по которому кликнули, внутри окна.
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setDraft(null);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setDraft(null);
      }
    }

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);

    // Очистка эффекта снимает оба обработчика при закрытии окна или размонтировании.
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const initials = profile.username.split(/\s+/)
    .slice(0, 2)
    .map((word) => Array.from(word)[0].toUpperCase())
    .join('');

  function closeEditor() {
    setDraft(null);
  }

  function saveProfile(event) {
    event.preventDefault();
    setProfile({ username: draft.username.trim(), email: draft.email });
    closeEditor();
  }

  return (
    <section className="demo-card" aria-labelledby="profile-title">
      <h2 id="profile-title">User profile</h2>

      <div className="profile-summary">
        <span className="profile-avatar" aria-hidden="true">{initials}</span>
        <div>
          <p className="profile-name">{profile.username}</p>
          <p className="profile-email">{profile.email}</p>
        </div>
      </div>

      <button
        className="demo-button demo-button--primary"
        type="button"
        onClick={() => setDraft(profile)}
      >
        Edit profile
      </button>

      {isOpen && (
        <div className="profile-overlay">
          <div
            ref={modalRef}
            className="profile-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-modal-title"
          >
            <header className="profile-modal-header">
              <h2 id="profile-modal-title">Edit profile</h2>
              <button
                className="demo-button profile-close"
                type="button"
                aria-label="Close"
                onClick={closeEditor}
              >
                ×
              </button>
            </header>

            <form className="profile-form" onSubmit={saveProfile}>
              <label>
                Username
                <input
                  type="text"
                  autoComplete="username"
                  autoFocus
                  required
                  value={draft.username}
                  onChange={(event) => setDraft({ ...draft, username: event.target.value })}
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  autoComplete="email"
                  required
                  value={draft.email}
                  onChange={(event) => setDraft({ ...draft, email: event.target.value })}
                />
              </label>

              <div className="demo-actions profile-modal-actions">
                <button className="demo-button" type="button" onClick={closeEditor}>Cancel</button>
                <button
                  className="demo-button demo-button--primary"
                  type="submit"
                  disabled={!draft.username.trim()}
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
