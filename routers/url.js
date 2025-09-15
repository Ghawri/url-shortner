const express = require("express");
const { HandleShortUrl, HandleRedirect,HandleAnalytics } = require("../controllers/url");

const router = express.Router();

router.post("/", HandleShortUrl);

router.get("/:shortId", HandleRedirect);

router.get("/analytics/:shortId",HandleAnalytics);

module.exports = router;
