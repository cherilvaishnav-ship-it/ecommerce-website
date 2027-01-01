import mongoose from "mongoose";
import UserLog from "../models/userlog.models.js";

// Never include a stored password in API responses.
const userLogFields = "-password";

export const getUserLogs = async (req, res) => {
    const userLogs = await UserLog.find().select(userLogFields).sort({ _id: -1 });
    return res.status(200).json({ success: true, count: userLogs.length, userLogs });
};

export const getUserLogById = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({ success: false, message: "Invalid user log id" });
    }

    const userLog = await UserLog.findById(id).select(userLogFields);
    if (!userLog) {
        return res.status(404).json({ success: false, message: "User log not found" });
    }

    return res.status(200).json({ success: true, userLog });
};

export const createUserLog = async (req, res) => {
    const { email, password, role, name } = req.body ?? {};
    const userLog = await UserLog.create({ email, password, role, name });

    return res.status(201).json({
        success: true,
        message: "User log created successfully",
        userLog: {
            _id: userLog._id,
            email: userLog.email,
            role: userLog.role,
            name: userLog.name,
        },
    });
};