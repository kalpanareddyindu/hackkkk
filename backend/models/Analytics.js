import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  totalVehicles: { type: Number, required: true },
  averageWaitTimeSeconds: { type: Number, required: true },
  predictedCongestion: { 
    type: String,
    enum: ['Low', 'Moderate', 'Heavy', 'Severe']
  }
});

export const Analytics = mongoose.model('Analytics', analyticsSchema);
