import mongoose from 'mongoose';

const pickupRequestSchema = new mongoose.Schema({
  foodDonation: {
    type: mongoose.Schema.ObjectId,
    ref: 'FoodDonation',
    required: true
  },
  ngo: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  requestStatus: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected', 'Picked Up', 'Completed'],
    default: 'Pending'
  },
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  },
  rejectionReason: {
    type: String,
    maxlength: [300, 'Rejection reason cannot exceed 300 characters']
  },
  estimatedPickupTime: {
    type: Date
  },
  requestedAt: {
    type: Date,
    default: Date.now
  },
  approvedAt: {
    type: Date
  },
  pickedUpAt: {
    type: Date
  },
  deliveredAt: {
    type: Date
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual: pickup delay in minutes (how late after estimated)
pickupRequestSchema.virtual('pickupDelay').get(function () {
  if (!this.estimatedPickupTime || !this.pickedUpAt) return null;
  return Math.round((this.pickedUpAt - this.estimatedPickupTime) / (1000 * 60));
});

// Compound indexes
pickupRequestSchema.index({ foodDonation: 1 });
pickupRequestSchema.index({ ngo: 1, requestStatus: 1 });
pickupRequestSchema.index({ requestStatus: 1, requestedAt: -1 });

const PickupRequest = mongoose.model('PickupRequest', pickupRequestSchema);
export default PickupRequest;
