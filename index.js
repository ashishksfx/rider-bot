const http = require('http');
const { handleMessage } = require('./src/chatFlow');
const { sendMessage } = require('./src/aiSensyAPI');
const { forceRefresh } = require('./src/sheetsManager');

const PORT = process.env.PORT || 3000;
const ADMIN_PHONE = process.env.ADMIN_PHONE || '919876543210';

const server = http.createServer(async (req, res) => {

  // ── Health check ──────────────────────────────────────────
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: '✅ Running',
      bot: 'Shadowfax Rider Bot',
      time: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      sheet: process.env.SHEET_ID ? '✅ Connected' : '❌ Missing SHEET_ID',
      ai: process.env.AISENSY_API_KEY ? '✅ Connected' : '❌ Missing AISENSY_API_KEY'
    }));
    return;
  }

  // ── AiSensy webhook ───────────────────────────────────────
  if (req.method === 'POST' && req.url === '/webhook') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      try {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ received: true }));

        const data = JSON.parse(body);
        const phone = (data.phone || data.waId || data.from || '').replace(/\D/g, '');
        const name  = data.name || data.pushName || data.userName || 'Rider';
        const text  = data.message || data.text?.body || data.body || '';

        if (phone && text) {
          console.log(`📩 ${name} (${phone}): ${text.substring(0, 80)}`);
          await handleMessage(phone, name, text);
        }
      } catch (e) {
        console.error('Webhook error:', e.message);
        res.writeHead(400);
        res.end('Bad request');
      }
    });
    return;
  }

  // ── Admin: force refresh sheet ────────────────────────────
  if (req.method === 'GET' && req.url === '/refresh') {
    forceRefresh();
    res.writeHead(200);
    res.end('Sheet cache cleared ✅');
    return;
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════╗
║        🤖 Rider Support Chatbot — READY          ║
╠══════════════════════════════════════════════════╣
║  Webhook:  http://YOUR_SERVER:${PORT}/webhook        ║
║  Health:   http://YOUR_SERVER:${PORT}/               ║
╠══════════════════════════════════════════════════╣
║  Share this link in your groups:                 ║
║  https://wa.me/YOURNUMBER?text=Hi                ║
╚══════════════════════════════════════════════════╝`);

  console.log('\n📋 Environment check:');
  console.log(`  SHEET_ID:         ${process.env.SHEET_ID        ? '✅ Set' : '❌ Missing'}`);
  console.log(`  AISENSY_API_KEY:  ${process.env.AISENSY_API_KEY ? '✅ Set' : '❌ Missing'}`);
  console.log(`  ADMIN_PHONE:      ${process.env.ADMIN_PHONE     ? '✅ Set' : '❌ Missing'}\n`);
});
