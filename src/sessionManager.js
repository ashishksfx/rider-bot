// ============================================================
//  CONVERSATION FLOW MANAGER
//  Tracks every rider's conversation state
//  States: START → MENU → OFFERS/ISSUE → ...
// ============================================================

// In-memory session store (persists while bot is running)
const sessions = {};

// Session structure for each rider
function createSession(phone, name) {
  return {
    phone,
    name: name || 'Rider',
    language: 'en',       // detected language
    state: 'START',       // current conversation state
    data: {},             // collected form data
    lastActive: Date.now()
  };
}

function getSession(phone, name) {
  if (!sessions[phone]) {
    sessions[phone] = createSession(phone, name);
  }
  sessions[phone].lastActive = Date.now();
  return sessions[phone];
}

function updateSession(phone, updates) {
  if (sessions[phone]) {
    Object.assign(sessions[phone], updates);
    sessions[phone].lastActive = Date.now();
  }
}

function resetSession(phone) {
  const name = sessions[phone]?.name;
  const lang = sessions[phone]?.language;
  sessions[phone] = createSession(phone, name);
  sessions[phone].language = lang || 'en';
}

// Clean old sessions (older than 2 hours)
setInterval(() => {
  const twoHoursAgo = Date.now() - 2 * 60 * 60 * 1000;
  for (const phone in sessions) {
    if (sessions[phone].lastActive < twoHoursAgo) {
      delete sessions[phone];
    }
  }
}, 30 * 60 * 1000);

module.exports = { getSession, updateSession, resetSession };
