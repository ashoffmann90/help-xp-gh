import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4444",
});

const getRepos = async () => {
  const response = await api.get("/api/repos/initial");
  return response.data;
};

const getOwnerRepos = async (owner) => {
  const response = await api.get(`/api/repos/${owner}`);
  return response.data;
};

export { getRepos, getOwnerRepos };
