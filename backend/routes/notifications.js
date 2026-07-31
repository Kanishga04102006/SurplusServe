import express from 'express';
import { getNotifications, getUnreadCount, markRead, markAllRead } from '../controllers/notificationController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

// Named routes MUST come before /:id to avoid param conflict
router.get('/', getNotifications);
router.get('/unread-count', getUnreadCount);
router.put('/read-all', markAllRead);

// Parameterized route last
router.put('/:id/read', markRead);

export default router;
