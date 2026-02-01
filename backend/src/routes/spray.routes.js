const express = require("express");
const { applySpray, getSprayLogs } = require("../controllers/spray.controller");

const router = express.Router();

router.post("/", applySpray);
router.get("/logs", getSprayLogs);

module.exports = router;
