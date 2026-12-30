import { useEffect, useRef, useState } from "react";
import { api } from "../api/index.js";
import { useAuth } from "../context/AuthContext.jsx";
import MessageList from "./MessageList.jsx";
import MessageInput from "./MessageInput.jsx";

const merge = (a, b) =>
  [...new Map([...a, ...b].map((m) => [m._id, m])).values()].sort((x, y) =>
    x.createdAt.localeCompare(y.createdAt),
  );

export default function ChatWindow({ room, socket, onMenu }) {
  const { session } = useAuth();
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState("");
  const [error, setError] = useState("");
  const timer = useRef();

  useEffect(() => {
    const sync = () => {
      socket.emit("join", room._id);
      api(`/rooms/${room._id}/messages`, { token: session.token })
        .then((old) => setMessages((now) => merge(old, now)))
        .catch((e) => setError(e.message));
    };
    const onMessage = (m) =>
      m.room === room._id && setMessages((now) => merge(now, [m]));
    const onTyping = (t) => {
      if (t.room !== room._id) return;
      setTyping(t.name);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setTyping(""), 1500);
    };

    socket.on("connect", sync);
    socket.on("message", onMessage);
    socket.on("typing", onTyping);
    if (socket.connected) sync();

    return () => {
      socket.off("connect", sync);
      socket.off("message", onMessage);
      socket.off("typing", onTyping);
      clearTimeout(timer.current);
    };
  }, [room._id, socket, session.token]);

  const send = (text, done) => {
    setError("");
    socket
      .timeout(5000)
      .emit("message", { roomId: room._id, text }, (err, res) => {
        const problem = err ? "No response from server. Try again." : res.error;
        if (problem) setError(problem);
        done(!problem);
      });
  };

  return (
    <section className="window">
      <header>
        <button className="menu" onClick={onMenu} aria-label="Show rooms">
          ☰
        </button>
        <h1># {room.name}</h1>
      </header>
      <MessageList messages={messages} userId={session.user.id} />
      <div className="status">
        {error || (typing && `${typing} is typing…`)}
      </div>
      <MessageInput
        onSend={send}
        onTyping={() => socket.emit("typing", room._id)}
      />
    </section>
  );
}
