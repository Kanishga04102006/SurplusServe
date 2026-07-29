import mongoose from 'mongoose';

const foodDonationSchema = new mongoose.Schema({
  foodName: {
    type: String,
    required: [true, 'Please add a food name'],
    trim: true,
    maxlength: [120, 'Food name cannot exceed 120 characters']
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: ['Cooked Meal', 'Raw Ingredients', 'Packaged Food', 'Baked Goods', 'Fruits & Vegetables', 'Beverages', 'Snacks', 'Other']
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  quantity: {
    type: Number,
    required: [true, 'Please add quantity'],
    min: [0.1, 'Quantity must be greater than 0']
  },
  servings: {
    type: Number,
    min: 0
  },
  unit: {
    type: String,
    required: [true, 'Please add a unit'],
    enum: ['kg', 'g', 'liters', 'ml', 'pieces', 'packets', 'boxes', 'plates', 'trays']
  },
  preparedAt: {
    type: Date,
    required: [true, 'Please add preparation time']
  },
  expiryAt: {
    type: Date,
    required: [true, 'Please add expiry time']
  },
  storageLocation: {
    type: String,
    required: [true, 'Please add a storage location'],
    trim: true
  },
  pickupLocation: {
    type: String,
    required: [true, 'Please add a pickup location'],
    trim: true
  },
  // Coordinates for map integration
  coordinates: {
    lat: { type: Number, default: null },
    lng: { type: Number, default: null }
  },
  // Primary food image (backward compat)
  foodImage: {
    type: String,
    default: null
  },
  // Multiple images array
  images: [{
    url: String,
    caption: String
  }],
  // Searchable tags
  tags: [{ type: String, lowercase: true, trim: true }],
  // Contact info for direct pickup
  contactPhone: {
    type: String
  },
  providerId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  assignedNgo: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    default: null
  },
  status: {
    type: String,
    enum: ['Available', 'Reserved', 'Picked Up', 'Delivered', 'Expired', 'Cancelled'],
    default: 'Available'
  },
  remarks: {
    type: String,
    maxlength: [500, 'Remarks cannot exceed 500 characters']
  },
  // Audit trail of status changes
  statusHistory: [{
    status: String,
    changedBy: { type: mongoose.Schema.ObjectId, ref: 'User' },
    changedAt: { type: Date, default: Date.now },
    note: String
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual: remaining shelf life percentage
foodDonationSchema.virtual('shelfLifePercent').get(function () {
  if (!this.preparedAt || !this.expiryAt) return null;
  const total = this.expiryAt.getTime() - this.preparedAt.getTime();
  const remaining = this.expiryAt.getTime() - Date.now();
  if (total <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((remaining / total) * 100)));
});

// Virtual: shelf life status label
foodDonationSchema.virtual('shelfLifeStatus').get(function () {
  const pct = this.shelfLifePercent;
  if (pct === null) return 'Unknown';
  if (pct <= 0)  return 'Expired';
  if (pct < 25)  return 'Expiring';
  if (pct < 60)  return 'Pickup Soon';
  return 'Fresh';
});

// Full-text search index
foodDonationSchema.index({ foodName: 'text', category: 'text', description: 'text', tags: 'text' });

// Compound indexes for common queries
foodDonationSchema.index({ status: 1, createdAt: -1 });
foodDonationSchema.index({ providerId: 1, status: 1 });
foodDonationSchema.index({ assignedNgo: 1, status: 1 });
foodDonationSchema.index({ expiryAt: 1, status: 1 });

// Pre-save: auto-expire if past expiry
foodDonationSchema.pre('save', function (next) {
  if (this.status === 'Available' && this.expiryAt && this.expiryAt < new Date()) {
    this.status = 'Expired';
  }
  next();
});

const FoodDonation = mongoose.model('FoodDonation', foodDonationSchema);
export default FoodDonation;
