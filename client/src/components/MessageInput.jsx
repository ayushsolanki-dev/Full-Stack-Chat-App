import { useState } from 'react';

export default function MessageInput({ onSend, onTyping }) {
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim() || busy) return;
    setBusy(true);
    onSend(text, (ok) => { setBusy(false); if (ok) setText(''); });
  };

  return (
    <form className="composer" onSubmit={submit}>
      <input value={text} readOnly={busy} maxLength={1000} placeholder="Write a message"
        onChange={(e) => { setText(e.target.value); onTyping(); }} />
      <button disabled={busy}>Send</button>
    </form>
  );
}
