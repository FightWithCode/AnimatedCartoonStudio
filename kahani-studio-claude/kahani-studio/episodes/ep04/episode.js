// Episode 04 — "गरीब का अंडरग्राउंड ढाबा" (Gareeb ka underground dhaba) — part 1: the Sarpanch threatens Raju's stall.
// Timed line-by-line to the recorded voice-over (voice/gareen ka underground dhaba - voice_over.mp3, 91.3 s): every line
// carries the start/end measured from the audio (silence detection + speech recognition), so captions, lip-flap and cuts
// follow the real voice. Mux with:  node tools/mux.mjs --ep ep04 --voice <the mp3>
// Backgrounds are the two painted plates in library/backgrounds (scenes chandanpur-dawn, marble-restaurant).
import { Story, END } from '../../engine/script.js';

const voices = {
  n: {},
  raju: { label: 'राजू', color: '#ffe08a' }, seth: { label: 'सेठ', color: '#8ec8ff' },
  sarpanch: { label: 'सरपंच', color: '#ff9a8a' }, lallu: { label: 'लल्लू', color: '#8fe0a8' },
};
const story = new Story({ id: 'ep04', title: 'गरीब का अंडरग्राउंड ढाबा', rig: 3 }, voices);
const birds = { id: 'birds', prop: 'birds', x: 1500, y: 160, z: -9999, n: 5 };

// ---- timing from the voice-over: [start, end] of each spoken line in seconds -------------------------------------------
const A = [null,
  [0.00, 12.25], [12.72, 20.13], [20.50, 26.41], [26.88, 29.45], [29.50, 33.20], [33.30, 45.63], [46.00, 52.60],
  [52.65, 55.68], [55.70, 61.87], [62.29, 70.80], [70.85, 78.77], [79.26, 85.40], [85.88, 90.94]];
const END_T = 91.34;
/** options for line i: exact duration, and a pause that lands the next line on its measured start */
const L = (i, o = {}) => { const [a, b] = A[i], next = i + 1 < A.length ? A[i + 1][0] : END_T; return Object.assign({ dur: +(b - a).toFixed(3), pause: +(next - b).toFixed(3) }, o); };

// ---- set pieces on the village plate (chandanpur-dawn) -------------------------------------------------------------------
const CART = { id: 'cart', prop: 'foodCart', x: 690, y: 812, s: 0.6, menu: 'puri', sign: 'राजू|समोसे छोले', seed: 3 };
const SC = 0.66; // actor scale on the plates
const village = (extra = {}) => Object.assign({ scene: 'chandanpur-dawn', sky: 'day' }, extra);
const stall = (s, id, dy = 30) => { s.act(id, ['hold', 'ladle', -0.5, END, 'R']); s.act(id, ['do', 'stir', -0.5, END, { dy }]); };

// 1 ─ the village at sunrise, Raju and Kaki at their cart (narration, lines 1-2) ────────────────────────────────────────────
story.shot('s1-village', village({ in: 'dip', cam: [968, 540, 1.0], camTo: [900, 560, 1.18], props: [birds, CART],
  cast: { kaki: { x: 560, y: 800, facing: 1, scale: 0.7 }, raju: { x: 940, y: 830, facing: -1, scale: SC } } }), (s) => {
  stall(s, 'kaki'); s.act('raju', ['do', 'idle', 0, END, {}]);
  s.card({ kind: 'title', text: 'गरीब का अंडरग्राउंड ढाबा', sub: 'एक छोटी सी कहानी', size: 96, y: 300 }, 4.2, false);
  s.n('यह कहानी है चंदनपुर गांव की, जहाँ राजू और उसकी बूढ़ी माँ काकी अपनी छोटी सी झोपड़ी के बाहर एक मामूली सा ठेला लगाकर समोसे और छोले-भटूरे बेचा करते थे।', L(1, { look: { raju: 'kaki' } }));
});
story.shot('s2-masala', village({ cam: [800, 610, 1.5], camTo: [830, 610, 1.6], props: [CART],
  cast: { kaki: { x: 560, y: 800 }, raju: { x: 940, y: 830, facing: -1 } } }), (s) => {
  stall(s, 'kaki'); s.act('kaki', ['emote', 0, END, { smile: 0.8 }]); s.act('raju', ['emote', 0, END, { smile: 0.7 }]);
  s.act('raju', ['hold', 'plate', -0.5, END, 'L']); s.act('raju', ['do', 'hold', -0.5, END, { only: 'L' }]);
  s.n('काकी के हाथ के मसालों का स्वाद ऐसा था कि जो एक बार खाता, उंगलियां चाटता रह जाता।', L(2, { look: { raju: 'kaki' } }));
});

