/* Draws a plain, unbranded handbag. Used for the Bag Finder and for sample cards until real photos go in. */
(function(g){
const C={White:"#f4f1ea",Purple:"#7a3fb5",Green:"#3f8a4e",Yellow:"#eec23a",Gold:"#d2a63c",Silver:"#b4bac6","Many colors":"#e07a3a",Black:"#2b2d38",Brown:"#8a5230",Tan:"#cf9a5c",Red:"#c4122f",Pink:"#e8649a",Blue:"#2f6fb0"};
g.BAG_COLORS=["Black","Brown","Tan","Red","Pink","Blue"];g.BAG_HEX=C;
g.bagSVG=function(shape,color){
 const c=C[color]||C.Tan,s='stroke="#0b1030" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',hw='fill="#f1cd5b" stroke="#0b1030" stroke-width="4"';
 const st=d=>`<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="3" stroke-dasharray="9 8"/>`;
 const strap=(d,w=12)=>`<path d="${d}" fill="none" stroke="#0b1030" stroke-width="${w+8}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
 const shade=d=>`<path d="${d}" fill="#000" opacity=".14"/>`;
 const B={
 Tote:strap("M105 128C105 20 215 20 215 128")+`<path d="M52 118H268L286 306Q287 322 270 322H50Q33 322 34 306Z" fill="${c}" ${s}/>`+shade("M36 284H284L286 306Q287 322 270 322H50Q33 322 34 306Z")+st("M64 132H256L272 308H48Z")+`<circle cx="105" cy="136" r="9" ${hw}/><circle cx="215" cy="136" r="9" ${hw}/>`,
 Shoulder:strap("M58 190C70 10 250 10 262 190",14)+`<path d="M44 176Q160 150 276 176Q298 250 262 300Q160 330 58 300Q22 250 44 176Z" fill="${c}" ${s}/><path d="M42 178Q160 150 278 178Q276 238 160 246Q44 238 42 178Z" fill="${c}" ${s}/>`+shade("M42 178Q160 150 278 178Q276 238 160 246Q44 238 42 178Z")+st("M56 186Q160 162 264 186Q258 228 160 234Q62 228 56 186Z")+`<rect x="144" y="226" width="32" height="34" rx="7" ${hw}/>`,
 Crossbody:strap("M62 172C10 -30 310 -30 258 172",7)+`<rect x="52" y="160" width="216" height="150" rx="26" fill="${c}" ${s}/>`+shade("M52 270H268V284Q268 310 242 310H78Q52 310 52 284Z")+`<path d="M74 194H246" stroke="#0b1030" stroke-width="7" stroke-linecap="round"/><path d="M74 194H246" stroke="#f1cd5b" stroke-width="3" stroke-dasharray="5 5"/>`+st("M80 216H240Q250 216 250 226V280Q250 294 236 294H84Q70 294 70 280V226Q70 216 80 216Z")+`<path d="M244 194l10 34" stroke="#0b1030" stroke-width="9" stroke-linecap="round"/><circle cx="62" cy="170" r="9" ${hw}/><circle cx="258" cy="170" r="9" ${hw}/>`,
 Satchel:strap("M116 134C116 58 204 58 204 134",15)+`<path d="M70 132H250Q284 136 288 176L294 298Q294 318 274 318H46Q26 318 26 298L32 176Q36 136 70 132Z" fill="${c}" ${s}/>`+shade("M26 282H294V298Q294 318 274 318H46Q26 318 26 298Z")+st("M74 146H246Q270 150 274 180L280 296Q280 304 270 304H50Q40 304 40 296L46 180Q50 150 74 146Z")+`<path d="M92 134V214M228 134V214" stroke="#0b1030" stroke-width="22"/><path d="M92 136V212M228 136V212" stroke="${c}" stroke-width="13"/><rect x="78" y="200" width="28" height="24" rx="5" ${hw}/><rect x="214" y="200" width="28" height="24" rx="5" ${hw}/>`};
 return `<svg viewBox="0 0 320 334" role="img" aria-label="Drawing of a ${color.toLowerCase()} ${shape.toLowerCase()} bag">${B[shape]||B.Tote}</svg>`;
};
})(typeof window==="undefined"?globalThis:window);
