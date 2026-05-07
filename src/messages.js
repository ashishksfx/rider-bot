// ============================================================
//  ALL BOT MESSAGES — English, Hindi, Kannada
// ============================================================

const M = {

  // ── Language selection ────────────────────────────────────
  selectLanguage: `🌐 *Welcome to Shadowfax Marketplace Support!*
*Shadowfax मार्केटप्लेस सपोर्ट में आपका स्वागत है!*
*Shadowfax ಮಾರ್ಕೆಟ್‌ಪ್ಲೇಸ್ ಸಪೋರ್ಟ್‌ಗೆ ಸ್ವಾಗತ!*

Please choose your language:
कृपया अपनी भाषा चुनें:
ದಯವಿಟ್ಟು ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ:

1️⃣ English
2️⃣ हिंदी
3️⃣ ಕನ್ನಡ`,

  // ── Greeting + main menu ──────────────────────────────────
  mainMenu: {
    en: (name) => `👋 Hello *${name}*! Welcome to *Shadowfax Marketplace* 🚀

I'm your support assistant. How can I help you today?

Please choose an option:

1️⃣ 🎁 *City Offers*
2️⃣ 📦 *Order Issue*
3️⃣ 👤 *Shadowfax Account Issue*
4️⃣ 🎉 *Referral Issue*
5️⃣ 💰 *Joining Bonus Issue*

_Reply with a number (1-5)_`,

    hi: (name) => `👋 नमस्ते *${name}*! *Shadowfax Marketplace* में आपका स्वागत है 🚀

मैं आपका सपोर्ट असिस्टेंट हूं। आज मैं आपकी कैसे मदद कर सकता हूं?

कृपया एक विकल्प चुनें:

1️⃣ 🎁 *शहर के ऑफर*
2️⃣ 📦 *ऑर्डर की समस्या*
3️⃣ 👤 *Shadowfax अकाउंट समस्या*
4️⃣ 🎉 *रेफरल समस्या*
5️⃣ 💰 *जॉइनिंग बोनस समस्या*

_1 से 5 के बीच नंबर लिखें_`,

    kn: (name) => `👋 ನಮಸ್ಕಾರ *${name}*! *Shadowfax Marketplace* ಗೆ ಸ್ವಾಗತ 🚀

ನಾನು ನಿಮ್ಮ ಸಪೋರ್ಟ್ ಅಸಿಸ್ಟೆಂಟ್. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?

ದಯವಿಟ್ಟು ಆಯ್ಕೆ ಮಾಡಿ:

1️⃣ 🎁 *ನಗರದ ಆಫರ್‌ಗಳು*
2️⃣ 📦 *ಆರ್ಡರ್ ಸಮಸ್ಯೆ*
3️⃣ 👤 *Shadowfax ಅಕೌಂಟ್ ಸಮಸ್ಯೆ*
4️⃣ 🎉 *ರೆಫರಲ್ ಸಮಸ್ಯೆ*
5️⃣ 💰 *ಜಾಯಿನಿಂಗ್ ಬೋನಸ್ ಸಮಸ್ಯೆ*

_1 ರಿಂದ 5 ಸಂಖ್ಯೆ ಟೈಪ್ ಮಾಡಿ_`
  },

  // ── OFFERS ───────────────────────────────────────────────
  askCity: {
    en: (cities) => `🏙️ *Select your city:*\n\n${cities.map((c,i)=>`${i+1}️⃣ ${c}`).join('\n')}\n\n_Reply with the number_`,
    hi: (cities) => `🏙️ *अपना शहर चुनें:*\n\n${cities.map((c,i)=>`${i+1}️⃣ ${c}`).join('\n')}\n\n_नंबर लिखें_`,
    kn: (cities) => `🏙️ *ನಿಮ್ಮ ನಗರ ಆಯ್ಕೆ ಮಾಡಿ:*\n\n${cities.map((c,i)=>`${i+1}️⃣ ${c}`).join('\n')}\n\n_ಸಂಖ್ಯೆ ಟೈಪ್ ಮಾಡಿ_`
  },

  askRiderIdForOffer: {
    en: `🪪 Please enter your *Rider ID*:`,
    hi: `🪪 कृपया अपना *Rider ID* दर्ज करें:`,
    kn: `🪪 ದಯವಿಟ್ಟು ನಿಮ್ಮ *Rider ID* ನಮೂದಿಸಿ:`
  },

  noOffers: {
    en: `😔 No active offers for your city right now.\nCheck back soon!\n\nType *Menu* to go back.`,
    hi: `😔 अभी आपके शहर में कोई ऑफर नहीं है।\nजल्द आएंगे!\n\nवापस जाने के लिए *Menu* लिखें।`,
    kn: `😔 ಈಗ ನಿಮ್ಮ ನಗರದಲ್ಲಿ ಯಾವುದೇ ಆಫರ್ ಇಲ್ಲ.\nಶೀಘ್ರ ಬರಲಿದೆ!\n\nಹಿಂದೆ ಹೋಗಲು *Menu* ಟೈಪ್ ಮಾಡಿ.`
  },

  offerFooter: {
    en: `\n_Type *Menu* to go back to main menu._`,
    hi: `\n_मुख्य मेनू के लिए *Menu* लिखें।_`,
    kn: `\n_ಮುಖ್ಯ ಮೆನುಗೆ *Menu* ಟೈಪ್ ಮಾಡಿ._`
  },

  // ── ORDER ISSUE MENU ──────────────────────────────────────
  orderIssueMenu: {
    en: `📦 *Order Issue — Select your problem:*

1️⃣ Less orders
2️⃣ Customer doesn't receive OTP
3️⃣ Seller doesn't receive OTP
4️⃣ Order not available in store
5️⃣ Wrong location
6️⃣ Wrong payout
7️⃣ Incentive not received
8️⃣ Surge not received / Wrong surge
9️⃣ Order not refreshed
🔟 Other (explain your issue)

_Reply with a number (1-10)_`,

    hi: `📦 *ऑर्डर समस्या — अपनी समस्या चुनें:*

1️⃣ कम ऑर्डर
2️⃣ कस्टमर को OTP नहीं मिला
3️⃣ सेलर को OTP नहीं मिला
4️⃣ स्टोर में ऑर्डर उपलब्ध नहीं
5️⃣ गलत लोकेशन
6️⃣ गलत भुगतान
7️⃣ इंसेंटिव नहीं मिला
8️⃣ सर्ज नहीं मिला / गलत सर्ज
9️⃣ ऑर्डर रिफ्रेश नहीं हुआ
🔟 अन्य (अपनी समस्या बताएं)

_1 से 10 के बीच नंबर लिखें_`,

    kn: `📦 *ಆರ್ಡರ್ ಸಮಸ್ಯೆ — ನಿಮ್ಮ ಸಮಸ್ಯೆ ಆಯ್ಕೆ ಮಾಡಿ:*

1️⃣ ಕಡಿಮೆ ಆರ್ಡರ್‌ಗಳು
2️⃣ ಗ್ರಾಹಕರಿಗೆ OTP ಬರುತ್ತಿಲ್ಲ
3️⃣ ಮಾರಾಟಗಾರರಿಗೆ OTP ಬರುತ್ತಿಲ್ಲ
4️⃣ ಅಂಗಡಿಯಲ್ಲಿ ಆರ್ಡರ್ ಲಭ್ಯವಿಲ್ಲ
5️⃣ ತಪ್ಪು ಸ್ಥಳ
6️⃣ ತಪ್ಪು ಪಾವತಿ
7️⃣ ಇನ್ಸೆಂಟಿವ್ ಸಿಕ್ಕಿಲ್ಲ
8️⃣ ಸರ್ಜ್ ಸಿಕ್ಕಿಲ್ಲ / ತಪ್ಪು ಸರ್ಜ್
9️⃣ ಆರ್ಡರ್ ರಿಫ್ರೆಶ್ ಆಗಿಲ್ಲ
🔟 ಇತರ (ನಿಮ್ಮ ಸಮಸ್ಯೆ ವಿವರಿಸಿ)

_1 ರಿಂದ 10 ಸಂಖ್ಯೆ ಟೈಪ್ ಮಾಡಿ_`
  },

  // Order solutions — shown directly to rider
  orderSolutions: {
    en: {
      '1': `📋 *Less Orders — What to do:*\n\n• Keep app updated to latest version\n• Keep availability turned ON\n• Stay in high-demand areas during peak hours (10am–2pm, 6pm–9pm)\n• Enable location services\n\nIf problem persists our team will check.\n\n_Type *Menu* to go back_`,
      '2': `📋 *Customer OTP Issue:*\n\n• Ask customer to check SMS inbox and spam folder\n• Check if DND is enabled on customer number\n• Ask customer to restart phone and try again\n• Wait 2–3 min and request OTP again\n\n_Type *Menu* to go back_`,
      '3': `📋 *Seller OTP Issue:*\n\n• Ask seller to check SMS inbox\n• Confirm seller's registered number is correct\n• Wait 2–3 min and request OTP again\n\n_Type *Menu* to go back_`,
      '4': `📋 *Order Not Available in Store:*\n\n• Click "Item not available" in your app\n• Order will be auto-cancelled\n• You will receive pickup attempt payment\n\n_Type *Menu* to go back_`,
      '5': `📋 *Wrong Location:*\n\n• Use navigation in Shadowfax app\n• Call customer to confirm address\n• Mark location issue in app\n• Take a screenshot for reference\n\nOur team will review payout.\n\n_Type *Menu* to go back_`,
      '6': `📋 *Wrong Payout:*\n\n• Check payout in app under "Earnings"\n• Allow 24–48 hours for payout to reflect\n• If wrong after 48 hours our team will check\n\n_Type *Menu* to go back_`,
      '7': `📋 *Incentive Not Received:*\n\n• Incentives are credited within 24–48 hours\n• Check "Earnings" section in app\n• Confirm all required deliveries were completed\n• Incentives reset every Monday\n\nIf not credited after 48 hours our team will check.\n\n_Type *Menu* to go back_`,
      '8': `📋 *Surge Not Received / Wrong Surge:*\n\n• Surge is applied automatically based on your zone\n• Check zone before accepting order\n• Allow 24 hours for surge to reflect in earnings\n\nOur team will review your case.\n\n_Type *Menu* to go back_`,
      '9': `📋 *Order Not Refreshed — Quick fixes:*\n\n• Close app completely and reopen\n• Check internet connection\n• Clear app cache: Settings → Apps → Shadowfax → Clear Cache\n• Restart your phone\n• Update app to latest version\n\n_Type *Menu* to go back_`,
    },
    hi: {
      '1': `📋 *कम ऑर्डर:*\n\n• ऐप अपडेट रखें\n• उपलब्धता ON रखें\n• पीक आवर्स में हाई-डिमांड एरिया में रहें\n• लोकेशन सर्विस चालू रखें\n\n_वापस जाने के लिए *Menu* लिखें_`,
      '2': `📋 *कस्टमर OTP नहीं मिला:*\n\n• SMS इनबॉक्स और स्पैम चेक करें\n• DND बंद करें\n• फोन रीस्टार्ट करें\n• 2–3 मिनट बाद OTP मांगें\n\n_वापस जाने के लिए *Menu* लिखें_`,
      '3': `📋 *सेलर OTP नहीं मिला:*\n\n• SMS इनबॉक्स चेक करें\n• रजिस्टर्ड नंबर कन्फर्म करें\n• 2–3 मिनट बाद OTP मांगें\n\n_वापस जाने के लिए *Menu* लिखें_`,
      '4': `📋 *स्टोर में ऑर्डर नहीं:*\n\n• ऐप में "Item not available" क्लिक करें\n• ऑर्डर ऑटो-कैंसिल होगा\n• पिकअप अटेम्प्ट पेमेंट मिलेगा\n\n_वापस जाने के लिए *Menu* लिखें_`,
      '5': `📋 *गलत लोकेशन:*\n\n• ऐप नेविगेशन उपयोग करें\n• कस्टमर को कॉल करें\n• ऐप में इशू मार्क करें\n\nटीम पेआउट रिव्यू करेगी।\n\n_वापस जाने के लिए *Menu* लिखें_`,
      '6': `📋 *गलत पेआउट:*\n\n• ऐप में "Earnings" चेक करें\n• 24–48 घंटे प्रतीक्षा करें\n• टीम चेक करेगी\n\n_वापस जाने के लिए *Menu* लिखें_`,
      '7': `📋 *इंसेंटिव नहीं मिला:*\n\n• 24–48 घंटे में क्रेडिट होता है\n• "Earnings" चेक करें\n• हर सोमवार रीसेट होता है\n\n_वापस जाने के लिए *Menu* लिखें_`,
      '8': `📋 *सर्ज नहीं मिला:*\n\n• जोन आधारित सर्ज ऑटो अप्लाई होता है\n• ऑर्डर से पहले जोन चेक करें\n• 24 घंटे बाद Earnings में दिखेगा\n\n_वापस जाने के लिए *Menu* लिखें_`,
      '9': `📋 *ऑर्डर रिफ्रेश नहीं हुआ:*\n\n• ऐप बंद करके खोलें\n• इंटरनेट चेक करें\n• Cache साफ करें\n• फोन रीस्टार्ट करें\n\n_वापस जाने के लिए *Menu* लिखें_`,
    },
    kn: {
      '1': `📋 *ಕಡಿಮೆ ಆರ್ಡರ್‌ಗಳು:*\n\n• ಆ್ಯಪ್ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ\n• ಲಭ್ಯತೆ ON ಇರಲಿ\n• ಪೀಕ್ ಸಮಯದಲ್ಲಿ ಹೈ-ಡಿಮಾಂಡ್ ಪ್ರದೇಶದಲ್ಲಿರಿ\n\n_ಹಿಂದೆ ಹೋಗಲು *Menu* ಟೈಪ್ ಮಾಡಿ_`,
      '2': `📋 *ಗ್ರಾಹಕ OTP ಬರುತ್ತಿಲ್ಲ:*\n\n• SMS ಇನ್‌ಬಾಕ್ಸ್ ಪರಿಶೀಲಿಸಿ\n• DND ಆಫ್ ಮಾಡಿ\n• 2–3 ನಿಮಿಷ ಕಾದು ಮತ್ತೆ OTP ಕೇಳಿ\n\n_ಹಿಂದೆ ಹೋಗಲು *Menu* ಟೈಪ್ ಮಾಡಿ_`,
      '3': `📋 *ಮಾರಾಟಗಾರ OTP ಬರುತ್ತಿಲ್ಲ:*\n\n• SMS ಇನ್‌ಬಾಕ್ಸ್ ಪರಿಶೀಲಿಸಿ\n• ನೋಂದಾಯಿತ ಸಂಖ್ಯೆ ಖಚಿತಪಡಿಸಿ\n• 2–3 ನಿಮಿಷ ಕಾದು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ\n\n_ಹಿಂದೆ ಹೋಗಲು *Menu* ಟೈಪ್ ಮಾಡಿ_`,
      '4': `📋 *ಅಂಗಡಿಯಲ್ಲಿ ಆರ್ಡರ್ ಇಲ್ಲ:*\n\n• ಆ್ಯಪ್‌ನಲ್ಲಿ "Item not available" ಕ್ಲಿಕ್ ಮಾಡಿ\n• ಆರ್ಡರ್ ಸ್ವಯಂ ರದ್ದಾಗುತ್ತದೆ\n• ಪಿಕಪ್ ಅಟೆಂಪ್ಟ್ ಪೇಮೆಂಟ್ ಸಿಗುತ್ತದೆ\n\n_ಹಿಂದೆ ಹೋಗಲು *Menu* ಟೈಪ್ ಮಾಡಿ_`,
      '5': `📋 *ತಪ್ಪು ಸ್ಥಳ:*\n\n• ಆ್ಯಪ್ ನ್ಯಾವಿಗೇಷನ್ ಬಳಸಿ\n• ಗ್ರಾಹಕರಿಗೆ ಕರೆ ಮಾಡಿ\n• ಆ್ಯಪ್‌ನಲ್ಲಿ ಗುರುತಿಸಿ\n\n_ಹಿಂದೆ ಹೋಗಲು *Menu* ಟೈಪ್ ಮಾಡಿ_`,
      '6': `📋 *ತಪ್ಪು ಪಾವತಿ:*\n\n• "Earnings" ಪರಿಶೀಲಿಸಿ\n• 24–48 ಗಂಟೆ ನಿರೀಕ್ಷಿಸಿ\n\n_ಹಿಂದೆ ಹೋಗಲು *Menu* ಟೈಪ್ ಮಾಡಿ_`,
      '7': `📋 *ಇನ್ಸೆಂಟಿವ್ ಸಿಕ್ಕಿಲ್ಲ:*\n\n• 24–48 ಗಂಟೆಯಲ್ಲಿ ಕ್ರೆಡಿಟ್ ಆಗುತ್ತದೆ\n• "Earnings" ಪರಿಶೀಲಿಸಿ\n\n_ಹಿಂದೆ ಹೋಗಲು *Menu* ಟೈಪ್ ಮಾಡಿ_`,
      '8': `📋 *ಸರ್ಜ್ ಸಿಕ್ಕಿಲ್ಲ:*\n\n• ಜೋನ್ ಆಧಾರಿತ ಸ್ವಯಂ ಅನ್ವಯಿಸುತ್ತದೆ\n• 24 ಗಂಟೆ ನಿರೀಕ್ಷಿಸಿ\n\n_ಹಿಂದೆ ಹೋಗಲು *Menu* ಟೈಪ್ ಮಾಡಿ_`,
      '9': `📋 *ಆರ್ಡರ್ ರಿಫ್ರೆಶ್ ಆಗಿಲ್ಲ:*\n\n• ಆ್ಯಪ್ ಮುಚ್ಚಿ ಮತ್ತೆ ತೆರೆಯಿರಿ\n• ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ\n• Cache ತೆರವುಗೊಳಿಸಿ\n• ಫೋನ್ ರೀಸ್ಟಾರ್ಟ್ ಮಾಡಿ\n\n_ಹಿಂದೆ ಹೋಗಲು *Menu* ಟೈಪ್ ಮಾಡಿ_`,
    }
  },

  askOtherIssue: {
    en: `✍️ Please *describe your issue* in detail:`,
    hi: `✍️ कृपया अपनी *समस्या विस्तार से* बताएं:`,
    kn: `✍️ ದಯವಿಟ್ಟು ನಿಮ್ಮ *ಸಮಸ್ಯೆಯನ್ನು ವಿವರವಾಗಿ* ತಿಳಿಸಿ:`
  },

  // ── ACCOUNT ISSUE MENU ────────────────────────────────────
  accountIssueMenu: {
    en: `👤 *Account Issue — Select your problem:*

1️⃣ Account suspended
2️⃣ Account inactive
3️⃣ KYC pending
4️⃣ Other (explain your issue)

_Reply with a number (1-4)_`,

    hi: `👤 *अकाउंट समस्या — अपनी समस्या चुनें:*

1️⃣ अकाउंट सस्पेंड
2️⃣ अकाउंट इनएक्टिव
3️⃣ KYC पेंडिंग
4️⃣ अन्य (समस्या बताएं)

_1 से 4 के बीच नंबर लिखें_`,

    kn: `👤 *ಅಕೌಂಟ್ ಸಮಸ್ಯೆ — ಆಯ್ಕೆ ಮಾಡಿ:*

1️⃣ ಅಕೌಂಟ್ ಸಸ್ಪೆಂಡ್
2️⃣ ಅಕೌಂಟ್ ನಿಷ್ಕ್ರಿಯ
3️⃣ KYC ಬಾಕಿ
4️⃣ ಇತರ (ಸಮಸ್ಯೆ ವಿವರಿಸಿ)

_1 ರಿಂದ 4 ಸಂಖ್ಯೆ ಟೈಪ್ ಮಾಡಿ_`
  },

  accountSolutions: {
    en: {
      '1': `📋 *Account Suspended:*\n\n• Suspensions happen due to policy violations or low ratings\n• Check your email for suspension reason from Shadowfax\n• Ensure all documents are valid\n• Do NOT create a duplicate account\n• Our team will review within 24–48 hours\n\nOur team has been notified.\n\n_Type *Menu* to go back_`,
      '2': `📋 *Account Inactive:*\n\n• Log out and log back in\n• Complete any pending KYC\n• Verify your phone number\n• Update app to latest version\n• If inactive 30+ days, team will reactivate manually\n\nOur team will contact you within 24 hours.\n\n_Type *Menu* to go back_`,
      '3': `📋 *KYC Pending — Documents needed:*\n\n• Aadhaar Card (front + back)\n• PAN Card\n• Bank account details\n• Driving License\n• Vehicle RC (if applicable)\n• Profile photo\n\nUpload in app: Profile → KYC\nApproval takes 24–48 hours.\n\n_Type *Menu* to go back_`,
    },
    hi: {
      '1': `📋 *अकाउंट सस्पेंड:*\n\n• पॉलिसी उल्लंघन या कम रेटिंग से होता है\n• Shadowfax ईमेल में कारण चेक करें\n• डुप्लीकेट अकाउंट न बनाएं\n• 24–48 घंटे में टीम रिव्यू करेगी\n\n_वापस जाने के लिए *Menu* लिखें_`,
      '2': `📋 *अकाउंट इनएक्टिव:*\n\n• लॉगआउट करके वापस लॉगिन करें\n• KYC पूरा करें\n• फोन नंबर वेरिफाई करें\n\n24 घंटे में टीम संपर्क करेगी।\n\n_वापस जाने के लिए *Menu* लिखें_`,
      '3': `📋 *KYC पेंडिंग:*\n\n• आधार, PAN, बैंक, लाइसेंस, RC, फोटो\n• Profile → KYC में अपलोड करें\n• 24–48 घंटे में अप्रूव होगा\n\n_वापस जाने के लिए *Menu* लिखें_`,
    },
    kn: {
      '1': `📋 *ಅಕೌಂಟ್ ಸಸ್ಪೆಂಡ್:*\n\n• ನೀತಿ ಉಲ್ಲಂಘನೆ ಅಥವಾ ಕಡಿಮೆ ರೇಟಿಂಗ್\n• ಇಮೇಲ್‌ನಲ್ಲಿ ಕಾರಣ ನೋಡಿ\n• ಡುಪ್ಲಿಕೇಟ್ ಅಕೌಂಟ್ ಮಾಡಬೇಡಿ\n• 24–48 ಗಂಟೆಯಲ್ಲಿ ತಂಡ ಪರಿಶೀಲಿಸುತ್ತದೆ\n\n_ಹಿಂದೆ ಹೋಗಲು *Menu* ಟೈಪ್ ಮಾಡಿ_`,
      '2': `📋 *ಅಕೌಂಟ್ ನಿಷ್ಕ್ರಿಯ:*\n\n• ಲಾಗ್‌ಔಟ್ ಮಾಡಿ ಮತ್ತೆ ಲಾಗಿನ್ ಮಾಡಿ\n• KYC ಪೂರ್ಣಗೊಳಿಸಿ\n\n24 ಗಂಟೆಯಲ್ಲಿ ತಂಡ ಸಂಪರ್ಕಿಸುತ್ತದೆ.\n\n_ಹಿಂದೆ ಹೋಗಲು *Menu* ಟೈಪ್ ಮಾಡಿ_`,
      '3': `📋 *KYC ಬಾಕಿ:*\n\n• ಆಧಾರ್, PAN, ಬ್ಯಾಂಕ್, ಲೈಸೆನ್ಸ್, RC, ಫೋಟೋ\n• Profile → KYC ನಲ್ಲಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ\n• 24–48 ಗಂಟೆಯಲ್ಲಿ ಅನುಮೋದನೆ\n\n_ಹಿಂದೆ ಹೋಗಲು *Menu* ಟೈಪ್ ಮಾಡಿ_`,
    }
  },

  // ── JB / RB ISSUE ─────────────────────────────────────────
  jbRbIntro: {
    en: `💰 *Joining Bonus / Referral Issue*\n\nPlease share your details and our team will contact you with a resolution shortly.\n\nStep 1/3 — Enter your *Rider ID*:`,
    hi: `💰 *जॉइनिंग बोनस / रेफरल समस्या*\n\nअपनी जानकारी दें, हमारी टीम जल्द समाधान के साथ संपर्क करेगी।\n\nचरण 1/3 — अपना *Rider ID* दर्ज करें:`,
    kn: `💰 *ಜಾಯಿನಿಂಗ್ ಬೋನಸ್ / ರೆಫರಲ್ ಸಮಸ್ಯೆ*\n\nನಿಮ್ಮ ವಿವರಗಳನ್ನು ನೀಡಿ, ನಮ್ಮ ತಂಡ ಶೀಘ್ರ ಸಂಪರ್ಕಿಸುತ್ತದೆ.\n\nಹಂತ 1/3 — ನಿಮ್ಮ *Rider ID* ನಮೂದಿಸಿ:`
  },

  jbRbAskName: {
    en: `Step 2/3 — Enter your *Full Name*:`,
    hi: `चरण 2/3 — अपना *पूरा नाम* दर्ज करें:`,
    kn: `ಹಂತ 2/3 — ನಿಮ್ಮ *ಪೂರ್ಣ ಹೆಸರು* ನಮೂದಿಸಿ:`
  },

  jbRbAskCity: {
    en: `Step 3/3 — Enter your *City*:`,
    hi: `चरण 3/3 — अपना *शहर* दर्ज करें:`,
    kn: `ಹಂತ 3/3 — ನಿಮ್ಮ *ನಗರ* ನಮೂದಿಸಿ:`
  },

  jbRbSubmitted: {
    en: (name, refId) => `✅ *Thank you, ${name}!*\n\n🎫 Reference ID: *${refId}*\n\nOur team will review your *Joining Bonus / Referral* issue and contact you within *24–48 hours* with a resolution.\n\nKeep this Reference ID for follow-up.\n\nType *Menu* to go back.`,
    hi: (name, refId) => `✅ *धन्यवाद, ${name}!*\n\n🎫 Reference ID: *${refId}*\n\nहमारी टीम आपकी समस्या की जांच करेगी और *24–48 घंटे* में समाधान के साथ संपर्क करेगी।\n\nवापस जाने के लिए *Menu* लिखें।`,
    kn: (name, refId) => `✅ *ಧನ್ಯವಾದ, ${name}!*\n\n🎫 Reference ID: *${refId}*\n\nನಮ್ಮ ತಂಡ *24–48 ಗಂಟೆ*ಯಲ್ಲಿ ಸಂಪರ್ಕಿಸುತ್ತದೆ.\n\nಮುಖ್ಯ ಮೆನುಗೆ *Menu* ಟೈಪ್ ಮಾಡಿ.`
  },

  otherSubmitted: {
    en: (refId) => `✅ *Issue received!*\n\n🎫 Reference ID: *${refId}*\n\nOur team will review and contact you within *24–48 hours*.\n\nType *Menu* to go back.`,
    hi: (refId) => `✅ *समस्या प्राप्त हुई!*\n\n🎫 Reference ID: *${refId}*\n\nटीम *24–48 घंटे* में संपर्क करेगी।\n\nवापस जाने के लिए *Menu* लिखें।`,
    kn: (refId) => `✅ *ಸಮಸ್ಯೆ ಸ್ವೀಕರಿಸಲಾಗಿದೆ!*\n\n🎫 Reference ID: *${refId}*\n\nತಂಡ *24–48 ಗಂಟೆ*ಯಲ್ಲಿ ಸಂಪರ್ಕಿಸುತ್ತದೆ.\n\nಮುಖ್ಯ ಮೆನುಗೆ *Menu* ಟೈಪ್ ಮಾಡಿ.`
  },

  adminAlert: (type, data, refId) =>
`🚨 *NEW ESCALATION*
━━━━━━━━━━━━━━━━━━━━
🎫 Ref: *${refId}*
📂 Type: *${type}*
⏰ ${new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})}
━━━━━━━━━━━━━━━━━━━━
👤 Rider ID: ${data.riderId||'N/A'}
📛 Name: ${data.name||'N/A'}
🏙️ City: ${data.city||'N/A'}
📱 Phone: +${data.phone}
🌐 Language: ${(data.language||'en').toUpperCase()}
━━━━━━━━━━━━━━━━━━━━
❗ Issue: ${data.issue||data.issueType||'N/A'}
━━━━━━━━━━━━━━━━━━━━
Reply: *!reply ${data.phone} your message*`,

  invalid: {
    en: `❌ Please reply with a valid number from the options shown.`,
    hi: `❌ कृपया दिए गए विकल्पों में से सही नंबर दर्ज करें।`,
    kn: `❌ ದಯವಿಟ್ಟು ತೋರಿಸಿದ ಆಯ್ಕೆಗಳಿಂದ ಸರಿಯಾದ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.`
  }
};

module.exports = M;
