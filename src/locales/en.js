export default {
  // Navigation
  navHome: "Home", navAnalytics: "Air Analytics", navPrediction: "Prediction", navSafety: "Safety Guide",
  navHistory: "History", navLeaderboard: "Community", navLearn: "Learn", navProfile: "Profile",
  navSettings: "Settings", navFuture: "Future City",

  // General App
  heroTitle: "AIR", heroSubtitle: "OS", heroTagline: "Your daily air quality guide.",
  airQualityIndex: "Air Quality Index", status: "Status", safe: "Safe", moderate: "Moderate", dangerous: "High Risk",

  // Home Specific
  todaysAir: "Today's Air", healthSuggestion: "What to do today", miniInsights: "Pollution Trend",
  improvingTrend: "The air is getting clearer. It's safe to go outside!", worseningTrend: "Pollution is rising. You should probably stay indoors.",
  
  // V8 Home Snake Game
  clearSmog: "Clear The Smog!", pilotDrone: "Pilot the Air-Drone using your Arrow Keys. Collect floating CO2 particles to clean the sky.",
  playSnake: "Play Air Snake", co2Cleared: "CO2 Cleared", exitGame: "Exit Game", sysFailure: "System Failure",
  droneCrashed: "The drone crashed. The city remains polluted.", retryMission: "Retry Mission", useArrows: "Use Desktop Arrow Keys to Navigate",

  // Analytics
  humidity: "Humidity", windSpeed: "Wind", pressure: "Air Pressure", temperature: "Temperature", parameters: "Detailed Breakdown",
  whyPollution: "Why is the air bad today?", 
  causeGarbage: "Burning Garbage", causeConstruction: "Construction Dust", causeCrop: "Farming Fires", causeIndustrial: "Factory Smoke",
  causeVehicle: "Traffic Exhaust", causeIndoor: "Indoor Cooking", causeFireworks: "Festival Fireworks", causeWeather: "Trapped Weather",
  causeGarbageDesc: "People burning trash sends toxic smoke straight into neighborhoods.",
  causeConstructionDesc: "Building sites kick up huge clouds of cement and dirt.",
  causeCropDesc: "Farmers burning old crops creates giant smoke clouds that cover cities.",
  causeIndustrialDesc: "Large factories and power plants pumping sulfur and chemicals.",
  causeVehicleDesc: "Traffic jams and old diesel trucks pumping thick soot.",
  causeIndoorDesc: "Smoke from cooking, incense, or mosqito coils getting stuck.",
  causeFireworksDesc: "Massive sudden spikes in air pollution due to firecrackers.",
  causeWeatherDesc: "Cold air acts like a lid, trapping all the city's smoke.",
  
  // V8 Extended Weather
  extendedData: "Extended Environment Data", 
  sunrise: "Sunrise", sunset: "Sunset", visibility: "Visibility", uvIndex: "UV Index", feelsLike: "Feels Like", 
  dewPoint: "Dew Point", pressureTrend: "Pressure Trend", windGust: "Wind Gust", airDensity: "Air Density", windDir: "Wind Direction",

  // Predictions & Safety
  forecastTitle: "What happens next?", predictionConf: "AI Accuracy", next5Hours: "Next 6 Hours", dailyOutlook: "Next Few Days",
  lowRisk: "Safe", medRisk: "Moderate Risk", highRisk: "High Risk",
  safetyEngine: "How to stay safe", dosAndDonts: "Do's & Don'ts", maskSuggestion: "Do I need a mask?", outdoorTiming: "Best time to go outside",
  
  // V8 Safety Map
  routingIntelligence: "Routing Intelligence", gpsLinked: "GPS Linked", homeLocation: "Home (Current Location)", startAnalysis: "Start Analysis",
  originalRoute: "Original Route", heavyTraffic: "Heavy traffic • Toxic Zone", recommendedAlt: "Recommended Alternative", avoidsPM25: "+2 mins • Avoids 60% PM2.5", minTraveled: "14 min", trafficNormal: "6.2 km • Normal traffic", airQualExcellent: "Excellent (+32%)",

  // History & Future
  historyInsights: "Time Machine", pastVsPresent: "Past vs Present", improving: "The air is better!", improvingDesc: "Good news. The air is cleaner than before.",
  worsening: "The air is worse.", worseningDesc: "It's gotten more polluted. Try to stay inside.",
  timelineDay: "Day", timelineWeek: "Week", timelineMonth: "Month",
  
  // V8 History
  spacetimeDec: "See exact state of the air through spacetime.", searchPlaceholder: "Search specific city, country, or zip...",
  syncingData: "Syncing spatiotemporal data...", byScale: "By Scale", backward: "Backward", forward: "Forward",

  // Leaderboard
  cleanestCities: "Leaderboard Ranking", global: "World", india: "India", state: "Local State", greenActivity: "Your Contributions", rankLogic: "Real-time global indexing.",
  
  // Learn
  learnTitle: "Knowledge Center", learnSubtitle: "Scientifically verified dictionary", termsOverview: "Fact-based, scientifically verified analytical definitions.",
  
  // Profile & Settings
  profileTitle: "Your Profile", savedRoutes: "Safe Routes", settingsTitle: "App Settings", themeToggle: "Dark or Light Mode",
  langToggle: "Change Language", notifToggle: "Get Alerts", usageStats: "App Usage", awarenessScore: "Awareness Score", greenGraph: "Activity Tracking",
  
  // Future
  futureTitle: "Future", futureHighlight: "Utopia", futureDesc: "A perfect balance. Open skies, greenery, and clean air. This is what we are fighting for.",
  exploreSim: "Enter Simulation (Locked)", simComputing: "Simulation core is computing baseline metrics", emergencyAlert: "⚠️ WARNING: The air outside is dangerous right now. Please stay indoors.",

  // V8 Knowledge Base Dictionary
  knowledgeBase: {
    pollutantsLabel: "Primary Pollutants", weatherLabel: "Extended Weather Elements",
    pollutants: [
      { id: "pm25", title: "PM2.5 (Fine Particulate Matter)", facts: ["Microscopic particles smaller than 2.5 micrometers.", "Primarily caused by vehicle exhaust and smoke.", "Can deeply penetrate lungs and enter the bloodstream."], safeAction: "Use N95 masks when levels exceed 50 µg/m³." },
      { id: "pm10", title: "PM10 (Coarse Dust)", facts: ["Dust particles smaller than 10 micrometers.", "Mostly comes from construction sites and unpaved roads.", "Irritates eyes, nose, and throat."], safeAction: "Wear standard face masks near active construction." },
      { id: "co2", title: "CO2 (Carbon Dioxide)", facts: ["Naturally occurring gas exacerbated by human activity.", "Major contributor to global warming.", "High indoor CO2 causes drowsiness and headaches."], safeAction: "Ventilate indoor spaces by opening windows frequently." },
      { id: "no2", title: "NO2 (Nitrogen Dioxide)", facts: ["Highly reactive gas from burning fossil fuels.", "Strongly linked to asthma development.", "Reacts with sunlight to form dangerous ozone."], safeAction: "Avoid walking near busy highways during rush hour." },
      { id: "so2", title: "SO2 (Sulfur Dioxide)", facts: ["Gas created mostly by coal power plants.", "Forms acid rain when mixed with water.", "Severely burns respiratory tract."], safeAction: "Seek immediate shelter if industrial alarms sound." },
      { id: "o3", title: "O3 (Ground Ozone)", facts: ["Not a direct emission; forms chemically in sunlight.", "Damages lung tissue akin to an internal sunburn."], safeAction: "Stay indoors during high-sunnoon hours in smoggy areas." }
    ],
    weather: [
      { id: "dewPoint", title: "Dew Point", facts: ["The temperature to which air must cool to become saturated.", "Higher dew points mean more humid, sticky air.", "Strongly affects how pollutants clump together."], safeAction: "High dew points combined with high AQI restricts breathing severely." },
      { id: "uvIndex", title: "UV Index", facts: ["Measures the strength of sunburn-producing ultraviolet radiation.", "Index 0 is night, 11+ is extreme hazard.", "Spikes during clear summer middays."], safeAction: "Wear sunscreen SPF 30+ when UV Index > 3." },
      { id: "visibility", title: "Visibility", facts: ["The greatest distance a black object can be seen against the sky.", "Reduced massively by PM2.5 and humidity (smog/fog)."], safeAction: "Do not drive fast if visibility drops below 2km." },
      { id: "feelsLike", title: "Feels Like Temp", facts: ["How the temperature actually feels to the human body.", "Calculated using heat index (humidity) or wind chill.", "A high feels-like indicates major heat-stroke risk."], safeAction: "Drink 1L pure water per hour if Feels Like > 35°C." },
      { id: "airDensity", title: "Air Density", facts: ["Mass of air per unit volume.", "Dense air (cold) traps pollution closer to the ground.", "Less dense air (hot) allows pollution to rise."], safeAction: "Beware of dense winter morning smog layers." },
      { id: "pressureTrend", title: "Pressure Trend", facts: ["The rate and direction of atmospheric pressure changes.", "Falling pressure indicates approaching storms/wind.", "Rising pressure indicates stable, stagnant air."], safeAction: "Stagnant rising pressure usually precedes a massive AQI spike." }
    ]
  },

  // V8 Profile Badges Dictionary
  profileBadges: [
    { title: "Explorer", level: "Max", what: "Active traveler badge.", how: "Travel 50km in Safe AQI zones.", why: "Promotes healthy outdoor habits." },
    { title: "Guardian", level: "Max", what: "Community helper badge.", how: "Send 10 pollution alerts.", why: "Helps others avoid bad air." },
    { title: "Air Warrior", level: "Tier 2", what: "Daily usage streak.", how: "Check the app 100 days in a row.", why: "Builds long-term awareness." },
    { title: "Eco Pro", level: "Tier 1", what: "Top-tier contributor.", how: "Reach user Level 30.", why: "Rewards ultimate dedication." }
  ]
};
