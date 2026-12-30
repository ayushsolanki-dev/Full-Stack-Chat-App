import { useEffect, useRef } from 'react';

export default function MessageList({ messages, userId }) {
  const end = useRef();
  useEffect(() => { end.current.scrollIntoView({ block: 'nearest' }); }, [messages]);

  return (
    <div className="messages">
      {!messages.length && <p className="empty">No messages yet. Say hello.</p>}
      {messages.map((m) => (
        <article key={m._id} className={m.sender?._id === userId ? 'msg mine' : 'msg'}>
          <strong>{m.sender?.name || 'Deleted user'}</strong>
          <p>{m.text}</p>
          <time>{new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time>
        </article>
      ))}
      <div ref={end} />
    </div>
  );
}
