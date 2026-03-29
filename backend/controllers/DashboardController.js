import Program from "../models/Program.js";
import Applicant from "../models/Applicant.js";

export const getDashboard = async (req, res) => {
  try {
    // 🔹 1. Total Intake
    const programs = await Program.find();

    let totalIntake = 0;
    let totalFilled = 0;

    const quotaStats = {
      KCET: 0,
      COMEDK: 0,
      Management: 0
    };

    programs.forEach((p) => {
      totalIntake += p.intake;

      totalFilled +=
        p.filledSeats.KCET +
        p.filledSeats.COMEDK +
        p.filledSeats.Management;

      quotaStats.KCET += p.filledSeats.KCET;
      quotaStats.COMEDK += p.filledSeats.COMEDK;
      quotaStats.Management += p.filledSeats.Management;
    });

    // 🔹 2. Remaining seats
    const remainingSeats = totalIntake - totalFilled;

    // 🔹 3. Pending Documents
    const pendingDocs = await Applicant.countDocuments({
      "documents.status": { $ne: "Verified" }
    });

    // 🔹 4. Fee Pending
    const feePending = await Applicant.countDocuments({
      feeStatus: "Pending"
    });

    res.status(200).json({
      totalIntake,
      totalFilled,
      remainingSeats,
      quotaStats,
      pendingDocs,
      feePending
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};