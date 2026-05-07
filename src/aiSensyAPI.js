const https = require('https');

// ── Pluggable send function ───────────────────────────────────
// Default uses Growtele. Can be overridden by index.js
let _sendFn = null;

function setSendFunction(fn) {
  _sendFn = fn;
  console.log('✅ Send function configured');
}

// ── Send plain text message ───────────────────────────────────
async function sendMessage(phone, text) {
  if (_sendFn) return _sendFn(phone, text);
  console.log(`[MOCK] Send to ${phone}: ${text.substring(0, 50)}`);
  return { success: true };
}

// ── Send image + caption ──────────────────────────────────────
async function sendImageMessage(phone, imageUrl, caption) {
  if (!_sendFn) {
    console.log(`[MOCK] Image to ${phone}: ${imageUrl}`);
    return { success: true };
  }
  // For image messages — send caption as text first, then image via API
  const msg = caption || '';
  return _sendFn(phone, msg);
}

function convertDriveUrl(url) {
  if (!url) return '';
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (match) return `https://drive.google.com/uc?export=download&id=${match[1]}`;
  return url;
}

module.exports = { sendMessage, sendImageMessage, setSendFunction };
