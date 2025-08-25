const axios = require("axios");
const { dms } = require("../config/settings");

async function fetchDMSData() {
  const response = await axios.get(dms.endpoint, {
    auth: dms.auth,
    headers: {
      "Accept": dms.format === "json" ? "application/json" : "application/xml",
    },
  });

  return response.data;
}

module.exports = { fetchDMSData };
