const express = require("express");
const router = express.Router();
const { getRepos, getOwnerRepos } = require("./ghClient.js");

router.get("/initial", async (req, res) => {
  try {
    const repos = await getRepos();
    res.json(repos);
  } catch (error) {
    console.error("Error fetching repos:", error);
    res.status(500).json({ error: "Failed to fetch repositories" });
  }
});

router.get("/:owner", async (req, res) => {
  const { owner } = req.params;
  try {
    const ownerRepos = await getOwnerRepos(owner);
    res.json(ownerRepos);
  } catch (error) {
    console.error("Error fetching owner repos:", error);
    res.status(500).json({ error: "Failed to fetch repositories" });
  }
});

module.exports = router;
