import Membership from "../models/Membership.js";

// ======================
// CREATE MEMBERSHIP
// ======================
export const createMembership = async (req, res) => {
  try {
    const membership = await Membership.create(req.body);

    res.status(201).json({
      success: true,
      message: "Membership Registered Successfully!",
      membership,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================
// GET ALL MEMBERSHIPS
// ======================
export const getMemberships = async (req, res) => {
  try {
    const memberships = await Membership.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      memberships,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================
// UPDATE MEMBERSHIP
// ======================
export const updateMembership = async (req, res) => {
  try {
    const { id } = req.params;

    const membership = await Membership.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
      }
    );

    if (!membership) {
      return res.status(404).json({
        success: false,
        message: "Membership not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Membership Updated Successfully",
      membership,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================
// DELETE MEMBERSHIP
// ======================
export const deleteMembership = async (req, res) => {
  try {
    const { id } = req.params;

    const membership = await Membership.findByIdAndDelete(id);

    if (!membership) {
      return res.status(404).json({
        success: false,
        message: "Membership not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Membership Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};