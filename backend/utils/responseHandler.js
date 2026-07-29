/**
 * Centralized API response helpers.
 * Ensures consistent response shape across all endpoints:
 * { success, data, count, pagination, message, error }
 */

export const sendSuccess = (res, data, statusCode = 200, options = {}) => {
  const response = { success: true, data };
  if (options.count !== undefined) response.count = options.count;
  if (options.pagination) response.pagination = options.pagination;
  if (options.message) response.message = options.message;
  return res.status(statusCode).json(response);
};

export const sendError = (res, message, statusCode = 500) => {
  return res.status(statusCode).json({ success: false, error: message });
};

export const sendPaginated = (res, data, total, page, limit) => {
  const totalPages = Math.ceil(total / limit);
  return res.status(200).json({
    success: true,
    count: data.length,
    total,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    },
    data
  });
};
