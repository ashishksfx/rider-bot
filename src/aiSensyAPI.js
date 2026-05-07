const https = require('https');

const AISENSY_API_KEY = process.env.AISENSY_API_KEY || 'YOUR_AISENSY_API_KEY';

function sendMessage(phone, text) {
  return new Promise((resolve) => {
    const body = JSON.stringify({
      apiKey: AISENSY_API_KEY,
      campaignName: 'sfx_text_reply',
      destination: phone.replace(/\D/g, ''),
      userName: 'Rider',
      templateParams: [text]
    });
    _post(body, resolve);
  });
}

function sendImageMessage(phone, imageUrl, caption) {
  return new Promise((resolve) => {
    const body = JSON.stringify({
      apiKey: AISENSY_API_KEY,
      campaignName: 'sfx_offer_img_v1',
      destination: phone.replace(/\D/g, ''),
      userName: 'Rider',
      templateParams: [caption || ''],
      media: {
        url: convertDriveUrl(imageUrl),
        filename: 'offer.jpg'
      }
    });
    _post(body, resolve);
  });
}

function _post(body, resolve) {
  const options = {
    hostname: 'backend.aisensy.com',
    path: '/campaign/v2/api',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(body)
    }
  };
  const req = https.request(options, (res) => {
    let data = '';
    res.on('data', c => data += c);
    res.on('end', () => {
      try { resolve({ success: res.statusCode === 200, data: JSON.parse(data) }); }
      catch { resolve({ success: res.statusCode === 200 }); }
    });
  });
  req.on('error', () => resolve({ success: false }));
  req.setTimeout(10000, () => { req.destroy(); resolve({ success: false }); });
  req.write(body);
  req.end();
}

function convertDriveUrl(url) {
  if (!url) return '';
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (match) return `https://drive.google.com/uc?export=download&id=${match[1]}`;
  return url;
}

module.exports = { sendMessage, sendImageMessage };
