import express from "express";
import { saveUserDetails } from "../controller/userController.js";

const router = express.Router();

router.post("/user-details", saveUserDetails);

export default router;
