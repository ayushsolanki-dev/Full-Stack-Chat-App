import { isValidObjectId } from 'mongoose';
import { verifyToken } from '../middleware/auth.js';
import Message from '../models/Message.js';
import Room from '../models/Room.js';

export function setupSocket(io) {
  io.use((socket, next) => {
    try {
      socket.user = verifyToken(socket.handshake.auth.token);
      next();
    } catch {
      next(new Error('unauthorized'));
    }
  });

  io.on('connection', (socket) => {
    socket.on('join', (roomId) => {
      if (!isValidObjectId(roomId)) return;
      for (const r of socket.rooms) if (r !== socket.id) socket.leave(r);
      socket.join(String(roomId));
    });

    socket.on('typing', (roomId) => {
      if (socket.rooms.has(roomId)) socket.to(roomId).emit('typing', { room: roomId, name: socket.user.name });
    });

    socket.on('message', async (data, ack) => {
      const reply = typeof ack === 'function' ? ack : () => {};
      try {
        const { roomId, text } = data ?? {};
        if (!isValidObjectId(roomId) || typeof text !== 'string' || !text.trim() || !(await Room.exists({ _id: roomId })))
          return reply({ error: 'Message not sent.' });
        const msg = await Message.create({ room: roomId, sender: socket.user.id, text });
        io.to(String(roomId)).emit('message', {
          ...msg.toObject(), sender: { _id: socket.user.id, name: socket.user.name },
        });
        reply({ ok: true });
      } catch {
        reply({ error: 'Message not sent. Try again.' });
      }
    });
  });
}
