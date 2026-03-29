import mongoose from "mongoose";

const applicantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: String,

  category: String, 
  entryType: String, 
  quotaType: String, 

  marks: Number,

  documents: {
    status: {
      type: String,
      enum: ["Pending", "Submitted", "Verified"],
      default: "Pending"
    }
  },

  programId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Program"
  },

  admissionNumber: {
    type: String,
    unique: true
  },

  feeStatus: {
    type: String,
    enum: ["Pending", "Paid"],
    default: "Pending"
  }

}, { timestamps: true });

export default mongoose.model("Applicant", applicantSchema);