// 2 ─ Seth ji loves the chhole-bhature (lines 3-5) ─────────────────────────────────────────────────────────────────────────────
story.shot('s3-seth', village({ cam: [980, 610, 1.4], camTo: [1000, 610, 1.5], props: [CART],
  cast: { kaki: { x: 560, y: 800 }, raju: { x: 940, y: 830, facing: 1 }, seth: { x: 1170, y: 860, facing: -1, scale: 0.72 } } }), (s) => {
  stall(s, 'kaki');
  s.act('seth', ['hold', 'plate', -0.5, END, 'L']);
  s.say('seth', 'अरे वाह राजू! तुम्हारी माँ के हाथ के छोले-भटूरे खाकर तो आत्मा तृप्त हो गई!', L(3, { g: 'explain', emote: { smile: 0.95, browRaise: 0.4 }, to: 'raju' }));
  s.say('seth', 'दो प्लेट और लगा दो भाई, शहर ले जाऊंगा!', L(4, { g: 'explain2', emote: { smile: 0.9 } }));
});
story.shot('s4-raju', village({ cam: [1030, 630, 1.9], camTo: [1020, 630, 2.0], props: [CART],
  cast: { kaki: { x: 560, y: 800 }, raju: { x: 940, y: 830, facing: 1 }, seth: { x: 1170, y: 860, facing: -1 } } }), (s) => {
  stall(s, 'kaki'); s.act('seth', ['hold', 'plate', -0.5, END, 'L']);
  s.say('raju', 'अभी लीजिए सेठ जी! बस दो मिनट में गरमा-गरम तैयार हैं।', L(5, { g: 'namaste', emote: { smile: 1 }, to: 'seth' }));
});

// 3 ─ the Sarpanch fumes in front of his marble restaurant (lines 6-9) ──────────────────────────────────────────────────
const resto = (extra = {}) => Object.assign({ scene: 'marble-restaurant', sky: 'day' }, extra);
story.shot('s5-sarpanch', resto({ in: 'dip', dip: 0.3, cam: [968, 600, 1.2], camTo: [980, 620, 1.55],
  cast: { sarpanch: { x: 820, y: 850, facing: 1, scale: 0.7 }, lallu: { x: 1060, y: 870, facing: -1, scale: 0.68 } } }), (s) => {
  s.say('sarpanch', 'लल्लू! ये क्या तमाशा है? मैंने लाखों रुपये लगाकर गांव के चौराहे पर संगमरमर का रेस्टोरेंट बनवाया, और सारा गांव इस गरीब के टूटे हुए ठेले पर टूट पड़ा है?',
    L(6, { g: 'point', gopts: { angry: true }, emote: { smile: -0.7, brow: -0.9 }, to: 'lallu' }));
});
story.shot('s6-lallu', resto({ cam: [1000, 640, 1.9], camTo: [1020, 640, 2.0],
  cast: { sarpanch: { x: 820, y: 850 }, lallu: { x: 1060, y: 870, facing: -1 } } }), (s) => {
  s.act('sarpanch', ['do', 'hips', 0, END, {}]); s.act('sarpanch', ['emote', 0, END, { smile: -0.6, brow: -0.8 }]);
  s.say('lallu', 'मालिक, सच कहूं तो इनकी जलेबी की खुशबू से मेरे पेट में भी चूहे कबड्डी खेलने लगे हैं।', L(7, { g: 'chest', emote: { smile: 0.4 }, to: 'sarpanch' }));
  s.say('lallu', 'कहो तो दो प्लेट पैक करवा लाऊं?', L(8, { g: 'explain', emote: { smile: 0.8, browRaise: 0.5 } }));
});
story.shot('s7-order', resto({ cam: [850, 640, 1.9], camTo: [840, 640, 2.0],
  cast: { sarpanch: { x: 820, y: 850, facing: 1 }, lallu: { x: 1060, y: 870, facing: -1 } } }), (s) => {
  s.say('sarpanch', 'चुप कर बेवकूफ! पैक करवाने की नहीं, इसका धंधा बंद करवाने की सोच! चल मेरे साथ।',
    L(9, { g: 'angry', gopts: { angry: true }, emote: { smile: -0.8, brow: -1 }, to: 'lallu', react: { lallu: { g: 'worried', emote: { smile: -0.3, browRaise: 0.4, brow: 0.6 } } } }));
});

