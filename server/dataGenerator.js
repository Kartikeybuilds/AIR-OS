const getSeed = (str) => {
  if (!str) return 12345;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
};

const realisticRandom = (seed, min, max) => {
  const x = Math.sin(seed + 1) * 10000;
  return min + (x - Math.floor(x)) * (max - min);
};

export const generateAQIData = (locationString = 'Global City') => {
  const seed = getSeed(locationString.toLowerCase());
  const baseAQI = Math.floor(realisticRandom(seed, 20, 300));
  
  return {
    city: locationString,
    aqi: baseAQI,
    metrics: {
      pm25: Math.floor(baseAQI * realisticRandom(seed+1, 0.4, 0.8)),
      pm10: Math.floor(baseAQI * realisticRandom(seed+2, 0.6, 1.2)),
      co2: Math.floor(realisticRandom(seed+3, 400, 600)),
      no2: Math.floor(realisticRandom(seed+4, 10, 80)),
      so2: Math.floor(realisticRandom(seed+5, 5, 40)),
      o3: Math.floor(realisticRandom(seed+6, 20, 100)),
      temperature: Math.floor(realisticRandom(seed+7, 10, 42)),
      humidity: Math.floor(realisticRandom(seed+8, 20, 90)),
      windSpeed: Math.floor(realisticRandom(seed+9, 2, 30)),
      pressure: Math.floor(realisticRandom(seed+10, 1000, 1020))
    }
  };
};

export const generatePrediction = (city = 'Global City') => {
  const current = generateAQIData(city);
  const aqi = current.aqi;
  
  // Realistic sequence pattern: Moderate -> Low -> High oscillations
  const seed = getSeed(city.toLowerCase());
  const trendBase = realisticRandom(seed, 0, 1) > 0.5 ? 1 : -1;
  const severity = realisticRandom(seed+1, 10, 40);
  
  const hourly = [];
  for(let i=1; i<=6; i++) {
    // Oscillating curve per hour
    hourly.push(Math.max(10, Math.floor(aqi + (Math.sin(i * 0.8) * (severity/2) * trendBase))));
  }

  const daily = [];
  for(let i=1; i<=5; i++) {
    // Oscillating sequence day by day
    daily.push(Math.max(10, Math.floor(aqi + (Math.cos(i * 0.5) * severity * trendBase))));
  }

  return {
    nextHour: { aqi: hourly[0], trend: hourly[0] > aqi ? 'worsening' : 'improving' },
    nextDay: { aqi: daily[0], trend: daily[0] > aqi ? 'worsening' : 'improving' },
    hourlyArray: hourly,
    dailyArray: daily
  };
};

export const getSafetySuggestions = (aqi) => {
  let status, suggestion, routes;
  if (aqi <= 50) {
    status = 'Safe';
    suggestion = 'Perfect day for outdoor activities!';
    routes = 'All routes are clear. Recommended to take scenic paths.';
  } else if (aqi <= 100) {
    status = 'Caution';
    suggestion = 'Acceptable air quality. Sensitive individuals should limit prolonged outdoor exertion.';
    routes = 'Some areas have minor smog. Consider routes with heavy tree cover.';
  } else if (aqi <= 200) {
    status = 'Avoid';
    suggestion = 'Unhealthy. Everyone may begin to experience health effects. Wear a mask if going outside.';
    routes = 'Avoid main highways and industrial zones. Use indoor transit if possible. The simulated safer path runs through residential zones.';
  } else {
    status = 'Danger';
    suggestion = 'Hazardous. Stay indoors with air purifiers on.';
    routes = 'No safe outdoor routes. Travel only if strictly necessary. A simulated path avoids industrial zones entirely.';
  }
  return { status, suggestion, routes };
};

