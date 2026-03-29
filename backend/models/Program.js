import mongoose from "mongoose";

const programSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  department: String,

  intake: {
    type: Number,
    required: true
  },

  quotas: {
    KCET: { type: Number, required: true },
    COMEDK: { type: Number, required: true },
    Management: { type: Number, required: true }
  },

  filledSeats: {
    KCET: { type: Number, default: 0 },
    COMEDK: { type: Number, default: 0 },
    Management: { type: Number, default: 0 }
  }

}, { timestamps: true });

export default mongoose.model("Program", programSchema);