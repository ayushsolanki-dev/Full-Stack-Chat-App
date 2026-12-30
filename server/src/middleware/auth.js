import jwt from 'jsonwebtoken';
export const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);

export function protect(req, res, next) {
  try {
    req.user = verifyToken(req.headers.authorization?.split(' ')[1]);
    next();
  } catch {
    res.status(401).json({ message: 'Please log in again.' });
  }
}
