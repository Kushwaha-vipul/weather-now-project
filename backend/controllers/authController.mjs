import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { findUserByUsername, addUser } from '../models/userModel.mjs';

const SECRET_KEY = process.env.JWT_SECRET || 'your_secret_key';

export async function signup(req, res) {
  const { username, password } = req.body;
  if (findUserByUsername(username)) {
    return res.status(400).json({ message: 'User already exists' });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  addUser({ username, password: hashedPassword });
  res.status(201).json({ message: 'User created' });
}

export async function login(req, res) {
  const { username, password } = req.body;
  const user = findUserByUsername(username);
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) return res.status(400).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });
  res.json({ token });
}
