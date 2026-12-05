// Brand assets — the logo lives in Cloudinary (uploaded from her original SVG).
// `e_trim` crops the transparent padding; `e_colorize` makes the white knockout.
const BASE = 'https://res.cloudinary.com/dxngcapcj/image/upload';

export const LOGO_DARK = `${BASE}/e_trim/c_scale,w_800/amp-brand/logo.png`;
export const LOGO_WHITE = `${BASE}/e_trim/c_scale,w_800/co_white,e_colorize:100/amp-brand/logo.png`;

// Her real signature ("Alissa xoxo") and handwritten "Welcome" / tagline —
// bundled locally (trimmed, transparent PNGs) instead of Cloudinary.
import signaturePng from '../assets/brand/signature.png';
import signatureWhitePng from '../assets/brand/signature-white.png';
import handWelcomePng from '../assets/brand/hand-welcome.png';
import handTaglinePng from '../assets/brand/hand-tagline.png';

export const SIGNATURE = signaturePng;
export const SIGNATURE_WHITE = signatureWhitePng;
export const HAND_TAGLINE = handTaglinePng; // "Capturing moments one click at a time"
export const HAND_WELCOME = handWelcomePng; // "Welcome"

// Her other handwriting, still on Cloudinary — phrases extracted the same way.
export const HAND_PERFECT = `${BASE}/amp-brand/hand-perfect.png`; // "Perfect !"
export const HAND_THANKYOU = `${BASE}/amp-brand/hand-thankyou.png`; // "Thank you!"
export const HAND_ILOVEYOU = `${BASE}/amp-brand/hand-iloveyou.png`; // "I love you" (kept for her, unused on site)
