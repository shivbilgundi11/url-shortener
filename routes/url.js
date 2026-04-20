const express = require("express");
const {
  handleGenerateShortURL,
  handleGetURL,
  handleGetAnalytics,
} = require("../controllers/url");
const router = express.Router();
const URL = require("../models/url");

router.post("/", handleGenerateShortURL);
router.get("/:shortId", handleGetURL);
router.get("/analytics/:shortId", handleGetAnalytics);

module.exports = router;
