// ============================================================
//  COMPLETE CHATBOT FLOW
//  1. Language select
//  2. Main menu → 5 options
//  3. Offers → city → rider id → show offers
//  4. Order issue → 10 sub-options + other
//  5. Account issue → 4 sub-options + other
//  6. Referral issue → collect details → submit
//  7. Joining bonus issue → collect details → submit
// ============================================================

const { getSession, updateSession, resetSession } = require('./sessionManager');
const { getAllCities, getOffersForCity, saveEscalation } = require('./sheetsManager');
const { sendMessage, sendImageMessage } = require('./aiSensyAPI');
const M = require('./messages');

const ADMIN_PHONE = process.env.ADMIN_PHONE || '919876543210';

function detectLanguage(text) {
  if (/[\u0C80-\u0CFF]/.test(text)) return 'kn';
  if (/[\u0900-\u097F]/.test(text)) return 'hi';
  return 'en';
}

function generateRefId() {
  return 'SFX-' + Date.now().toString().slice(-6) + '-' + Math.random().toString(36).slice(2,5).toUpperCase();
}

function getLang(session) {
  return session.language || 'en';
}

// ── MAIN HANDLER ──────────────────────────────────────────────
async function handleMessage(phone, name, text) {
  const input = text.trim();
  const lower = input.toLowerCase();
  const session = getSession(phone, name);
  const lang = getLang(session);

  // ── Global reset ─────────────────────────────────────────
  if (['menu','hi','hello','start','नमस्ते','ನಮಸ್ಕಾರ','हेलो','ಹಲೋ'].includes(lower)) {
    resetSession(phone);
    await sendMessage(phone, M.selectLanguage);
    updateSession(phone, { state: 'LANG_SELECT' });
    return;
  }

  switch (session.state) {

    // ════════════════════════════════════════════════════════
    case 'START':
      await sendMessage(phone, M.selectLanguage);
      updateSession(phone, { state: 'LANG_SELECT' });
      break;

    // ════════════════════════════════════════════════════════
    case 'LANG_SELECT': {
      let l = 'en';
      if (['1','english'].includes(lower)) l = 'en';
      else if (['2','hindi','हिंदी'].includes(lower)) l = 'hi';
      else if (['3','kannada','ಕನ್ನಡ'].includes(lower)) l = 'kn';
      else { await sendMessage(phone, M.selectLanguage); break; }

      updateSession(phone, { language: l, state: 'MAIN_MENU' });
      await sendMessage(phone, M.mainMenu[l](name));
      break;
    }

    // ════════════════════════════════════════════════════════
    case 'MAIN_MENU': {
      if (input === '1') {
        // City Offers
        const cities = await getAllCities();
        updateSession(phone, { state: 'OFFER_ASK_RIDER_ID', data: { cities } });
        await sendMessage(phone, M.askRiderIdForOffer[lang]);

      } else if (input === '2') {
        // Order Issue
        updateSession(phone, { state: 'ORDER_ISSUE_MENU' });
        await sendMessage(phone, M.orderIssueMenu[lang]);

      } else if (input === '3') {
        // Account Issue
        updateSession(phone, { state: 'ACCOUNT_ISSUE_MENU' });
        await sendMessage(phone, M.accountIssueMenu[lang]);

      } else if (input === '4') {
        // Referral Issue
        updateSession(phone, { state: 'JBRB_RIDER_ID', data: { issueType: 'Referral Issue' } });
        await sendMessage(phone, M.jbRbIntro[lang]);

      } else if (input === '5') {
        // Joining Bonus Issue
        updateSession(phone, { state: 'JBRB_RIDER_ID', data: { issueType: 'Joining Bonus Issue' } });
        await sendMessage(phone, M.jbRbIntro[lang]);

      } else {
        await sendMessage(phone, M.mainMenu[lang](name));
      }
      break;
    }

    // ════════════════════════════════════════════════════════
    //  OFFERS FLOW
    // ════════════════════════════════════════════════════════

    case 'OFFER_ASK_RIDER_ID': {
      if (!input || input.length < 2) {
        await sendMessage(phone, M.askRiderIdForOffer[lang]);
        break;
      }
      const cities = session.data?.cities || await getAllCities();
      updateSession(phone, { state: 'OFFER_CITY_SELECT', data: { ...session.data, riderId: input, cities } });
      await sendMessage(phone, M.askCity[lang](cities));
      break;
    }

    case 'OFFER_CITY_SELECT': {
      const cities = session.data?.cities || await getAllCities();
      const num = parseInt(input);
      let selectedCity = null;

      if (!isNaN(num) && num >= 1 && num <= cities.length) {
        selectedCity = cities[num - 1];
      } else {
        selectedCity = cities.find(c => c.toLowerCase() === lower) || null;
      }

      if (!selectedCity) {
        await sendMessage(phone, M.askCity[lang](cities));
        break;
      }

      // Fetch and send offers
      const offers = await getOffersForCity(selectedCity);
      if (!offers.length) {
        await sendMessage(phone, M.noOffers[lang]);
        updateSession(phone, { state: 'MAIN_MENU' });
        break;
      }

      updateSession(phone, { state: 'MAIN_MENU' });

      for (const offer of offers) {
        await delay(1200);
        let msg = offer.message || '';
        if (offer.validity) msg += `\n\n⏰ Valid till: ${offer.validity}`;
        if (offer.imageUrl) {
          await sendImageMessage(phone, offer.imageUrl, msg);
        } else {
          await sendMessage(phone, msg);
        }
      }

      await delay(600);
      await sendMessage(phone, M.offerFooter[lang]);
      break;
    }

    // ════════════════════════════════════════════════════════
    //  ORDER ISSUE FLOW
    // ════════════════════════════════════════════════════════

    case 'ORDER_ISSUE_MENU': {
      const validOptions = ['1','2','3','4','5','6','7','8','9','10'];
      if (!validOptions.includes(input)) {
        await sendMessage(phone, M.invalid[lang]);
        await sendMessage(phone, M.orderIssueMenu[lang]);
        break;
      }

      if (input === '10') {
        // OTHER — ask them to describe
        updateSession(phone, { state: 'ORDER_OTHER_DESCRIBE', data: { issueType: 'Order Issue - Other' } });
        await sendMessage(phone, M.askOtherIssue[lang]);
      } else {
        // Known issue — show solution directly
        const solution = M.orderSolutions[lang]?.[input] || M.orderSolutions['en'][input];
        await sendMessage(phone, solution);

        // Alert admin for payout/incentive/surge issues (need manual review)
        if (['6','7','8'].includes(input)) {
          const issueLabels = { '6':'Wrong Payout', '7':'Incentive Not Received', '8':'Surge Issue' };
          const refId = generateRefId();
          await sendMessage(ADMIN_PHONE, M.adminAlert(
            `Order Issue — ${issueLabels[input]}`,
            { phone, language: lang, issueType: issueLabels[input] },
            refId
          ));
        }

        updateSession(phone, { state: 'MAIN_MENU' });
      }
      break;
    }

    case 'ORDER_OTHER_DESCRIBE': {
      if (!input || input.length < 5) {
        await sendMessage(phone, M.askOtherIssue[lang]);
        break;
      }
      const refId = generateRefId();
      await saveEscalation({ phone, language: lang, issueType: 'Order Issue - Other', issue: input, refId });
      await sendMessage(ADMIN_PHONE, M.adminAlert('Order Issue - Other', { phone, language: lang, issue: input }, refId));
      await sendMessage(phone, M.otherSubmitted[lang](refId));
      updateSession(phone, { state: 'MAIN_MENU' });
      break;
    }

    // ════════════════════════════════════════════════════════
    //  ACCOUNT ISSUE FLOW
    // ════════════════════════════════════════════════════════

    case 'ACCOUNT_ISSUE_MENU': {
      if (!['1','2','3','4'].includes(input)) {
        await sendMessage(phone, M.invalid[lang]);
        await sendMessage(phone, M.accountIssueMenu[lang]);
        break;
      }

      if (input === '4') {
        // OTHER
        updateSession(phone, { state: 'ACCOUNT_OTHER_DESCRIBE', data: { issueType: 'Account Issue - Other' } });
        await sendMessage(phone, M.askOtherIssue[lang]);
      } else {
        const solution = M.accountSolutions[lang]?.[input] || M.accountSolutions['en'][input];
        await sendMessage(phone, solution);

        // Alert admin for suspended/inactive accounts
        if (['1','2'].includes(input)) {
          const labels = { '1':'Account Suspended', '2':'Account Inactive' };
          const refId = generateRefId();
          await sendMessage(ADMIN_PHONE, M.adminAlert(
            `Account Issue — ${labels[input]}`,
            { phone, language: lang, issueType: labels[input] },
            refId
          ));
        }

        updateSession(phone, { state: 'MAIN_MENU' });
      }
      break;
    }

    case 'ACCOUNT_OTHER_DESCRIBE': {
      if (!input || input.length < 5) {
        await sendMessage(phone, M.askOtherIssue[lang]);
        break;
      }
      const refId = generateRefId();
      await saveEscalation({ phone, language: lang, issueType: 'Account Issue - Other', issue: input, refId });
      await sendMessage(ADMIN_PHONE, M.adminAlert('Account Issue - Other', { phone, language: lang, issue: input }, refId));
      await sendMessage(phone, M.otherSubmitted[lang](refId));
      updateSession(phone, { state: 'MAIN_MENU' });
      break;
    }

    // ════════════════════════════════════════════════════════
    //  JB / RB FLOW (Joining Bonus + Referral — same flow)
    // ════════════════════════════════════════════════════════

    case 'JBRB_RIDER_ID': {
      if (!input || input.length < 2) {
        await sendMessage(phone, M.jbRbIntro[lang]);
        break;
      }
      updateSession(phone, { state: 'JBRB_NAME', data: { ...session.data, riderId: input } });
      await sendMessage(phone, M.jbRbAskName[lang]);
      break;
    }

    case 'JBRB_NAME': {
      if (!input || input.length < 2) {
        await sendMessage(phone, M.jbRbAskName[lang]);
        break;
      }
      updateSession(phone, { state: 'JBRB_CITY', data: { ...session.data, name: input } });
      await sendMessage(phone, M.jbRbAskCity[lang]);
      break;
    }

    case 'JBRB_CITY': {
      if (!input || input.length < 2) {
        await sendMessage(phone, M.jbRbAskCity[lang]);
        break;
      }
      const d = { ...session.data, city: input, phone, language: lang };
      const refId = generateRefId();

      // Save to sheet
      await saveEscalation({ ...d, issue: d.issueType, refId });

      // Alert admin
      await sendMessage(ADMIN_PHONE, M.adminAlert(d.issueType, d, refId));

      // Confirm to rider
      await sendMessage(phone, M.jbRbSubmitted[lang](d.name, refId));
      updateSession(phone, { state: 'MAIN_MENU' });
      break;
    }

    // ════════════════════════════════════════════════════════
    default:
      resetSession(phone);
      await sendMessage(phone, M.selectLanguage);
      updateSession(phone, { state: 'LANG_SELECT' });
  }
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

module.exports = { handleMessage };
