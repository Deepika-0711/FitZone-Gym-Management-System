import Program from "../models/Program.js";

// Create Program
export const createProgram = async (req, res) => {
  try {
    const program = await Program.create(req.body);

    res.status(201).json({
      success: true,
      message: "Program Added Successfully!",
      program,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Programs
export const getPrograms = async (req, res) => {
  try {
    console.log("===== GET PROGRAMS CALLED =====");

    const programs = await Program.find();

    console.log("Programs:", programs);

    return res.json({
      success: true,
      count: programs.length,
      programs,
    });
  } catch (error) {
    console.error("ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Program
export const updateProgram = async (req, res) => {
  try {
    const program = await Program.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Program Updated Successfully!",
      program,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Program
export const deleteProgram = async (req, res) => {
  try {
    await Program.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Program Deleted Successfully!",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};