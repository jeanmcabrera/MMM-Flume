const NodeHelper = require("node_helper");
const fetch = require("node-fetch");

module.exports = NodeHelper.create({
    start: function() {
        console.log("Starting node helper for: " + this.name);
        
    },

    socketNotificationReceived: function(notification, payload) {
        if (notification === "GET_FLUME_DATA") {
			console.log("***********************DATE");
			console.log(new Date());
            this.getFlumeData(payload);
        }
    },

    getFlumeData: async function(config) {
        //console.log("Starting getFlumeData");
        //console.log(config);
        try {
            // First, get the authentication token
            const authResponse = await fetch("https://api.flumewater.com/oauth/token?envelope=true", {
                method: "POST",
                headers: {
                    "accept": "application/json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    grant_type: "password",
                    client_id: config.clientId,
                    client_secret: config.clientSecret,
                    username: config.username,
                    password: config.password
                })
            });
            //console.log("https://api.flumewater.com/oauth/token?envelope=true", {
            //    method: "POST",
            //    headers: {
            //        "accept": "application/json",
            //        "Content-Type": "application/json"
            //    },
            //    body: JSON.stringify({
            //        grant_type: "password",
            //        client_id: config.clientId,
            //        client_secret: config.clientSecret,
            //        username: config.username,
            //        password: config.password
            //    })
            //});
            const authData = await authResponse.json();
            //console.log(JSON.stringify(authData.data));
            dataJson = JSON.stringify(authData.data);
            const obj = JSON.parse(dataJson);
            const token = obj[0]["access_token"];

            // Calculate date ranges
            const now = new Date();
            now.setHours(now.getHours() - 8);
            const startDate = new Date(now);
            console.log(now);
            startDate.setDate(startDate.getDate() - config.maxDays);

            // Get daily water usage
            const dailyResponse = await fetch(`https://api.flumewater.com/users/${config.userId}/devices/${config.deviceId}/query`, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    queries: [{
                        request_id: "daily_usage",
                        bucket: "DAY",
                        since_datetime: startDate.toISOString(),
                        until_datetime: now.toISOString()
                    }]
                })
            });

            const dailyData = await dailyResponse.json();
            //console.log(dailyData.data[0]);
            //console.log(dailyData.data[0].daily_usage.map(item => ({
            //        date: new Date(item.datetime).toLocaleDateString(),
            //        usage: item.value
            //    })));

            // Get hourly water usage for the last 24 hours
            const hourlyStartDate = new Date(now);
            hourlyStartDate.setHours(now.getHours() - 24);
            //console.log("Calling hourly usage");
            const hourlyResponse = await fetch(`https://api.flumewater.com/users/${config.userId}/devices/${config.deviceId}/query`, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    queries: [{
                        request_id: "hourly_usage",
                        bucket: "HR",
                        since_datetime: hourlyStartDate.toISOString(),
                        until_datetime: now.toISOString()
                    }]
                })
            });

            const hourlyData = await hourlyResponse.json();
            //console.log(hourlyData);
            // Process and format the data
            const processedData = {
                daily: dailyData.data[0].daily_usage.map(item => ({
                    date: new Date(item.datetime).toLocaleDateString(),
                    usage: item.value
                })),
                hourly: hourlyData.data[0].hourly_usage.map(item => ({
                    time: new Date(item.datetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    usage: item.value
                }))
            };

            this.sendSocketNotification("FLUME_DATA", processedData);
        } catch (error) {
            console.error("Error fetching Flume data:", error);
        }
    }
}); 
