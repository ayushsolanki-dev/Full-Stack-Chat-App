import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { api, SERVER } from '../api/index.js';
import { useAuth } from '../context/AuthContext.jsx';
import Sidebar from '../components/Sidebar.jsx';
import ChatWindow from '../components/ChatWindow.jsx';

export default function ChatPage() {
  const { session, logout } = useAuth();
  const [socket, setSocket] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [room, setRoom] = useState(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');

  const fail = (err) => (err.status === 401 ? logout() : setError(err.message));

  useEffect(() => {
    const s = io(SERVER, { auth: { token: session.token } });
    s.on('connect_error', (e) => e.message === 'unauthorized' && logout());
    setSocket(s);
    api('/rooms', { token: session.token })
      .then((list) => { setRooms(list); setRoom(list[0] || null); })
      .catch(fail);
    return () => s.disconnect();
  }, [session.token]);

  async function addRoom(name) {
    setError('');
    try {
      const created = await api('/rooms', { token: session.token, body: { name } });
      setRooms((r) => [...r, created]);
      setRoom(created);
      setOpen(false);
    } catch (err) { fail(err); }
  }

  return (
    <div className="chat">
      <Sidebar rooms={rooms} active={room} open={open} error={error} user={session.user}
        onSelect={(r) => { setRoom(r); setOpen(false); }}
        onCreate={addRoom} onLogout={logout} onClose={() => setOpen(false)} />
      {room && socket
        ? <ChatWindow key={room._id} room={room} socket={socket} onMenu={() => setOpen(true)} />
        : <p className="empty">{error || 'Loading rooms…'}</p>}
    </div>
  );
}
