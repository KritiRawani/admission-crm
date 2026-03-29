import Applicant from "../models/Applicant.js";
import Program from "../models/Program.js";

// CREATE APPLICANT
export const createApplicant = async (req, res) => {
  try {
    const {
      name,
      email,
      category,
      entryType,
      quotaType,
      marks
    } = req.body;

    const applicant = await Applicant.create({
      name,
      email,
      category,
      entryType,
      quotaType,
      marks
    });

    res.status(201).json({
      message: "Applicant created successfully",
      data: applicant
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const getAllApplicants = async (req, res) => {
  try {
    const {
      search,
      quota,
      page = 1,
      limit = 5,
      sortBy = "createdAt",
      order = "desc"
    } = req.query;

    const query = {};

    // 🔍 SEARCH
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } }
      ];
    }

    // 🎯 FILTER
    if (quota) {
      query.quotaType = quota;
    }

    // 🔄 SORTING
    const sortOption = {};
    sortOption[sortBy] = order === "asc" ? 1 : -1;

    const applicants = await Applicant.find(query)
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json(applicants);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// SEAT ALLOCATION
export const allocateSeat = async (req, res) => {
  try {
    const { applicantId, programId, quota } = req.body;

    // find program
    const program = await Program.findById(programId);
    if (!program) {
      return res.status(404).json({ message: "Program not found" });
    }

    // 🔴 RULE: quota full check
    if (program.filledSeats[quota] >= program.quotas[quota]) {
      return res.status(400).json({
        message: "Seat not available in this quota",
      });
    }

    // find applicant
    const applicant = await Applicant.findById(applicantId);
    if (!applicant) {
      return res.status(404).json({ message: "Applicant not found" });
    }

    // assign program
    applicant.programId = programId;
    applicant.quotaType = quota;

    // increase seat count
    program.filledSeats[quota] += 1;

    await applicant.save();
    await program.save();

    res.status(200).json({
      message: "Seat allocated successfully",
      applicant,
      program,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ADMISSION CONFIRMATION
export const confirmAdmission = async (req, res) => {
  try {
    const { applicantId } = req.body;

    const applicant = await Applicant.findById(applicantId)
      .populate("programId");

    if (!applicant) {
      return res.status(404).json({ message: "Applicant not found" });
    }

    // 🔴 RULE: Fee must be paid
    if (applicant.feeStatus !== "Paid") {
      return res.status(400).json({
        message: "Fee not paid",
      });
    }

    // 🔴 RULE: Admission number only once
    if (applicant.admissionNumber) {
      return res.status(400).json({
        message: "Admission already confirmed",
      });
    }

    // 🎯 Generate Admission Number
    const count = await Applicant.countDocuments({
      programId: applicant.programId._id,
    });

    const admissionNumber = `INST/2026/UG/${applicant.programId.name}/${applicant.quotaType}/${String(count).padStart(4, "0")}`;

    applicant.admissionNumber = admissionNumber;

    await applicant.save();

    res.status(200).json({
      message: "Admission confirmed",
      admissionNumber,
      applicant,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE DOC STATUS
export const updateDocs = async (req, res) => {
  const applicant = await Applicant.findByIdAndUpdate(
    req.params.id,
    { "documents.status": "Verified" },
    { new: true }
  );
  res.json(applicant);
};

// UPDATE FEE
export const updateFee = async (req, res) => {
  const applicant = await Applicant.findByIdAndUpdate(
    req.params.id,
    { feeStatus: "Paid" },
    { new: true }
  );
  res.json(applicant);
};