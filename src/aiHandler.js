const https = require('https');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const MODEL = 'gemini-1.5-flash';

async function getAIReply(userMessage, language, groupType, offers = []) {
  const offersContext = offers.slice(0, 3).map(o =>
    `- ${o.city}: ${o.message || ''}`
  ).join('\n');

  const langRule = {
    hi: 'Reply ONLY in Hindi. Simple conversational Hindi.',
    kn: 'Reply ONLY in Kannada. Simple conversational Kannada.',
    en: 'Reply in simple English.'
  }[language] || 'Reply in English.';

  const prompt = `You are Seema, a friendly WhatsApp assistant for Shadowfax Marketplace.
${offersContext ? `Active offers:\n${offersContext}` : ''}
Rules:
- ${langRule}
- Max 2-3 sentences. Be warm and helpful.
- If asked about offers mention the relevant one
- Never invent order details or policies
- For complaints/refunds say team will help shortly

User message: ${userMessage}`;

  return new Promise((resolve) => {
    const body = JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { maxOutputTokens: 150, temperature: 0.6 }
    });

    const options = {
      hostname: 'generativelanguage.googleapis.com',
      path: `/v1beta/models/${MODEL}:generateContent?key=${GEMINI_API_KEY}`,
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
        try {
          const p = JSON.parse(data);
          const text = p.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          resolve(text || null);
        } catch { resolve(null); }
      });
    });
    req.on('error', () => resolve(null));
    req.setTimeout(8000, () => { req.destroy(); resolve(null); });
    req.write(body);
    req.end();
  });
}

function detectLanguage(text) {
  if (/[\u0C80-\u0CFF]/.test(text)) return 'kn';
  if (/[\u0900-\u097F]/.test(text)) return 'hi';
  return 'en';
}

module.exports = { getAIReply, detectLanguage };
