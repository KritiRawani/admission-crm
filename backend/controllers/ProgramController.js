import Program from "../models/Program.js";

// CREATE PROGRAM
export const createProgram = async (req, res) => {
  try {
    const { name, department, intake, quotas } = req.body;

    // ✅ RULE: quota sum must equal intake
    const totalQuota =
      quotas.KCET + quotas.COMEDK + quotas.Management;

    if (totalQuota !== intake) {
      return res.status(400).json({
        message: "Quota must be equal to intake",
      });
    }

    const program = await Program.create({
      name,
      department,
      intake,
      quotas,
    });

    res.status(201).json({
      message: "Program created successfully",
      data: program,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getAllPrograms = async (req, res) => {
  try {
    const programs = await Program.find();
    res.json(programs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};