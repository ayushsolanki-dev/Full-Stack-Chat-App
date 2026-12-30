import { useState } from 'react';

export default function Sidebar({ rooms, active, open, error, user, onSelect, onCreate, onLogout, onClose }) {
  const [name, setName] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (name.trim()) onCreate(name.trim());
    setName('');
  };

  return (
    <>
      {open && <div className="backdrop" onClick={onClose} />}
      <aside className={open ? 'sidebar open' : 'sidebar'}>
        <h2>Rooms</h2>
        <nav>
          {rooms.map((r) => (
            <button key={r._id} className={r._id === active?._id ? 'active' : ''} onClick={() => onSelect(r)}>
              # {r.name}
            </button>
          ))}
        </nav>
        <form onSubmit={submit}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New room name" maxLength={30} />
          <button>Add</button>
        </form>
        {error && <p className="error">{error}</p>}
        <footer>
          <span>{user.name}</span>
          <button onClick={onLogout}>Log out</button>
        </footer>
      </aside>
    </>
  );
}
