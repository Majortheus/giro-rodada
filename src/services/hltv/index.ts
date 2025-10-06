import axios from "axios";

const hltvApi = axios.create({
  // baseURL: "https://www.hltv.org",
});

const hltv = {
  getMatches: async () => {
    return await hltvApi.get("https://www.hltv.org/matches");
  },
};

export { hltv };
