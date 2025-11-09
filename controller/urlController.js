const { nanoid } = require("nanoid");
const URL = require("../models/urlSchema");

async function handleGenerateNewShortUrl(req, res) {
  const body = req.body;

  if (!body.url) {
    return res.status(400).json({ message: "Url is required" });
  }

  const shortId = nanoid(8);

  await URL.create({
    shortId: shortId,
    redirectUrl: body.url,
    visitHistory: [],
    createdBy: req.user._id,
  });
  return res.render("home", { id: shortId });
}

async function handleGetAnalytics(req, res) {
  const nanoid = req.params.nanoid;
  const result = await URL.findOne({ shortId: nanoid });

  return res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

module.exports = { handleGenerateNewShortUrl, handleGetAnalytics };
