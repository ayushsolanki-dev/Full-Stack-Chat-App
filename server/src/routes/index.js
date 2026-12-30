import { Router } from 'express';
import { register, login } from '../controllers/authController.js';
import { listRooms, createRoom, getMessages } from '../controllers/roomController.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.post('/auth/register', register);
router.post('/auth/login', login);
router.get('/rooms', protect, listRooms);
router.post('/rooms', protect, createRoom);
router.get('/rooms/:id/messages', protect, getMessages);
export default router;
