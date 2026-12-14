
import mongoose from 'mongoose';

const donationSchema = new mongoose.Schema(
  {
    foodName: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true,
      enum: ['cooked', 'raw', 'packaged', 'bakery', 'other']
    },

    quantity: {
      type: Number,
      required: true,
      min: 1
    },

    unit: {
      type: String,
      required: true,
      enum: ['meals', 'kg', 'litres', 'packets']
    },

    preparedAt: {
      type: Date,
      required: true
    },

    storageCondition: {
      type: String,
      required: true,
      enum: ['room_temperature', 'refrigerated', 'frozen', 'other']
    },

    allergens: {
      type: [String],
      default: []
    },

    allergenStatus: {
      type: String,
      required: true,
      enum: ['contains', 'none', 'unknown']
    },

    pickupDeadline: {
      type: Date,
      required: true
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: ''
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    status: {
      type: String,
      enum: [
        'available',
        'claimed',
        'assigned',
        'picked_up',
        'delivered',
        'cancelled',
        'expired'
      ],
      default: 'available'
    },

    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    claimedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },

    volunteer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    }
  },
  {
    timestamps: true
  }
);

const Donation = mongoose.model('Donation', donationSchema);

export default Donation;
