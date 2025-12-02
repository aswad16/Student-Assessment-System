// backend/routes/otpRoutes.js
const express = require("express");
const router = express.Router();
const otpCtrl = require("../controllers/otpController");

router.post("/send", otpCtrl.sendOTP);
router.post("/verify", otpCtrl.verifyOTP);

module.exports = router;
