// Helper for deterministic pseudo-random values based on seed
const getStableValue = (min, max, seed) => {
  const pseudoRandom = Math.abs(Math.sin(seed)) * 10000;
  const fraction = pseudoRandom - Math.floor(pseudoRandom);
  return Math.floor(min + fraction * (max - min));
};

// Fetches realistic mock data from backend API
export const generateRealisticData = async (cityName = "Simulated City", baseAqi = null) => {
  try {
    const seedBase = baseAqi !== null ? baseAqi : cityName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const aqiParam = baseAqi !== null ? Math.floor(baseAqi) : 50;
    
    // Fetch all connected backend endpoints concurrently with absolute URL to bypass Vite Proxy caching issues
    const [aqiRes, predRes, safeRes, histRes, leadRes, imgRes, profRes] = await Promise.all([
      fetch(`http://localhost:3001/api/search?city=${cityName}`).then(r => r.json()),
      fetch(`http://localhost:3001/api/prediction?city=${cityName}`).then(r => r.json()),
      fetch(`http://localhost:3001/api/safety?aqi=${aqiParam}`).then(r => r.json()),
      fetch(`http://localhost:3001/api/history?city=${cityName}`).then(r => r.json()),
      fetch(`http://localhost:3001/api/leaderboard`).then(r => r.json()),
      fetch(`http://localhost:3001/api/images?aqi=${aqiParam}`).then(r => r.json()),
      fetch(`http://localhost:3001/api/profile`).then(r => r.json())
    ]);

    const aqi = aqiRes.aqi || getStableValue(20, 270, seedBase);
    
    // Extract status and suggestions from backend safety endpoint
    let status = safeRes?.status || "Moderate";
    if (status === "Safe") status = "Safe";
    else if (status === "Danger") status = "Dangerous";

    // Realistic 8-point pollution distribution mapping
    let causes = [];
    if (aqi <= 50) {
      causes = [
        { type: "causeVehicle", impact: 15 }, { type: "causeIndustrial", impact: 10 },
        { type: "causeConstruction", impact: 10 }, { type: "causeCrop", impact: 0 },
        { type: "causeGarbage", impact: 5 }, { type: "causeIndoor", impact: 40 },
        { type: "causeFireworks", impact: 0 }, { type: "causeWeather", impact: 20 }
      ];
    } else if (aqi <= 150) {
      causes = [
        { type: "causeVehicle", impact: 30 }, { type: "causeIndustrial", impact: 20 },
        { type: "causeConstruction", impact: 20 }, { type: "causeCrop", impact: 10 },
        { type: "causeGarbage", impact: 10 }, { type: "causeIndoor", impact: 5 },
        { type: "causeFireworks", impact: 0 }, { type: "causeWeather", impact: 5 }
      ];
    } else {
      causes = [
        { type: "causeVehicle", impact: 25 }, { type: "causeIndustrial", impact: 35 },
        { type: "causeConstruction", impact: 10 }, { type: "causeCrop", impact: 15 },
        { type: "causeGarbage", impact: 10 }, { type: "causeIndoor", impact: 0 },
        { type: "causeFireworks", impact: 5 }, { type: "causeWeather", impact: 0 }
      ];
    }

    const getStatus = (val, safeLimit) => val > safeLimit * 1.5 ? "alertRed" : val > safeLimit ? "alertYellow" : "neonGreen";
    
    // Connect backend AQI parameters
    const m = aqiRes.metrics || {};
    const pm25Val = m.pm25 || Math.floor(aqi * 0.45);
    const pm10Val = m.pm10 || Math.floor(aqi * 0.7);
    const no2Val = m.no2 || Math.floor(aqi * 0.3);
    const so2Val = m.so2 || Math.floor(aqi * 0.15);
    const o3Val = m.o3 || Math.floor(aqi * 0.35);
    const co2Val = m.co2 || (400 + Math.floor(aqi * 1.5));

    // Connect predictions from backend
    const hourlyVal = predRes?.nextHour?.aqi || aqi;
    const dailyVal = predRes?.nextDay?.aqi || aqi;

    const forecastHourly = Array.from({ length: 6 }, (_, i) => ({
      time: i === 0 ? "Now" : `+${i}h`,
      aqi: i === 0 ? aqi : Math.floor(hourlyVal + (Math.sin(i) * 10))
    }));

    const forecastDaily = Array.from({ length: 7 }, (_, i) => ({
      day: `Day ${i}`,
      aqi: i === 0 ? aqi : Math.floor(dailyVal + (Math.cos(i) * 20))
    }));

    // Connect images from backend
    const imgList = imgRes?.historicalList || [
      "https://images.unsplash.com/photo-1596395819057-cbcf85b2e638?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&auto=format&fit=crop&q=80"
    ];
    const currImg = imgRes?.currentEnv || "https://images.unsplash.com/photo-1503803548695-c2a7b4a5b875?w=800&auto=format&fit=crop&q=80";

    // Connect leaderboard from backend
    const lb = leadRes || {};
    const lbGlobal = lb.global?.map(c => ({ name: c.city, country: "GL", aqi: c.aqi })) || [];
    const lbIndia = lb.india?.map(c => ({ name: c.city, country: "IN", aqi: c.aqi })) || [];
    const lbState = lb.state?.map(c => ({ name: c.city, country: "MP", aqi: c.aqi })) || [];

    return {
      locationName: aqiRes.city || cityName,
      currentStatus: {
        aqi,
        humidity: aqiRes.metrics?.humidity || getStableValue(40, 80, seedBase + 1),
        windSpeed: aqiRes.metrics?.windSpeed || getStableValue(5, 20, seedBase + 2),
        pressure: aqiRes.metrics?.pressure || getStableValue(1005, 1020, seedBase + 3),
        temperature: aqiRes.metrics?.temperature || getStableValue(24, 30, seedBase + 4),
        status,
        safetySuggestion: safeRes?.suggestion || "",
        safetyRoutes: safeRes?.routes || ""
      },
      detailedParameters: {
        pm25: { value: pm25Val, unit: "µg/m³", description: "Fine inhalable particles.", status: getStatus(pm25Val, 35) },
        pm10: { value: pm10Val, unit: "µg/m³", description: "Respirable particles.", status: getStatus(pm10Val, 50) },
        co2: { value: co2Val, unit: "ppm", description: "Carbon dioxide levels.", status: getStatus(co2Val, 600) },
        no2: { value: no2Val, unit: "µg/m³", description: "Vehicle emissions.", status: getStatus(no2Val, 40) },
        so2: { value: so2Val, unit: "µg/m³", description: "Industrial sulfur emissions.", status: getStatus(so2Val, 20) },
        o3: { value: o3Val, unit: "ppb", description: "Ground-level ozone.", status: getStatus(o3Val, 50) },
      },
      forecast: {
        hourly: forecastHourly,
        daily: forecastDaily
      },
      causes,
      history: {
        day: [
          { label: "12 Hours Ago", aqiAvg: histRes?.aqi || Math.max(10, aqi - 20), image: imgList[0] },
          { label: "Currently", aqiAvg: aqi, image: currImg }
        ],
        week: [
          { label: "Last Week", aqiAvg: (histRes?.aqi || aqi) + 15, image: imgList[1] },
          { label: "This Week", aqiAvg: aqi, image: currImg }
        ],
        month: [
          { label: "Last Month", aqiAvg: (histRes?.aqi || aqi) - 10, image: "https://images.unsplash.com/photo-1560965354-9eb511c5eec7?w=800&auto=format&fit=crop&q=80" },
          { label: "This Month", aqiAvg: aqi, image: currImg }
        ]
      },
      leaderboard: {
        global: lbGlobal.length > 0 ? lbGlobal : [{ name: "Zurich", country: "GL", aqi: 12 }],
        india: lbIndia.length > 0 ? lbIndia : [{ name: "Shimla", country: "IN", aqi: 35 }],
        state: lbState.length > 0 ? lbState : [{ name: "Indore", country: "MP", aqi: 40 }],
        userActivity: profRes ? profRes.activity.map((a, i) => getStableValue(0, 4, seedBase + i)) : Array.from({ length: 30 }, (_, i) => getStableValue(0, 4, seedBase + i))
      },
      profile: profRes || null
    };
  } catch (error) {
    console.error("Backend offline, utilizing pseudo-random stable simulated mock data:", error);
    const seedBase = baseAqi !== null ? baseAqi : cityName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const aqi = baseAqi || getStableValue(20, 220, seedBase);
    const isDangerous = aqi > 100;
    
    return {
      locationName: cityName || "Virtual City",
      currentStatus: {
        aqi,
        humidity: getStableValue(40, 80, seedBase + 1),
        windSpeed: getStableValue(5, 20, seedBase + 2),
        pressure: getStableValue(1005, 1020, seedBase + 3),
        temperature: getStableValue(24, 30, seedBase + 4),
        status: isDangerous ? "Dangerous" : "Safe",
        safetySuggestion: isDangerous ? "Wear N95 mask outside." : "Great day for a walk.",
        safetyRoutes: isDangerous ? "Alternate Indoor Paths" : "Open Parks"
      },
      detailedParameters: {
        pm25: { value: Math.floor(aqi * 0.45), unit: "µg/m³", description: "Fine particles.", status: isDangerous ? "alertRed" : "neonGreen" },
        pm10: { value: Math.floor(aqi * 0.7), unit: "µg/m³", description: "Respirable dust.", status: isDangerous ? "alertRed" : "neonGreen" },
        co2: { value: 400 + Math.floor(aqi * 1.5), unit: "ppm", description: "Carbon dioxide.", status: "neonGreen" },
        no2: { value: Math.floor(aqi * 0.3), unit: "µg/m³", description: "Vehicle emissions.", status: "alertYellow" },
        so2: { value: Math.floor(aqi * 0.15), unit: "µg/m³", description: "Industrial sulfur.", status: "neonGreen" },
        o3: { value: Math.floor(aqi * 0.35), unit: "ppb", description: "Ground ozone.", status: isDangerous ? "alertRed" : "neonGreen" },
      },
      forecast: {
        hourly: Array.from({ length: 6 }, (_, i) => ({ time: i === 0 ? "Now" : `+${i}h`, aqi: Math.floor(aqi + (Math.sin(i + seedBase) * 10)) })),
        daily: Array.from({ length: 7 }, (_, i) => ({ day: `Day ${i}`, aqi: Math.floor(aqi + (Math.cos(i + seedBase) * 20)) }))
      },
      causes: [
        { type: "causeVehicle", impact: isDangerous ? 35 : 15 },
        { type: "causeIndustrial", impact: isDangerous ? 40 : 10 },
        { type: "causeIndoor", impact: isDangerous ? 5 : 40 },
        { type: "causeWeather", impact: 20 },
        { type: "causeConstruction", impact: 0 }
      ],
      history: {
        day: [ { label: "12 Hours Ago", aqiAvg: Math.max(0, aqi - 20), image: "https://images.unsplash.com/photo-1596395819057-cbcf85b2e638?w=800&auto=format&fit=crop&q=80" }, { label: "Currently", aqiAvg: aqi, image: "https://images.unsplash.com/photo-1503803548695-c2a7b4a5b875?w=800&auto=format&fit=crop&q=80" } ],
        week: [ { label: "Last Week", aqiAvg: aqi + 15, image: "https://images.unsplash.com/photo-1596395819057-cbcf85b2e638?w=800&auto=format&fit=crop&q=80" }, { label: "This Week", aqiAvg: aqi, image: "https://images.unsplash.com/photo-1503803548695-c2a7b4a5b875?w=800&auto=format&fit=crop&q=80" } ],
        month: [ { label: "Last Month", aqiAvg: Math.max(0, aqi - 10), image: "https://images.unsplash.com/photo-1560965354-9eb511c5eec7?w=800&auto=format&fit=crop&q=80" }, { label: "This Month", aqiAvg: aqi, image: "https://images.unsplash.com/photo-1503803548695-c2a7b4a5b875?w=800&auto=format&fit=crop&q=80" } ]
      },
      leaderboard: {
        global: [{ name: "Zurich", country: "CH", aqi: 12 }, { name: "Tokyo", country: "JP", aqi: 35 }, { name: "Delhi", country: "IN", aqi: 240 }],
        india: [{ name: "Shimla", country: "HP", aqi: 35 }, { name: "Pune", country: "MH", aqi: 65 }, { name: "Indore", country: "MP", aqi: 110 }],
        state: [{ name: "Bhopal", country: "MP", aqi: 95 }, { name: "Indore", country: "MP", aqi: 110 }, { name: "Ujjain", country: "MP", aqi: 140 }],
        userActivity: Array.from({ length: 30 }, (_, i) => getStableValue(0, 4, seedBase + i))
      },
      profile: null
    };
  }
};
