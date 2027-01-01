import express from "express";
import { getUserlogs, getUserlogById, createUserlog } from "../controller/userlog.controller.js";

const userRoute = express.Router();

userRoute.get("/", getUserlogs);
userRoute.get("/:id", getUserlogById);
userRoute.post("/", createUserlog);

export default userRoute;