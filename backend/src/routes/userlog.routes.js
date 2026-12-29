import express from "express";
import { getUserLogs, getUserLogById, createUserLog } from "../controllers/userlog.controller.js";

const userRoute = express.Router();

userRoute.get("/", getUserLogs);
userRoute.get("/:id", getUserLogById);
userRoute.post("/", createUserLog);

export default userRoute;