import Notification from '../models/Notification.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess, sendError, sendPaginated } from '../utils/responseHandler.js';

// @desc    Get notifications for current user
// @route   GET /api/notifications
// @access  Private
export const getNotifications = asyncHandler(async (req, res) => {
  const { unreadOnly, page = 1, limit = 20 } = req.query;
  const query = { receiver: req.user.id };
  if (unreadOnly === 'true') query.isRead = false;

  const skip = (Number(page) - 1) * Number(limit);
  const [notifications, total, unreadCount] = await Promise.all([
    Notification.find(query).sort('-createdAt').skip(skip).limit(Number(limit)),
    Notification.countDocuments(query),
    Notification.countDocuments({ receiver: req.user.id, isRead: false })
  ]);

  const response = { notifications, unreadCount };
  return sendPaginated(res, notifications, total, page, limit);
});

// @desc    Get unread count only (for topbar badge)
// @route   GET /api/notifications/unread-count
// @access  Private
export const getUnreadCount = asyncHandler(async (req, res) => {
  const count = await Notification.countDocuments({ receiver: req.user.id, isRead: false });
  return sendSuccess(res, { unreadCount: count });
});

// @desc    Mark single notification as read
// @route   PUT /api/notifications/:id/read
// @access  Private
export const markRead = asyncHandler(async (req, res) => {
  const notif = await Notification.findOneAndUpdate(
    { _id: req.params.id, receiver: req.user.id },
    { isRead: true },
    { new: true }
  );
  if (!notif) return sendError(res, 'Notification not found', 404);
  return sendSuccess(res, notif);
});

// @desc    Mark all notifications as read
// @route   PUT /api/notifications/read-all
// @access  Private
export const markAllRead = asyncHandler(async (req, res) => {
  await Notification.updateMany({ receiver: req.user.id, isRead: false }, { isRead: true });
  return sendSuccess(res, null, 200, { message: 'All notifications marked as read' });
});
