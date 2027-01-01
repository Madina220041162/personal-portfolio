const sharp = require("sharp");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1300" viewBox="0 0 500 650"><defs><linearGradient id="a" x2="1" y2=".4"><stop stop-color="#eee"/><stop offset=".5" stop-color="#666"/><stop offset="1"/></linearGradient></defs>
<circle cx="390" cy="155" r="86" fill="#171717"/>
<path fill="url(#a)" d="M218 410 Q230 360 199 350 L147 344 Q124 342 134 310 L126 300 L133 290 L121 284 L127 268 Q90 265 105 246 L137 199 Q124 173 151 120 C226 -41 460 50 395 245 Q383 277 330 313 L365 409Z"/>
<path fill="#111" d="M139 150 C139 43 312 -32 390 104 Q471 230 333 332 Q306 309 291 258 Q323 184 268 227 Q204 177 193 124Z M138 206 L184 211 L155 215Z M127 289 L155 292 L133 294Z M138 189 Q164 175 190 194 L164 187Z"/>
<path fill="#171717" d="M0 650 L31 535 Q40 494 189 428 L199 378 L348 334 L376 413 Q481 461 500 533 V650Z"/>
<path fill="#373737" d="M31 535 L190 429 L107 525 L158 521 L115 650 H0Z M330 435 L384 410 L446 499 L404 486 L471 650 H383Z"/>
<circle cx="284" cy="261" r="13" stroke="#fff" stroke-width="3" fill="none"/>
${Array.from({ length: 20 }, (_, i) => '<path fill="none" stroke="#444" d="M155 134 Q' + (195 + i * 4) + " " + (-44 + i * 8) + ' 389 143"/>').join("")}</svg>`;
sharp(Buffer.from(svg)).webp().toFile("public/images/hero-portrait.webp");
sharp(Buffer.from(svg))
  .flop()
  .extract({ left: 125, top: 0, width: 750, height: 940 })
  .flatten({ background: "#bbb" })
  .webp()
  .toFile("public/images/about.webp");
