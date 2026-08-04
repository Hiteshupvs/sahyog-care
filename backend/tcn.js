const axios = require("axios");

async function getAccessToken() {
    try {
        const response = await axios.post(
            "https://auth.tcn.com/oauth/token",
            {
                grant_type: "refresh_token",
                refresh_token: process.env.TCN_REFRESH_TOKEN,
                client_id: process.env.TCN_CLIENT_ID,
                client_secret: process.env.TCN_CLIENT_SECRET
            },
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("========== TOKEN RESPONSE ==========");
        console.log(response.data);
        console.log("====================================");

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

// ==========================
// Make Click-to-Call Request
// ==========================
async function makeCall(phoneNumber) {

    const token = await getAccessToken();

    if (!token) {
        return {
            success: false,
            message: "Unable to generate access token"
        };
    }

    try {

        // Replace this endpoint with the official TCN Click-to-Call endpoint
        const response = await axios.post(
            "https://api.bom.tcn.com/YOUR_ENDPOINT",
            {
                agentSessionSid: process.env.TCN_AGENT_SESSION_SID,
                agentSid: process.env.TCN_AGENT_SID,
                clientSid: process.env.TCN_CLIENT_SID,
                huntGroupSid: process.env.TCN_HUNTGROUP_SID,
                taskGroupSid: process.env.TCN_TASKGROUP_SID,
                phoneNumber: phoneNumber
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
        );

        return response.data;

    } catch (err) {

        console.log("========== CALL ERROR ==========");
        console.log(err.response?.status);
        console.log(err.response?.data);
        console.log("===============================");

        return {
            success: false,
            error: err.response?.data
        };
    }
}

module.exports = {
    getAccessToken,
    makeCall
};