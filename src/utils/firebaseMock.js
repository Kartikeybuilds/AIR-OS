// A robust simulated database and auth engine acting as a Firebase fallback wrapper
const DB_KEY = 'AIR_OS_DB';

export const getDB = () => JSON.parse(localStorage.getItem(DB_KEY)) || { users: {} };
export const saveDB = (db) => localStorage.setItem(DB_KEY, JSON.stringify(db));

const hashPassword = async (password) => {
  const msgBuffer = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

export const authenticateUser = async (identifier, password, isSignup = false, name = "User") => {
  return new Promise(async (resolve, reject) => {
    try {
      const formattedEmail = identifier.toLowerCase().trim();
      const hashedPass = await hashPassword(password);
      
      const db = getDB();
      const uid = formattedEmail; // use formattedEmail directly as key to avoid btoa issues
      
      if (isSignup) {
        if (db.users[uid]) return reject("Identity already registered in system.");
        db.users[uid] = {
          uid, identifier: formattedEmail, name, passHash: hashedPass,
          photo: "https://i.pravatar.cc/250?img=33",
          level: 1, 
          points: 0,
          settings: { alerts: true, gps: true, telemetry: false }
        };
        saveDB(db);
        return resolve(db.users[uid]);
      } else {
        if (!db.users[uid]) return reject("Email not registered");
        if (db.users[uid].passHash !== hashedPass) return reject("Invalid password");
        
        return resolve(db.users[uid]);
      }
    } catch (e) {
      reject("Something went wrong. Please reload.");
    }
  });
};

export const getUserProfile = (uid) => {
  const db = getDB();
  return db.users[uid] || null;
};

export const updateUserProfile = (uid, updates) => {
  const db = getDB();
  if (db.users[uid]) {
    db.users[uid] = { ...db.users[uid], ...updates };
    saveDB(db);
    return db.users[uid];
  }
  return null;
};

export const resetPassword = async (identifier, newPassword) => {
  const db = getDB();
  const formattedEmail = identifier.toLowerCase().trim();
  const uid = formattedEmail;
  if (db.users[uid]) {
    db.users[uid].passHash = await hashPassword(newPassword);
    saveDB(db);
    return true;
  }
  throw new Error("Email not registered");
};
