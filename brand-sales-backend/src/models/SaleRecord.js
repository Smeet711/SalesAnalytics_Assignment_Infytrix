import mongoose from 'mongoose';

const SaleRecordSchema = new mongoose.Schema(
  {
    shoeName: { type: String, required: true, index: true },
    date: { type: Date, required: true, index: true },
    sales: { type: Number, default: 0 },
    adCost: { type: Number, default: 0 },
    impressions: { type: Number, default: 0 },
    clicks: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Compound index (shoe + date) optional to ensure one record per shoe per day
SaleRecordSchema.index({ shoeName: 1, date: 1 }, { unique: false });

const SaleRecord = mongoose.model('SaleRecord', SaleRecordSchema);

export default SaleRecord;
