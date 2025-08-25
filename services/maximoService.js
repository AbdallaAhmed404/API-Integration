const axios = require("axios");
const { maximo } = require("../config/settings");

async function sendToMaximo(maximoData) {
  const response = await axios.post(maximo.endpoint, maximoData, {
    auth: maximo.auth,
    headers: {
      "Content-Type": "application/json",
    },
  });

  return response.data;
}

module.exports = { sendToMaximo };
