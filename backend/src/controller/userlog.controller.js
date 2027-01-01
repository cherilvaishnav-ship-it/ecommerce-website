import mongoose from "mongoose";
import UserLog from "../models/userlog.models.js";

const userLogFields = "-password";

export const getUserlogs = async (req, res) => {
  const { email, password } = req.query;
  const filter = {};
  if (email) filter.email = email;
  if (password) filter.password = password;

  const userlogs = await UserLog.find(filter).select(userLogFields).sort({ _id: -1 });
  return res.status(200).json(userlogs);
};

export const getUserlogById = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ success: false, message: "Invalid user log id" });
  }

  const userlog = await UserLog.findById(id).select(userLogFields);
  if (!userlog) {
    return res.status(404).json({ success: false, message: "User log not found" });
  }

  return res.status(200).json({ success: true, userlog });
};

export const createUserlog = async (req, res) => {
  const { email, password, role, name } = req.body ?? {};
  const userlog = await UserLog.create({ email, password, role, name });

  return res.status(201).json({
    _id: userlog._id,
    id: userlog._id,
    email: userlog.email,
    role: userlog.role,
    name: userlog.name,
  });
};