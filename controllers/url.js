const nanoid = require("nanoid");
const URL = require("../models/url");

async function handleGenerateShortURL(req, res) {
  const body = req.body;
  if (!body || !body.url) {
    return res.status(400).json({ error: "URL is required" });
  }

  const shortId = nanoid.nanoid(8);

  await URL.create({
    shortId: shortId,
    redirectURL: body.url,
    visitHistory: [],
  });

  return res.render("home", { id: shortId });
}

async function handleGetURL(req, res) {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    { shortId: shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } },
  );

  res.redirect(entry.redirectURL);
}

async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId;

  const entry = await URL.findOne({ shortId: shortId });

  if (!entry) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  return res.status(200).json({
    status: "success",
    data: {
      analytics: entry.visitHistory,
      totalVisits: entry.visitHistory.length,
    },
  });
}

module.exports = {
  handleGenerateShortURL,
  handleGetURL,
  handleGetAnalytics,
};
