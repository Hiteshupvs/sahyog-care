const axios = require("axios");

async function getAccessToken() {
    try {
        const response = await axios.post(
            "https://auth.tcn.com/oauth/token",
            {
            grant_type: "refresh_token",
            refresh_token: process.env.TCN_REFRESH_TOKEN,
            client_id: process.env.TCN_CLIENT_ID,
            client_secret: process.env.TCN_CLIENT_SECRET,
            audience: process.env.TCN_AUDIENCE
            },
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        return response.data.access_token;

    } catch (err) {
    console.log("========== TCN ERROR ==========");
    console.log(err.response?.status);
    console.log(err.response?.data);
    console.log(err.message);
    console.log("===============================");

    return null;
}
}

module.exports = { getAccessToken };