import FoodDonation from '../models/FoodDonation.js';
import PickupRequest from '../models/PickupRequest.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/responseHandler.js';

// @desc    Generate impact report data (used by ReportsPage)
// @route   GET /api/reports/impact?days=30
// @access  Private/Admin
export const getImpactReport = asyncHandler(async (req, res) => {
  const days = parseInt(req.query.days) || 30;
  const since = new Date();
  since.setDate(since.getDate() - days);

  const matchDelivered = { status: 'Delivered', createdAt: { $gte: since } };

  const [mealsTotals, pickupCount, dailyTrends] = await Promise.all([
    // Sum up servings from all delivered donations in the period
    FoodDonation.aggregate([
      { $match: matchDelivered },
      {
        $group: {
          _id: null,
          totalMeals: { $sum: { $ifNull: ['$servings', 0] } },
          totalKg: {
            $sum: {
              $cond: [{ $eq: ['$unit', 'kg'] }, '$quantity', 0]
            }
          }
        }
      }
    ]),

    // Count completed pickup requests in the period
    PickupRequest.countDocuments({
      requestStatus: 'Completed',
      deliveredAt: { $gte: since }
    }),

    // Daily breakdown of delivered donations
    FoodDonation.aggregate([
      { $match: matchDelivered },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
          },
          meals: { $sum: { $ifNull: ['$servings', 0] } },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ])
  ]);

  const totalsRaw = mealsTotals[0] || { totalMeals: 0, totalKg: 0 };
  const co2Offset = Math.round(totalsRaw.totalKg * 2.5); // 2.5 kg CO2 per kg of food saved

  return sendSuccess(res, {
    period: { days, since },
    totals: {
      totalMeals: totalsRaw.totalMeals,
      co2Offset,
      totalPickups: pickupCount
    },
    trends: dailyTrends
  });
});

// @desc    Generate summary report data
// @route   GET /api/reports/summary
// @access  Private/Admin
export const getSummaryReport = asyncHandler(async (req, res) => {
  const { startDate, endDate, category, status } = req.query;

  const matchQuery = {};
  if (startDate || endDate) {
    matchQuery.createdAt = {};
    if (startDate) matchQuery.createdAt.$gte = new Date(startDate);
    if (endDate)   matchQuery.createdAt.$lte = new Date(endDate);
  }
  if (category) matchQuery.category = category;
  if (status)   matchQuery.status = status;

  const [
    donationsByCategory,
    donationsByStatus,
    donationsByMonth,
    topProviders
  ] = await Promise.all([
    FoodDonation.aggregate([
      { $match: matchQuery },
      { $group: { _id: '$category', count: { $sum: 1 }, totalQty: { $sum: '$quantity' } } },
      { $sort: { count: -1 } }
    ]),
    FoodDonation.aggregate([
      { $match: matchQuery },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]),
    FoodDonation.aggregate([
      { $match: matchQuery },
      { $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          count: { $sum: 1 },
          delivered: { $sum: { $cond: [{ $eq: ['$status', 'Delivered'] }, 1, 0] } },
          expired: { $sum: { $cond: [{ $eq: ['$status', 'Expired'] }, 1, 0] } }
      }},
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]),
    FoodDonation.aggregate([
      { $match: { ...matchQuery, status: 'Delivered' } },
      { $group: { _id: '$providerId', donationsCompleted: { $sum: 1 } } },
      { $sort: { donationsCompleted: -1 } },
      { $limit: 5 },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'provider' } },
      { $unwind: '$provider' },
      { $project: { 'provider.name': 1, 'provider.organization': 1, donationsCompleted: 1 } }
    ])
  ]);

  return sendSuccess(res, { donationsByCategory, donationsByStatus, donationsByMonth, topProviders });
});

