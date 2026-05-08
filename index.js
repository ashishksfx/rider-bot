const http = require('http');
const https = require('https');
const { handleMessage } = require('./src/chatFlow');

const PORT = process.env.PORT || 3000;
const GROWTELE_API_KEY = process.env.GROWTELE_API_KEY || '';

async function sendGrowteleMessage(to, message) {
  return new Promise((resolve) => {
    const body = JSON.stringify({
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: to,
      type: 'text',
      text: { preview_url: false, body: message }
    });
    const options = {
      hostname: 'app.growtele.in',
      path: '/api/v1/messages',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROWTELE_API_KEY}`,
        'Content-Length': Buffer.byteLength(body)
      }
    };
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        console.log(`Sent to ${to}: ${res.statusCode} | ${data.substring(0,100)}`);
        resolve({ success: res.statusCode === 200 || res.statusCode === 201 });
      });
    });
    req.on('error', (e) => { console.error('Send error:', e.message); resolve({ success: false }); });
    req.setTimeout(10000, () => { req.destroy(); resolve({ success: false }); });
    req.write(body);
    req.end();
  });
}

const aiSensyAPI = require('./src/aiSensyAPI');
aiSensyAPI.setSendFunction(sendGrowteleMessage);

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'Running', bot: 'Shadowfax Marketplace Bot' }));
    return;
  }
  if (req.method === 'GET' && req.url.startsWith('/webhook')) {
    const url = new URL(req.url, 'http://localhost');
    const challenge = url.searchParams.get('hub.challenge');
    if (challenge) { res.writeHead(200); res.end(challenge); return; }
    res.writeHead(200); res.end('OK');
    return;
  }
  if (req.method === 'POST' && req.url === '/webhook') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      try {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ received: true }));
        const data = JSON.parse(body);
        console.log('Webhook:', JSON.stringify(data).substring(0, 300));
        const messages = data?.entry?.[0]?.changes?.[0]?.value?.messages;
        const contacts = data?.entry?.[0]?.changes?.[0]?.value?.contacts;
        if (!messages?.length) return;
        const msg = messages[0];
        const phone = msg.from;
        const text = msg.text?.body || '';
        const name = contacts?.[0]?.profile?.name || 'Rider';
        if (!phone || !text) return;
        console.log(`MSG ${name} (${phone}): ${text}`);
        await handleMessage(phone, name, text);
      } catch (e) { console.error('Error:', e.message); }
    });
    return;
  }
  res.writeHead(404); res.end('Not found');
});

server.listen(PORT, () => {
  console.log('Shadowfax Marketplace Bot READY on port', PORT);
  console.log('GROWTELE_API_KEY:', process.env.GROWTELE_API_KEY ? 'SET' : 'MISSING');
  console.log('SHEET_ID:', process.env.SHEET_ID ? 'SET' : 'MISSING');
  console.log('ADMIN_PHONE:', process.env.ADMIN_PHONE ? 'SET' : 'MISSING');
});
