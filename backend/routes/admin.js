import express from 'express';
import { getUsers, updateUser, deleteUser, getStats, getLogs, getAllDonations } from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.use(authorize('Admin'));

router.route('/users').get(getUsers);
router.route('/users/:id').put(updateUser).delete(deleteUser);
router.get('/stats', getStats);
router.get('/logs', getLogs);
router.get('/donations', getAllDonations);

export default router;
