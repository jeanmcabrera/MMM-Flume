Module.register("MMM-Flume", {
    defaults: {
        updateInterval: 5 * 60 * 1000, // Update every 5 minutes
        flumeApiKey: "",
        flumeUserId: "",
        flumeDeviceId: "",
        showDaily: true,
        showHourly: true,
        maxDays: 7,
    },

    start: function() {
        Log.info("Starting module: " + this.name);
        Log.info(new Date());
        this.loaded = false;
        this.waterData = {
            daily: [],
            hourly: []
        };
        this.scheduleUpdate();
    },

    getDom: function() {
        const wrapper = document.createElement("div");
        wrapper.className = "mmm-flume";

        if (!this.loaded) {
            wrapper.innerHTML = "Loading Flume data...";
            return wrapper;
        }

        const container = document.createElement("div");
        
        if (this.config.showDaily && this.waterData.daily.length > 0) {
            const dailySection = document.createElement("div");
            dailySection.className = "daily-usage";
            
            const dailyTitle = document.createElement("h3");
            dailyTitle.innerHTML = "Daily Water Usage";
            dailySection.appendChild(dailyTitle);

            const dailyList = document.createElement("ul");
            this.waterData.daily.forEach(day => {
                const item = document.createElement("li");
                item.innerHTML = `${day.date}: ${day.usage.toFixed(2)} gallons`;
                dailyList.appendChild(item);
            });
            dailySection.appendChild(dailyList);
            container.appendChild(dailySection);
        }

        if (this.config.showHourly && this.waterData.hourly.length > 0) {
            const hourlySection = document.createElement("div");
            hourlySection.className = "hourly-usage";
            
            const hourlyTitle = document.createElement("h3");
            hourlyTitle.innerHTML = "Recent Hourly Usage";
            hourlySection.appendChild(hourlyTitle);

            const hourlyList = document.createElement("ul");
            this.waterData.hourly.slice(-24).forEach(hour => {
                const item = document.createElement("li");
                item.innerHTML = `${hour.time}: ${hour.usage.toFixed(2)} gallons`;
                hourlyList.appendChild(item);
            });
            hourlySection.appendChild(hourlyList);
            container.appendChild(hourlySection);
        }

        wrapper.appendChild(container);
        return wrapper;
    },

    scheduleUpdate: function() {
        const self = this;
        setInterval(() => {
            self.updateWaterData();
        }, this.config.updateInterval);
        self.updateWaterData();
    },

    updateWaterData: function() {
		Log.info(new Date());
        this.sendSocketNotification("GET_FLUME_DATA", {
            clientId: this.config.clientId,
            clientSecret: this.config.clientSecret,
            username: this.config.username,
            password: this.config.password,
            userId: this.config.userId,
            //apiKey: this.config.flumeApiKey,
            //userId: this.config.flumeUserId,
            //deviceId: this.config.flumeDeviceId,
            maxDays: this.config.maxDays,
            deviceId: this.config.deviceId
        });
    },

    socketNotificationReceived: function(notification, payload) {
        if (notification === "FLUME_DATA") {
            this.waterData = payload;
            this.loaded = true;
            this.updateDom();
        }
    }
}); 
