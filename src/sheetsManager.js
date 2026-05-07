// ============================================================
//  GOOGLE SHEETS — READ OFFERS + WRITE ESCALATIONS
//  Reads offers from your sheet
//  Writes every escalation as a new row automatically
// ============================================================

const https = require('https');

const SHEET_ID = process.env.SHEET_ID || 'YOUR_GOOGLE_SHEET_ID_HERE';

// ── Cache for offers ──────────────────────────────────────────
let offersCache = { data: [], lastFetched: 0 };
const CACHE_TTL = 5 * 60 * 1000;

// ── Fetch tab as CSV ──────────────────────────────────────────
function fetchTab(tabName) {
  return new Promise((resolve) => {
    const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;
    https.get(url, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        try { resolve(parseCSV(data)); }
        catch { resolve([]); }
      });
    }).on('error', () => resolve([]));
  });
}

function parseCSV(text) {
  const lines = text.trim().split('\n');
  if (lines.length < 2) return [];
  const headers = parseCSVLine(lines[0]).map(h => h.replace(/^"|"$/g, '').trim());
  return lines.slice(1).map(line => {
    const vals = parseCSVLine(line);
    const obj = {};
    headers.forEach((h, i) => obj[h] = (vals[i] || '').replace(/^"|"$/g, '').trim());
    return obj;
  }).filter(row => Object.values(row).some(v => v));
}

function parseCSVLine(line) {
  const result = []; let cur = ''; let inQ = false;
  for (const ch of line) {
    if (ch === '"') inQ = !inQ;
    else if (ch === ',' && !inQ) { result.push(cur); cur = ''; }
    else cur += ch;
  }
  result.push(cur);
  return result;
}

// ── Get all unique cities from offers sheet ───────────────────
async function getAllCities() {
  if (Date.now() - offersCache.lastFetched > CACHE_TTL) {
    offersCache.data = await fetchTab('Offers');
    offersCache.lastFetched = Date.now();
  }
  const cities = new Set();
  offersCache.data.forEach(o => {
    const active = (o['Active'] || 'yes').toLowerCase() === 'yes';
    const city = (o['City'] || '').trim();
    if (active && city && city.toLowerCase() !== 'all') {
      cities.add(city);
    }
  });
  return Array.from(cities).sort();
}

// ── Get offers for a city ─────────────────────────────────────
async function getOffersForCity(city) {
  if (Date.now() - offersCache.lastFetched > CACHE_TTL) {
    offersCache.data = await fetchTab('Offers');
    offersCache.lastFetched = Date.now();
  }

  const cityLower = (city || '').toLowerCase();

  return offersCache.data.filter(o => {
    const active = (o['Active'] || 'yes').toLowerCase() === 'yes';
    const offerCity = (o['City'] || 'all').toLowerCase();
    return active && (offerCity === 'all' || offerCity === cityLower);
  }).map(o => ({
    city:     o['City'] || '',
    imageUrl: o['Offer Image URL'] || '',
    message:  o['Offer Message'] || '',
    validity: o['Valid Till'] || ''
  }));
}

// ── Write escalation to Google Sheet ─────────────────────────
// Uses Google Sheets API (requires service account OR Apps Script webhook)
// We use Google Apps Script webhook — FREE, no credentials needed
async function saveEscalation(data) {
  const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL || '';

  if (!APPS_SCRIPT_URL) {
    console.log('⚠️ APPS_SCRIPT_URL not set — escalation not saved to sheet');
    console.log('Escalation data:', JSON.stringify(data));
    return false;
  }

  return new Promise((resolve) => {
    const body = JSON.stringify({
      action: 'addEscalation',
      timestamp: new Date().toISOString(),
      riderName: data.riderName || '',
      riderId: data.riderId || '',
      city: data.city || '',
      phone: data.phone || '',
      orderId: data.orderId || 'N/A',
      issue: data.issue || '',
      language: data.language || 'en',
      status: 'Open'
    });

    const url = new URL(APPS_SCRIPT_URL);
    const options = {
      hostname: url.hostname,
      path: url.pathname + url.search,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body)
      }
    };

    const req = https.request(options, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        console.log('✅ Escalation saved to sheet');
        resolve(true);
      });
    });
    req.on('error', () => { console.error('Sheet write failed'); resolve(false); });
    req.setTimeout(8000, () => { req.destroy(); resolve(false); });
    req.write(body);
    req.end();
  });
}

function forceRefresh() { offersCache.lastFetched = 0; }

module.exports = { getAllCities, getOffersForCity, saveEscalation, forceRefresh };
