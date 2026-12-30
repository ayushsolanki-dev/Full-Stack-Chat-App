import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const session = (u) => ({
  token: jwt.sign({ id: u.id, name: u.name }, process.env.JWT_SECRET, { expiresIn: '7d' }),
  user: { id: u.id, name: u.name },
});

export async function register(req, res) {
  const { name, email, password } = req.body ?? {};
  if (![name, email, password].every((v) => typeof v === 'string' && v.trim()) || password.length < 6)
    return res.status(400).json({ message: 'Enter a name, email and password (6+ characters).' });
  if (await User.exists({ email: email.trim().toLowerCase() }))
    return res.status(409).json({ message: 'That email is already registered. Log in instead.' });
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
}

export async function login(req, res) {
  const { email, password } = req.body ?? {};
  if (typeof email !== 'string' || typeof password !== 'string')
    return res.status(400).json({ message: 'Enter your email and password.' });
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ message: 'Wrong email or password.' });
  res.json(session(user));
}
