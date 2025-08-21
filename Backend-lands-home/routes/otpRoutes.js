import express from "express";
// const express = require("express");
const router = express.Router();
import { sendOtpEmail, sendOtpPhone, verifyOtp } from "../controller/otpController.js";



router.post("/send-otp-email", sendOtpEmail);
router.post("/send-otp-phone", sendOtpPhone);
router.post("/verify-otp", verifyOtp);

export default router;
