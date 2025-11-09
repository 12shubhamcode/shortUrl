const express = require("express");
const {
  handleGenerateNewShortUrl,
  handleGetAnalytics,
} = require("../controller/urlController");

const router = express.Router();

router.post("/", handleGenerateNewShortUrl);
router.get("/analytics/:nanoid", handleGetAnalytics);

module.exports = router;
