// Lightweight, deterministic keyword-based intent classifier for the
// Smart Reply feature. This runs BEFORE any AI call so we know exactly
// which single reply type to ask the model for, instead of always
// generating three templates (Accepting / Declining / Requesting Accommodation).
//
// Priority order matters when a phrase could match more than one bucket:
//   1. ACCOMMODATION - most specific actionable request (postpone, go online, take leave, etc.)
//   2. DECLINE        - clear negative / can't attend / rejection language
//   3. ACCEPT         - clear positive / confirming / agreement language
//
// If no additional instructions are provided, or none of the buckets match,
// classifyIntent returns null and the caller falls back to the original
// 3-option behavior (so existing functionality without instructions is untouched).

const ACCOMMODATION_KEYWORDS = [
    'postpone', 'reschedul', 'online', 'virtual', 'remote', 'video call',
    'zoom', 'google meet', 'teams call', 'leave', 'extension', 'extend the',
    'extend my', 'special permission', 'alternative arrangement', 'alternate arrangement',
    'different time', 'another time', 'later date', 'work from home', 'wfh',
    'half day', 'shift the meeting', 'move the meeting', 'change the date',
    'change the time', 'flexible timing', 'accommodat', 'different venue',
    'attend remotely', 'join remotely', 'join online', 'attend online',
    'dial in', 'call in', 'reschedule'
];

const DECLINE_KEYWORDS = [
    "can't", 'cant', 'can not', 'cannot', "won't", 'wont', 'will not',
    'not feeling well', 'feeling unwell', 'not well', 'sick', 'ill today',
    'unwell', 'decline', 'declining', 'reject', 'rejecting', 'refuse',
    'refusing', 'unable to attend', 'unable to make it', 'unable to join',
    'unavailable', 'not available', "won't be able", "wont be able",
    'not able to attend', 'not attend', "can't attend", 'cannot attend',
    'not interested', 'not going to', 'no longer able', 'regret to inform',
    "sorry, i can't", 'have to skip', 'will not be attending', 'must decline',
    'not be able to make it', 'unable to come'
];

const ACCEPT_KEYWORDS = [
    'yes,', 'yes i', 'sure', 'sounds good', 'i can attend', 'i will attend',
    "i'm available", 'im available', 'confirm', 'confirmed', 'agree',
    'accept', 'accepting', 'happy to attend', 'glad to attend', 'count me in',
    'will be there', 'looking forward', 'works for me', "i'm in", 'im in',
    'attending', 'i can make it', 'will attend', 'can attend',
    'willing to attend', 'please confirm my attendance', "i'll be there",
    'i will be there', 'gladly accept', 'happy to confirm'
];

function containsAny(text, keywords) {
    return keywords.some((keyword) => text.includes(keyword));
}

/**
 * @param {string} additionalInstructions - free text entered by the user
 * @returns {'accommodation'|'decline'|'accept'|null}
 */
function classifyIntent(additionalInstructions) {
    if (!additionalInstructions || !additionalInstructions.toString().trim()) {
        return null;
    }

    const text = additionalInstructions.toString().toLowerCase();

    if (containsAny(text, ACCOMMODATION_KEYWORDS)) return 'accommodation';
    if (containsAny(text, DECLINE_KEYWORDS)) return 'decline';
    if (containsAny(text, ACCEPT_KEYWORDS)) return 'accept';

    return null;
}

module.exports = { classifyIntent };