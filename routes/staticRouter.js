const express = require("express");
const URL = require("../models/urlSchema");
const { Protect } = require("../middleware/auth");
const router = express.Router();

router.get("/",Protect(["Normal"]), async (req, res) => {
  const allUrls = await URL.find({ createdBy: req.user._id });
  const id = req.query.id || null; //  get id from query string (if redirected after POST)

  return res.render("home", { urls: allUrls, id }); //  pass id to template
});

router.get("/signup", (req, res) => {
  return res.render("signup");
});

router.get("/login", (req, res) => {
  return res.render("login");
});

module.exports = router;
