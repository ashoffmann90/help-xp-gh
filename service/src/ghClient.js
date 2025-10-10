const axios = require("axios");

const baseUrl = "https://api.github.com";

const headers = {
  Accept: "application/vnd.github.v3+json",
};

async function getRepos() {
  const url = `${baseUrl}/search/repositories?q=created:>2025-01-01&sort=created&order=desc&per_page=20`;
  const { data } = await axios.get(url, { headers: headers });
  return data.items;
}

async function getOwnerRepos(owner) {
  const url = `${baseUrl}/users/${owner}/repos`;
  const { data } = await axios.get(url, { headers: headers });
  return data;
}

module.exports = { getRepos, getOwnerRepos };
