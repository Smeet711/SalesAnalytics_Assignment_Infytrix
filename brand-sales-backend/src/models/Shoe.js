import mongoose from "mongoose";

const ShoeSchema = new mongoose.Schema({
  shoeName: { type: String, required: true, unique: true, trim: true },
  brand: { type: String },
  category: { type: String },
}, { timestamps: true });

const Shoe = mongoose.model('Shoe', ShoeSchema);

export default Shoe;