export const getHistory = (city, date) => {
  const seed = getSeed(city.toLowerCase() + date);
  const baseData = generateAQIData(city);
  
  // Apply date seed multiplier for specific dates
  const modifier = realisticRandom(seed, 0.6, 1.4);
  const historicalAQI = Math.floor(baseData.aqi * modifier);
  
  return {
    date: date,
    city: city,
    aqi: historicalAQI,
    metrics: {
      pm25: Math.floor(historicalAQI * 0.5),
      pm10: Math.floor(historicalAQI * 0.8),
      co2: 400 + Math.floor(realisticRandom(seed+1, 0, 100)),
      no2: 20 + Math.floor(realisticRandom(seed+2, 0, 40)),
      so2: 10 + Math.floor(realisticRandom(seed+3, 0, 20)),
      o3: 30 + Math.floor(realisticRandom(seed+4, 0, 50))
    }
  };
};

export const getLeaderboard = () => {
  const hourModifier = new Date().getHours() + new Date().getDate();
  
  const generateList = (citiesList) => {
    const list = citiesList.map(city => {
      const base = generateAQIData(city);
      base.aqi = Math.max(10, Math.floor(base.aqi + (Math.sin(getSeed(city) + hourModifier) * 20)));
      return base;
    });
    list.sort((a, b) => a.aqi - b.aqi);
    return list.map((d, index) => ({ rank: index + 1, city: d.city, aqi: d.aqi }));
  };

  return {
    global: generateList(['Zurich', 'Reykjavik', 'London', 'New York', 'Tokyo', 'Sydney', 'Paris', 'Dubai']),
    india: generateList(['Mumbai', 'Delhi', 'Bengaluru', 'Chennai', 'Kolkata', 'Pune', 'Hyderabad', 'Ahmedabad']),
    state: generateList(['Indore', 'Bhopal', 'Gwalior', 'Jabalpur', 'Ujjain', 'Dewas', 'Sagar', 'Rewa'])
  };
};

export const getUserProfile = () => {
  return {
    username: "EcoWarrior",
    level: 12,
    activity: [
      { date: "2026-03-20", action: "Used public transit", points: +50 },
      { date: "2026-03-19", action: "Completed AQI Quiz", points: +20 }
    ],
    badges: [
      { name: "Air Warrior", progress: 100, earned: true },
      { name: "Eco Pro", progress: 75, earned: false }
    ],
    totalPoints: 1250
  };
};

export const getImages = (aqi, city = '') => {
  const seed = getSeed(city.toLowerCase());
  let type = "good";
  if (aqi > 100) type = "moderate";
  if (aqi > 200) type = "poor";
  
  const imgOptions = {
    good: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1590559899731-a382839cead5?w=1600&auto=format&fit=crop&q=80"
    ],
    moderate: [
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1600&auto=format&fit=crop&q=80"
    ],
    poor: [
      "https://images.unsplash.com/photo-1621255716186-bcebbad04acc?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?w=1600&auto=format&fit=crop&q=80"
    ]
  };

  const pool = imgOptions[type];
  const idx = Math.floor(realisticRandom(seed, 0, pool.length));
  
  return {
    currentEnv: pool[idx],
    historicalList: [
      imgOptions['good'][Math.floor(realisticRandom(seed+1, 0, imgOptions['good'].length))],
      imgOptions['moderate'][Math.floor(realisticRandom(seed+2, 0, imgOptions['moderate'].length))]
    ],
    futureSimulation: type === 'poor' ? imgOptions['poor'][0] : imgOptions['good'][0]
  };
};

