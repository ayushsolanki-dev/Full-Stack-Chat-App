import { isValidObjectId } from 'mongoose';
import Room from '../models/Room.js';
import Message from '../models/Message.js';

export async function listRooms(req, res) {
  res.json(await Room.find().sort('name'));
}

export async function createRoom(req, res) {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  if (!name || name.length > 30) return res.status(400).json({ message: 'Room name must be 1–30 characters.' });
  if (await Room.exists({ name })) return res.status(409).json({ message: 'That room already exists.' });
  res.status(201).json(await Room.create({ name }));
}

export async function getMessages(req, res) {
  if (!isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid room.' });
  const messages = await Message.find({ room: req.params.id })
    .sort('-createdAt').limit(50).populate('sender', 'name');
  res.json(messages.reverse());
}
