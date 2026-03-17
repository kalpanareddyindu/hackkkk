import mongoose from 'mongoose';

const advisorySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  type: { type: String, enum: ['Alert', 'Suggestion'], required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  affectedArea: { type: String }, // e.g. "Main St"
  suggestedShortcut: { type: String }, // e.g. "Oak Avenue"
  timeSavedMinutes: { type: Number },
  active: { type: Boolean, default: true },
  timestamp: { type: Date, default: Date.now }
});

export const Advisory = mongoose.model('Advisory', advisorySchema);
