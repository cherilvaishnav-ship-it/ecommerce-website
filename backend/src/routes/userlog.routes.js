import express from "express";
import { getUserLogs, getUserlogById, createUserLog } from "../controller/userlog.controller.js";

const userRoute = express.Router();

userRoute.get("/", getUserLogs);
userRoute.get("/:id", getUserlogById);
userRoute.post("/", createUserLog);

export default userRoute;