// 4 ─ confrontation at the stall (lines 10-13) ────────────────────────────────────────────────────────────────────────────────
story.shot('s8-shout', village({ in: 'dip', dip: 0.3, cam: [1300, 620, 1.35], camTo: [1100, 620, 1.5], props: [CART],
  cast: { kaki: { x: 560, y: 800, facing: 1 }, raju: { x: 940, y: 830, facing: 1 }, sarpanch: { x: 1780, y: 860, facing: -1, scale: 0.72 }, lallu: { x: 1900, y: 880, facing: -1, scale: 0.68 } } }), (s) => {
  stall(s, 'kaki');
  s.walk('sarpanch', 3.0, 1250); s.walk('lallu', 3.2, 1400); s.act('raju', ['emote', 0, END, { smile: -0.2, browRaise: 0.5 }]);
  s.say('sarpanch', 'ए राजू! किसकी इजाजत से तूने इस सरकारी सड़क के किनारे अपना ये कबाड़ खड़ा किया है? आज से यहाँ कोई ठेला नहीं लगेगा!',
    L(10, { g: 'point', gopts: { angry: true }, emote: { smile: -0.9, brow: -1 }, to: 'raju' }));
});
story.shot('s9-plea', village({ cam: [1090, 630, 1.7], camTo: [1090, 630, 1.8], props: [CART],
  cast: { kaki: { x: 560, y: 800 }, raju: { x: 940, y: 830, facing: 1 }, sarpanch: { x: 1250, y: 860, facing: -1 }, lallu: { x: 1400, y: 880, facing: -1 } } }), (s) => {
  stall(s, 'kaki'); s.act('sarpanch', ['do', 'hips', 0, END, {}]); s.act('sarpanch', ['emote', 0, END, { smile: -0.8, brow: -1 }]);
  s.say('raju', 'सरपंच जी, यह जमीन तो गांव की बंजर पट्टी है। पिछले पांच साल से हम यहीं ठेला लगाकर दो वक्त की रोटी कमा रहे हैं।',
    L(11, { g: 'open', emote: { smile: -0.6, brow: 0.8 }, to: 'sarpanch' }));
});
story.shot('s10-cry', village({ cam: [980, 640, 2.0], camTo: [970, 640, 2.15], props: [CART],
  cast: { kaki: { x: 560, y: 800 }, raju: { x: 940, y: 830, facing: 1 }, sarpanch: { x: 1250, y: 860, facing: -1 }, lallu: { x: 1400, y: 880, facing: -1 } } }), (s) => {
  stall(s, 'kaki'); s.act('kaki', ['emote', 0, END, { smile: -0.8, brow: 0.9 }]);
  s.say('raju', 'अगर आप इसे हटवा देंगे तो हम माँ-बेटे भूखे मर जाएंगे।', L(12, { g: 'namaste', emote: { smile: -1, brow: 1, eyeOpen: 1.1 }, to: 'sarpanch' }));
});
story.shot('s11-threat', village({ cam: [1230, 640, 1.8], camTo: [1250, 640, 1.95], props: [CART],
  cast: { kaki: { x: 560, y: 800 }, raju: { x: 940, y: 830, facing: 1 }, sarpanch: { x: 1250, y: 860, facing: -1 }, lallu: { x: 1400, y: 880, facing: -1 } } }), (s) => {
  stall(s, 'kaki'); s.act('raju', ['do', 'cry', -0.5, END, {}]); s.act('raju', ['emote', 0, END, { smile: -1, brow: 1 }]);
  s.say('sarpanch', 'मुझे कोई बहाना नहीं सुनना! कल सुबह तक यहाँ से अपना सामान उठा ले, वरना बुलडोजर चलवा दूंगा! समझा?',
    L(13, { g: 'point', gopts: { angry: true }, emote: { smile: -1, brow: -1 }, to: 'raju' }));
});

export default story.build();
