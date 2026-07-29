import PickupRequest from '../models/PickupRequest.js';
import FoodDonation from '../models/FoodDonation.js';
import ActivityLog from '../models/ActivityLog.js';
import Notification from '../models/Notification.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess, sendError, sendPaginated } from '../utils/responseHandler.js';

// @desc    Get pickup requests
// @route   GET /api/pickup
// @access  Private
export const getPickupRequests = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 10 } = req.query;
  const query = {};

  if (req.user.role === 'NGO') query.ngo = req.user.id;
  if (req.user.role === 'Food Provider') {
    // Provider sees requests for their donations
    const theirDonations = await FoodDonation.find({ providerId: req.user.id }).select('_id');
    query.foodDonation = { $in: theirDonations.map(d => d._id) };
  }
  if (status) query.requestStatus = status;

  const skip = (Number(page) - 1) * Number(limit);
  const [requests, total] = await Promise.all([
    PickupRequest.find(query)
      .populate({ path: 'foodDonation', populate: { path: 'providerId', select: 'name organization phone email' } })
      .populate('ngo', 'name organization phone email')
      .sort('-requestedAt')
      .skip(skip)
      .limit(Number(limit)),
    PickupRequest.countDocuments(query)
  ]);

  return sendPaginated(res, requests, total, page, limit);
});

// @desc    Create pickup request
// @route   POST /api/pickup
// @access  Private (NGO)
export const createPickupRequest = asyncHandler(async (req, res) => {
  const { foodDonationId, notes, estimatedPickupTime } = req.body;

  const food = await FoodDonation.findById(foodDonationId).populate('providerId', 'name');
  if (!food) return sendError(res, 'Food donation not found', 404);
  if (food.status !== 'Available') return sendError(res, 'This food is no longer available', 400);

  // Prevent duplicate active requests
  const existing = await PickupRequest.findOne({
    foodDonation: foodDonationId,
    ngo: req.user.id,
    requestStatus: { $in: ['Pending', 'Approved'] }
  });
  if (existing) return sendError(res, 'You already have an active request for this item', 400);

  const request = await PickupRequest.create({
    foodDonation: foodDonationId,
    ngo: req.user.id,
    notes,
    estimatedPickupTime
  });

  // Notify provider
  await Notification.create({
    title: 'New Pickup Request',
    message: `An NGO has requested to pick up "${food.foodName}". Review and approve.`,
    receiver: food.providerId._id
  });

  await ActivityLog.create({ user: req.user.id, action: `Requested pickup for "${food.foodName}"` });

  return sendSuccess(res, request, 201, { message: 'Pickup request submitted' });
});

// @desc    Update pickup request status
// @route   PUT /api/pickup/:id
// @access  Private
export const updatePickupRequest = asyncHandler(async (req, res) => {
  const { status, rejectionReason } = req.body;
  let request = await PickupRequest.findById(req.params.id).populate('foodDonation');

  if (!request) return sendError(res, 'Pickup request not found', 404);

  const food = await FoodDonation.findById(request.foodDonation._id);

  // Approve / Reject — provider or admin
  if (status === 'Approved' || status === 'Rejected') {
    const isProvider = food.providerId.toString() === req.user.id;
    if (!isProvider && req.user.role !== 'Admin') {
      return sendError(res, 'Only the food provider can approve or reject requests', 403);
    }

    request.requestStatus = status;

    if (status === 'Approved') {
      request.approvedAt = Date.now();
      food.status = 'Reserved';
      food.assignedNgo = request.ngo;
      food.statusHistory.push({ status: 'Reserved', changedBy: req.user.id, note: 'Pickup request approved' });

      await Notification.create({
        title: 'Pickup Approved!',
        message: `Your request for "${food.foodName}" has been approved. Please proceed with pickup.`,
        receiver: request.ngo
      });
    } else {
      if (rejectionReason) request.rejectionReason = rejectionReason;
      await Notification.create({
        title: 'Request Declined',
        message: `Your pickup request for "${food.foodName}" was declined. ${rejectionReason || ''}`,
        receiver: request.ngo
      });
    }
  }

  // Mark Picked Up — NGO or admin
  if (status === 'Picked Up') {
    const isNgo = request.ngo.toString() === req.user.id;
    if (!isNgo && req.user.role !== 'Admin') {
      return sendError(res, 'Not authorized', 403);
    }
    request.requestStatus = 'Picked Up';
    request.pickedUpAt = Date.now();
    food.status = 'Picked Up';
    food.statusHistory.push({ status: 'Picked Up', changedBy: req.user.id });
  }

  // Mark Completed (Delivered) — NGO or admin
  if (status === 'Completed') {
    const isNgo = request.ngo.toString() === req.user.id;
    if (!isNgo && req.user.role !== 'Admin') {
      return sendError(res, 'Not authorized', 403);
    }
    request.requestStatus = 'Completed';
    request.deliveredAt = Date.now();
    food.status = 'Delivered';
    food.statusHistory.push({ status: 'Delivered', changedBy: req.user.id });

    await Notification.create({
      title: 'Food Delivered!',
      message: `"${food.foodName}" has been successfully delivered. Thank you for reducing food waste!`,
      receiver: food.providerId
    });
  }

  await Promise.all([request.save(), food.save()]);
  await ActivityLog.create({ user: req.user.id, action: `Updated pickup request to "${status}"` });

  return sendSuccess(res, request, 200, { message: `Request updated to ${status}` });
});

// @desc    Get pickup requests for a specific food donation
// @route   GET /api/pickup/food/:foodId
// @access  Private (Provider, Admin)
export const getRequestsByDonation = asyncHandler(async (req, res) => {
  const requests = await PickupRequest.find({ foodDonation: req.params.foodId })
    .populate('ngo', 'name organization phone email')
    .sort('-requestedAt');

  return sendSuccess(res, requests, 200, { count: requests.length });
});