export const chatResponse = (message) => {
  const lower = message.toLowerCase();
  
  const isAqi = /aqi|air quality|hawa|pollution|pradushan/i.test(lower);
  const isHealth = /health|safe|advice|mask|swasthya|kya karu|bimar/i.test(lower);
  const isRoute = /route|road|rasta|map|traffic|bahar/i.test(lower);
  const isJoke = /joke|funny|hasao|majak/i.test(lower);

  const isHindi = /hawa|pradushan|swasthya|kya|rasta|kaise|hasao|majak/i.test(lower);
  const isHinglish = /karu|hai|batao|kaisa|bahar/i.test(lower);

  if (isJoke) {
    if (isHindi) return { role: 'ai', text: "Ek ped ne dusre ped se kya kaha? 'Bhai, insaano ne toh saans lena mushkil kar diya hai, chalo oxygen mask kharidte hain!' 😂" };
    if (isHinglish) return { role: 'ai', text: "Ek tree ne dusre tree se kya kaha? 'Bhai, humans ne toh sans lena mushkil kar diya hai, chalo N95 mask kharid lein!' 😄" };
    return { role: 'ai', text: "Why did the cloud date the fog? Because he was so down to earth! ☁️ But seriously, let's keep the air clear!" };
  }

  if (isAqi) {
    if (isHindi) return { role: 'ai', text: "AQI (Air Quality Index) hawa ki safai ka meter hai. 50 se kam matlab hawa mast hai, aur 150 ke upar thodi gadbad hai. Apna khayal rakhein! 🍃" };
    if (isHinglish) return { role: 'ai', text: "AQI matlab Air Quality Index. Ye batata hai ki hawa kitni saaf ya polluted hai. 0-50 bilkul safe aur fresh hota hai! 🌲" };
    return { role: 'ai', text: "AQI stands for Air Quality Index. It measures how polluted the air is from 0 to 500. Under 50 is excellent, basically tree-level fresh! 🌳" };
  }

  if (isHealth) {
    if (isHindi) return { role: 'ai', text: "Agar AQI kharab hai toh apna super-suit (N95 mask) pehenna na bhoolein! Aur ho sake toh ghar par hi pakode khayein. 🏡" };
    if (isHinglish) return { role: 'ai', text: "Kharab air me N95 mask jarur pehne. Ye apka sabse accha dost hai bahar jane ke liye! 😷" };
    return { role: 'ai', text: "When AQI is high, your best friend is an N95 mask! It's best to stay indoors, use an air purifier, and maybe catch up on a good book. 📚" };
  }

  if (isRoute) {
    if (isHindi) return { role: 'ai', text: "Main traffic wale raaste se bachein. Parks ya ped-paudho wale raste chune, waha hawa thodi saans lene layak hoti hai! 🌳" };
    if (isHinglish) return { role: 'ai', text: "Heavy traffic wale routes avoid karein. Parks wale raste choose karna hamesha smart aur safe rahega! 🗺️" };
    return { role: 'ai', text: "Try to steer clear of main highways and industrial zones. Taking routes through parks or residential areas is usually much safer and prettier! 🌲" };
  }

  if (isHindi) return { role: 'ai', text: "Namaste! Main AIR OS ka smart assistant hu. Main aapko pollution aur health se judi jaankari de sakta hu. Puchiye jo puchna hai! 😊" };
  if (isHinglish) return { role: 'ai', text: "Hello! Main AIR OS Assistant hu. Mujhe environment aur hawa ke bare mein kuch bhi puchiye, main help karunga! 👋" };
  return { role: 'ai', text: "Hello there! I'm the AIR OS Assistant! I can help you understand AQI levels, give health advice, or suggest safer routes. How can I help you breathe easier today? 💨" };
};

export const generateFutureData = (city) => {
  const current = generateAQIData(city);
  const seed = getSeed(city.toLowerCase());
  
  const isUtopia = realisticRandom(seed, 0, 1) > 0.5;
  const newAqi = isUtopia ? Math.floor(current.aqi * 0.3) : Math.floor(current.aqi * 2.5);
  
  return {
    scenario: isUtopia ? 'Utopia' : 'Dystopia',
    description: isUtopia ? 'A perfect balance. Open skies, greenery, and clean air.' : 'A suffocating scenario. Extreme pollution, scarce visibility, and harsh conditions.',
    aqi: newAqi,
    images: {
      past: "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?w=1600&auto=format&fit=crop&q=80",
      present: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1600&auto=format&fit=crop&q=80",
      future: isUtopia ? 
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&auto=format&fit=crop&q=80" : 
        "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=1600&auto=format&fit=crop&q=80"
    }
  };
};
