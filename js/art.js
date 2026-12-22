/* Haus of Makers illustrations: each returns an SVG string (viewBox 400x300).
   Any element with data-art="name" (and optional data-bg) gets filled on load. */
{
// ---------- illustrations (viewBox 400x300) ----------
const sh=(x,y,w)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="10" fill="#000" opacity=".16"/>`;
const I=window.HOM_ART={
printer:(bg='#f26419')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/><rect y="232" width="400" height="68" fill="#000" opacity=".12"/>${sh(200,262,140)}
<rect x="88" y="40" width="224" height="222" rx="6" fill="#2b2b29"/><rect x="88" y="40" width="12" height="222" fill="#3d3d3a"/><rect x="104" y="56" width="192" height="182" fill="#151514"/>
<rect x="104" y="56" width="192" height="182" fill="url(#gl)" opacity=".35"/><defs><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<rect x="110" y="88" width="180" height="8" fill="#9a9a95"/><rect x="176" y="80" width="40" height="34" rx="3" fill="#e6e5df"/><rect x="176" y="80" width="40" height="8" fill="#fff"/><path d="M190 114h12l-6 10z" fill="#c9c8c2"/>
<rect x="122" y="214" width="156" height="10" fill="#c9c8c2"/><rect x="122" y="214" width="156" height="3" fill="#fff"/>
${[0,1,2,3,4,5,6,7,8].map(i=>`<rect x="${178-Math.sin(i/2.5)*8}" y="${206-i*9}" width="${44+Math.sin(i/2.5)*16}" height="8" rx="3" fill="#f7864a"/><rect x="${178-Math.sin(i/2.5)*8}" y="${206-i*9}" width="${44+Math.sin(i/2.5)*16}" height="2.5" fill="#fbbf95"/>`).join('')}
<circle cx="336" cy="120" r="44" fill="#e9e6dd"/><circle cx="336" cy="120" r="34" fill="#f7864a"/><circle cx="336" cy="120" r="12" fill="#e9e6dd"/><circle cx="336" cy="120" r="5" fill="#2b2b29"/><path d="M300 140 Q250 60 216 84" stroke="#f7864a" stroke-width="3" fill="none"/>
<rect x="120" y="248" width="60" height="6" rx="2" fill="#5a5a55"/></svg>`,
laser:(bg='#8fb4cc')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/><rect y="220" width="400" height="80" fill="#000" opacity=".1"/>${sh(200,250,170)}
<path d="M40 150h320v90H40z" fill="#e8e7e1"/><path d="M40 150h320v10H40z" fill="#fff"/><rect x="40" y="226" width="320" height="14" fill="#c4c3bc"/>
<path d="M56 150 L84 70 h232 l28 80z" fill="#f26419" opacity=".72"/><path d="M84 70h232l4 10H82z" fill="#fde0c8" opacity=".9"/>
<path d="M70 150h260l-14-40H84z" fill="#2b2b29"/>${Array.from({length:22},(_,i)=>`<line x1="${92+i*10.6}" y1="112" x2="${82+i*11.4}" y2="148" stroke="#4a4a46" stroke-width="1.2"/>`).join('')}
<rect x="150" y="120" width="96" height="22" fill="#d8c3a0"/><circle cx="178" cy="131" r="6" fill="#2b2b29"/><rect x="200" y="126" width="30" height="10" fill="#2b2b29"/>
<rect x="196" y="78" width="18" height="18" fill="#3a3a37"/><line x1="205" y1="96" x2="214" y2="130" stroke="#ff2a2a" stroke-width="2.5"/><circle cx="214" cy="131" r="4" fill="#fff"/>
<rect x="290" y="186" width="52" height="24" rx="2" fill="#2b2b29"/><circle cx="302" cy="198" r="5" fill="#f26419"/><rect x="314" y="193" width="22" height="10" fill="#8fb4cc"/></svg>`,
pegboard:(bg='#d8cbb3')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/>
<rect x="30" y="20" width="340" height="200" fill="#c4a77a"/>${Array.from({length:17*10},(_,k)=>`<circle cx="${45+(k%17)*19}" cy="${32+Math.floor(k/17)*19.5}" r="2" fill="#8a6f47"/>`).join('')}
<rect x="66" y="44" width="10" height="110" rx="3" fill="#7a4f2a"/><rect x="50" y="40" width="42" height="18" rx="3" fill="#2b2b29"/>
<path d="M130 50 l12 0 l4 70 l-20 0z" fill="#f26419"/><rect x="128" y="118" width="22" height="40" rx="4" fill="#2b2b29"/>
<path d="M190 46 q-14 40 -4 100 h10 q-6 -50 6 -100z" fill="#55554f"/><path d="M220 46 q14 40 4 100 h-10 q6 -50 -6 -100z" fill="#6c6c66"/><circle cx="205" cy="60" r="7" fill="#33332f"/>
<rect x="262" y="40" width="12" height="120" fill="#a0a09a"/><path d="M256 40h24v22h-24z" fill="#a0a09a"/><path d="M262 48h12v8h-12z" fill="#c4a77a"/>
<rect x="306" y="56" width="40" height="40" rx="20" fill="none" stroke="#2b2b29" stroke-width="7"/><rect x="300" y="120" width="52" height="40" fill="#f26419"/><rect x="300" y="120" width="52" height="6" fill="#f89a63"/>
<rect y="220" width="400" height="80" fill="#9b7b50"/><rect y="220" width="400" height="10" fill="#b8956a"/><rect x="60" y="196" width="90" height="24" fill="#2b2b29"/><rect x="250" y="206" width="40" height="14" fill="#f26419"/></svg>`,
spools:(bg='#262624')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/><rect y="224" width="400" height="76" fill="#fff" opacity=".05"/>
${[['#f26419',90],['#ece9e0',200],['#8fb4cc',310]].map(([c,x])=>`${sh(x,246,64)}<circle cx="${x}" cy="160" r="70" fill="#3b3b38"/><circle cx="${x}" cy="160" r="62" fill="${c}"/>${[50,40,30].map(r=>`<circle cx="${x}" cy="160" r="${r}" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="2"/>`).join('')}<circle cx="${x}" cy="160" r="22" fill="#3b3b38"/><circle cx="${x}" cy="160" r="12" fill="${bg}"/>`).join('')}
<text x="90" y="268" fill="#ece9e0" font-family="Archivo Narrow,sans-serif" font-size="16" text-anchor="middle">PLA</text><text x="200" y="268" fill="#ece9e0" font-family="Archivo Narrow,sans-serif" font-size="16" text-anchor="middle">PETG</text><text x="310" y="268" fill="#ece9e0" font-family="Archivo Narrow,sans-serif" font-size="16" text-anchor="middle">TPU</text></svg>`,
space:(bg='#e9dfcb')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/>
<rect x="250" y="26" width="128" height="96" fill="#8fb4cc"/><path d="M250 26h128v96H250z" fill="none" stroke="#2b2b29" stroke-width="6"/><path d="M314 26v96M250 74h128" stroke="#2b2b29" stroke-width="3"/><path d="M262 112l30-74h14l-30 74z" fill="#fff" opacity=".35"/><rect x="244" y="122" width="140" height="6" fill="#2b2b29"/>
<rect x="22" y="34" width="168" height="104" fill="#c4a77a"/>${Array.from({length:8*5},(_,k)=>`<circle cx="${34+(k%8)*20.6}" cy="${46+Math.floor(k/8)*20.6}" r="1.8" fill="#8a6f47"/>`).join('')}
<rect x="40" y="48" width="8" height="66" rx="2" fill="#7a4f2a"/><rect x="30" y="44" width="28" height="12" rx="2" fill="#2b2b29"/>
<path d="M76 46h10l3 50H73z" fill="#f26419"/><rect x="72" y="94" width="18" height="30" rx="3" fill="#2b2b29"/>
<path d="M112 46q-10 30-3 72h8q-4-38 5-72z" fill="#55554f"/><path d="M134 46q10 30 3 72h-8q4-38-5-72z" fill="#6c6c66"/><circle cx="123" cy="56" r="5" fill="#33332f"/>
<rect x="152" y="48" width="26" height="26" rx="13" fill="none" stroke="#2b2b29" stroke-width="5"/><rect x="150" y="86" width="30" height="22" fill="#f26419"/><rect x="150" y="86" width="30" height="5" fill="#f89a63"/>
<rect y="232" width="400" height="68" fill="#000" opacity=".12"/><rect y="230" width="400" height="4" fill="#2b2b29" opacity=".5"/>
${sh(146,262,128)}${sh(326,262,62)}
<rect x="270" y="150" width="112" height="84" fill="#e8e7e1"/><rect x="270" y="150" width="112" height="6" fill="#fff"/><rect x="270" y="222" width="112" height="12" fill="#c4c3bc"/><path d="M276 150l10-34h80l10 34z" fill="#f26419" opacity=".75"/><path d="M286 116h80l2 6h-84z" fill="#fde0c8"/><rect x="292" y="190" width="40" height="18" rx="2" fill="#2b2b29"/><circle cx="302" cy="199" r="4" fill="#f26419"/><rect x="310" y="195" width="18" height="8" fill="#8fb4cc"/>
<rect x="290" y="234" width="8" height="26" fill="#3a3a37"/><rect x="354" y="234" width="8" height="26" fill="#3a3a37"/>
<rect x="30" y="180" width="232" height="12" fill="#b8956a"/><rect x="30" y="180" width="232" height="3" fill="#d4b48a"/><rect x="30" y="192" width="232" height="6" fill="#7a5c38"/><rect x="40" y="198" width="10" height="64" fill="#7a5c38"/><rect x="242" y="198" width="10" height="64" fill="#7a5c38"/><rect x="50" y="234" width="192" height="6" fill="#7a5c38"/>
<rect x="46" y="112" width="70" height="68" rx="3" fill="#2b2b29"/><rect x="52" y="118" width="58" height="56" fill="#151514"/><rect x="56" y="130" width="50" height="4" fill="#9a9a95"/><rect x="72" y="126" width="18" height="14" rx="2" fill="#e6e5df"/>${[0,1,2,3].map(i=>`<rect x="${70-i}" y="${166-i*7}" width="${22+i*2}" height="6" rx="2" fill="#f7864a"/>`).join('')}
<path d="M140 180v-34l26-20 26 20v34z" fill="#c89b62"/><path d="M134 148l32-26 32 26" fill="none" stroke="#7a4f2a" stroke-width="6" stroke-linejoin="round"/><circle cx="166" cy="156" r="7" fill="#3a2a18"/><rect x="164" y="166" width="4" height="10" fill="#7a4f2a"/>
<rect x="210" y="160" width="16" height="20" rx="2" fill="#f2efe8"/><path d="M226 165h5a4 4 0 0 1 0 10h-5" fill="none" stroke="#f2efe8" stroke-width="3"/><rect x="232" y="174" width="22" height="6" fill="#f26419"/>
<g stroke="#2b2b29" stroke-width="2"><line x1="96" y1="0" x2="96" y2="20"/><line x1="214" y1="0" x2="214" y2="20"/></g>${[96,214].map(x=>`<path d="M${x-15} 32l6-12h18l6 12z" fill="#2b2b29"/><ellipse cx="${x}" cy="33" rx="10" ry="3" fill="#fde0c8"/><path d="M${x-15} 33L${x-46} 180h92L${x+15} 33z" fill="#fff" opacity=".1"/>`).join('')}
<path d="M14 262h26l-4-26H18z" fill="#f26419"/><path d="M27 236c-14-16-10-34-2-40 2 14 6 22 2 40zM27 236c10-14 22-18 26-14-8 6-14 10-26 14zM27 236c-12-6-22-4-24 2 8 0 14 0 24-2z" fill="#4f7a4a"/></svg>`,
shapes:(bg='#e9dfcb')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/>
<path d="M200 128 L372 200 L200 272 L28 200z" fill="#5b8db8"/><g stroke="#8fb4cc" stroke-width="1">${Array.from({length:11},(_,i)=>`<line x1="${28+i*17.2}" y1="${200-i*7.2}" x2="${200+i*17.2}" y2="${272-i*7.2}"/><line x1="${28+i*17.2}" y1="${200+i*7.2}" x2="${200+i*17.2}" y2="${128+i*7.2}"/>`).join('')}</g>
<path d="M200 128 L372 200 L200 272 L28 200z" fill="none" stroke="#2b2b29" stroke-width="3"/>
<path d="M96 196 l44 -18 l44 18 l-44 18z" fill="#f89a63"/><path d="M96 196 v-56 l44 18 v56z" fill="#f26419"/><path d="M184 196 v-56 l-44 18 v56z" fill="#c94f12"/><path d="M96 140 l44 -18 l44 18 l-44 18z" fill="#f89a63"/>
<ellipse cx="262" cy="212" rx="34" ry="14" fill="#9b7b50"/><rect x="228" y="150" width="68" height="62" fill="#c4a77a"/><ellipse cx="262" cy="150" rx="34" ry="14" fill="#e3cfa8"/><rect x="228" y="150" width="14" height="62" fill="#d4b48a"/>
<ellipse cx="318" cy="200" rx="26" ry="9" fill="#e3e0d7"/><path d="M292 200 l26 -78 l26 78z" fill="#f2efe8"/><path d="M318 122 l26 78 h-14z" fill="#cfcabd"/>
<g stroke="#2b2b29" stroke-width="2" stroke-dasharray="5 4" fill="#fff" fill-opacity=".35"><ellipse cx="140" cy="128" rx="16" ry="7"/><path d="M124 128 v-44 M156 128 v-44"/><ellipse cx="140" cy="84" rx="16" ry="7"/></g>
<circle cx="140" cy="62" r="7" fill="#2b2b29"/><path d="M136 70 l4 10 l4 -10z" fill="#2b2b29"/>
<rect x="172" y="34" width="56" height="34" rx="4" fill="#2b2b29"/><text x="200" y="57" text-anchor="middle" font-family="Archivo Narrow,sans-serif" font-size="16" fill="#fff">HOLE</text></svg>`,
shelf:(bg='#8fb4cc')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/>
<rect x="30" y="20" width="340" height="250" fill="#c4a77a"/><rect x="42" y="30" width="316" height="232" fill="#2b2b29" opacity=".12"/>
${[108,190,262].map(y=>`<rect x="30" y="${y}" width="340" height="10" fill="#9b7b50"/><rect x="30" y="${y}" width="340" height="3" fill="#b8956a"/>`).join('')}
<path d="M62 108 l18 -48 l18 48z" fill="#f26419"/><path d="M80 60 l18 48 h-8z" fill="#c94f12"/>
<rect x="118" y="70" width="38" height="38" fill="#f2efe8"/><rect x="118" y="70" width="38" height="6" fill="#fff"/><text x="137" y="98" text-anchor="middle" font-family="Archivo Narrow,sans-serif" font-size="18" fill="#2b2b29">XYZ</text>
<path d="M176 108 q0 -46 24 -46 q24 0 24 46z" fill="#5b8db8"/><circle cx="192" cy="80" r="4" fill="#2b2b29"/><circle cx="208" cy="80" r="4" fill="#2b2b29"/>
<path d="M248 108 v-30 q0 -14 14 -14 h18 q14 0 14 14 v30z" fill="#4f7a4a"/><path d="M262 64 q9 -20 18 0" fill="none" stroke="#4f7a4a" stroke-width="5"/>
<path d="M312 108 l12 -40 h16 l12 40z" fill="#e9dfcb"/><path d="M316 96 h32" stroke="#c4a77a" stroke-width="3"/>
<rect x="60" y="150" width="56" height="40" rx="6" fill="#f26419"/><circle cx="74" cy="170" r="6" fill="#e9dfcb"/><rect x="88" y="160" width="20" height="20" rx="3" fill="#c94f12"/>
<path d="M140 190 c-4 -30 10 -46 26 -46 c18 0 30 18 22 46z" fill="#f2efe8"/><path d="M152 150 l-6 -12 M178 150 l6 -12" stroke="#f2efe8" stroke-width="5"/><circle cx="160" cy="166" r="3" fill="#2b2b29"/><circle cx="176" cy="166" r="3" fill="#2b2b29"/>
<g fill="#5b8db8"><rect x="214" y="150" width="18" height="40"/><rect x="236" y="162" width="18" height="28"/><rect x="258" y="140" width="18" height="50"/></g>
<path d="M300 190 l20 -54 l20 54z" fill="#2b2b29"/><circle cx="320" cy="168" r="6" fill="#f26419"/>
<rect x="70" y="232" width="74" height="30" fill="#f2efe8"/><rect x="78" y="222" width="58" height="10" fill="#e3e0d7"/>
<circle cx="200" cy="246" r="16" fill="#f26419"/><circle cx="200" cy="246" r="7" fill="#c94f12"/>
<path d="M250 262 l30 -40 l30 40z" fill="#4f7a4a"/><path d="M262 262 l18 -24 l18 24z" fill="#6b9a63"/></svg>`,
plan:(bg='#f2efe8')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/>
<g fill="none" stroke="#2b2b29" stroke-width="5"><path d="M30 30h340v240H30z"/><path d="M180 30v110M180 170v100M30 160h110M260 160h110M260 160v40M260 230v40"/></g>
<rect x="34" y="34" width="144" height="124" fill="#d8cbb3"/><rect x="182" y="34" width="184" height="124" fill="#8fb4cc" opacity=".55"/><rect x="34" y="162" width="144" height="104" fill="#f26419" opacity=".85"/><rect x="262" y="162" width="104" height="104" fill="#e3e0d7"/>
${[[60,70],[110,70],[60,112]].map(([x,y])=>`<rect x="${x}" y="${y}" width="36" height="22" fill="#9b7b50"/>`).join('')}${[[200,60],[260,60],[320,60]].map(([x,y])=>`<rect x="${x}" y="${y}" width="40" height="28" fill="#2b2b29"/>`).join('')}
${[[52,190],[96,190],[52,226],[96,226]].map(([x,y])=>`<rect x="${x}" y="${y}" width="28" height="24" fill="#2b2b29"/>`).join('')}${[0,1,2].map(i=>`<rect x="${276+i*28}" y="190" width="18" height="60" fill="#c4c3bc"/>`).join('')}
<g font-family="Archivo Narrow,sans-serif" font-size="15" fill="#1b1b1a"><text x="44" y="56">Wood shop</text><text x="194" y="122">Laser bay</text><text x="44" y="182" fill="#fff">3D printing</text><text x="274" y="182">Classroom</text></g>
<path d="M180 140 a30 30 0 0 1 30 30" fill="none" stroke="#2b2b29" stroke-width="1.5" stroke-dasharray="4 3"/></svg>`,
solder:(bg='#e9dcc4')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/>${sh(190,240,150)}
<rect x="60" y="120" width="250" height="110" rx="6" fill="#1f3a5a"/><rect x="60" y="120" width="250" height="8" rx="4" fill="#3a5f86"/>
${Array.from({length:12},(_,i)=>`<path d="M${80+i*18} 150v40h${i%2?20:-10}" stroke="#d6b26a" stroke-width="2" fill="none"/>`).join('')}
<rect x="150" y="150" width="70" height="44" fill="#111"/>${[0,1,2,3,4,5].map(i=>`<rect x="${154+i*11}" y="144" width="4" height="6" fill="#bbb"/><rect x="${154+i*11}" y="194" width="4" height="6" fill="#bbb"/>`).join('')}
<rect x="240" y="150" width="34" height="14" rx="7" fill="#d8cbb3"/><rect x="250" y="150" width="4" height="14" fill="#f26419"/><rect x="258" y="150" width="4" height="14" fill="#2b2b29"/>
<g transform="rotate(-32 290 110)"><rect x="240" y="100" width="120" height="22" rx="11" fill="#f26419"/><rect x="200" y="106" width="44" height="10" fill="#b9b8b3"/><path d="M170 111 l30 -4 v8z" fill="#8a8a85"/></g>
<path d="M190 178 q-10 -40 10 -70 q16 -20 4 -50" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none"/></svg>`,
card:(bg='#f26419')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/>${sh(200,246,130)}
<g transform="rotate(-6 200 150)"><rect x="80" y="70" width="240" height="150" rx="12" fill="#f7f6f3"/><rect x="80" y="70" width="240" height="40" rx="12" fill="#1b1b1a"/><rect x="80" y="96" width="240" height="14" fill="#1b1b1a"/>
<text x="100" y="97" fill="#f7f6f3" font-family="Marcellus,serif" font-size="18">HAUS OF MAKERS</text><circle cx="130" cy="160" r="26" fill="#d8cbb3"/><circle cx="130" cy="152" r="10" fill="#9b7b50"/><path d="M110 178 q20 -22 40 0" fill="#9b7b50"/>
<rect x="172" y="138" width="110" height="10" fill="#1b1b1a"/><rect x="172" y="158" width="80" height="8" fill="#b9b8b3"/>${['#f26419','#8fb4cc','#2b2b29'].map((c,i)=>`<rect x="${172+i*36}" y="180" width="30" height="16" rx="8" fill="${c}"/>`).join('')}</g></svg>`,
resin:(bg='#8fb4cc')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/><rect y="236" width="400" height="64" fill="#000" opacity=".1"/>${sh(200,258,110)}
<rect x="120" y="190" width="160" height="62" rx="4" fill="#2b2b29"/><rect x="120" y="190" width="160" height="6" fill="#3d3d3a"/><rect x="134" y="208" width="40" height="26" rx="2" fill="#151514"/><rect x="138" y="212" width="32" height="18" fill="#8fb4cc" opacity=".8"/>
<path d="M128 190 V64 q0 -14 14 -14 h116 q14 0 14 14 V190z" fill="#f7924a" opacity=".55"/><path d="M128 190 V64 q0 -14 14 -14 h20 V190z" fill="#fff" opacity=".18"/>
<rect x="192" y="58" width="16" height="132" fill="#9a9a95"/><rect x="160" y="92" width="80" height="10" fill="#c9c8c2"/><rect x="160" y="92" width="80" height="3" fill="#fff"/>
<path d="M186 102 h28 l-4 26 q-10 8 -20 0z" fill="#f26419"/><path d="M190 128 q10 18 20 0" fill="#f26419"/><circle cx="200" cy="150" r="9" fill="#f26419"/>
${[0,1,2,3].map(i=>`<line x1="${190+i*7}" y1="102" x2="${192+i*5}" y2="126" stroke="#fbbf95" stroke-width="1.5"/>`).join('')}
<rect x="150" y="172" width="100" height="16" fill="#3d3d3a"/><rect x="154" y="174" width="92" height="8" fill="#e0b94a" opacity=".85"/></svg>`,
cnc:(bg='#cfd7d9')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/>${sh(200,256,170)}
<rect x="40" y="200" width="320" height="50" fill="#2b2b29"/><rect x="60" y="180" width="280" height="22" fill="#d8b98a"/><rect x="60" y="180" width="280" height="4" fill="#ecd5ae"/>
<path d="M120 188 q40 -10 70 0 t70 0" stroke="#9b7b50" stroke-width="3" fill="none"/><rect x="50" y="60" width="20" height="140" fill="#9a9a95"/><rect x="330" y="60" width="20" height="140" fill="#9a9a95"/>
<rect x="50" y="56" width="300" height="24" fill="#3a3a37"/><rect x="190" y="70" width="44" height="70" fill="#f26419"/><rect x="190" y="70" width="8" height="70" fill="#f89a63"/><rect x="206" y="140" width="12" height="20" fill="#b9b8b3"/><path d="M208 160h8l-4 18z" fill="#6c6c66"/>
${[0,1,2,3,4].map(i=>`<circle cx="${236+i*9}" cy="${176-i*6}" r="2.5" fill="#ecd5ae"/>`).join('')}</svg>`
};

// ---------- "fix it" covers ----------
const hot=(x,y)=>`<rect x="0" y="${y-62}" width="400" height="10" fill="#9a9a95"/><rect x="0" y="${y-62}" width="400" height="3" fill="#c9c8c2"/><rect x="${x-30}" y="${y-76}" width="60" height="50" rx="4" fill="#e6e5df"/><rect x="${x-30}" y="${y-76}" width="60" height="10" rx="4" fill="#fff"/><circle cx="${x}" cy="${y-46}" r="12" fill="#2b2b29"/><circle cx="${x}" cy="${y-46}" r="4" fill="#9a9a95"/><rect x="${x-14}" y="${y-26}" width="28" height="12" fill="#3a3a37"/><path d="M${x-11} ${y-14}h22l-7 14h-8z" fill="#d9a441"/>`;
const plate=(y)=>`<rect x="36" y="${y}" width="328" height="14" rx="2" fill="#2b2b29"/><rect x="36" y="${y}" width="328" height="4" rx="2" fill="#55554f"/><rect x="70" y="${y+14}" width="260" height="10" fill="#151514" opacity=".55"/>`;
I.stringing=(bg='#8fb4cc')=>{
  const row=(x,y,w,h=9)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#f26419"/><rect x="${x}" y="${y}" width="${w}" height="2.5" rx="1.2" fill="#fbbf95"/>`;
  const tower=x=>Array.from({length:12},(_,i)=>row(x,230-i*9,62)).join('')+row(x-7,122,76)+row(x-7,113,76)+[0,1,2].map(i=>row(x-7+i*29,104,18)+row(x-7+i*29,95,18)).join('')+`<path d="M${x+22} 178v-14a9 9 0 0 1 18 0v14z" fill="#8f3a0c"/>`;
  const web=[[104,102,14],[120,116,20],[136,128,12],[146,158,22],[166,160,16],[182,194,20],[204,200,12],[214,226,14]].map(([a,b,d],i)=>`<path d="M${i<2?145:138} ${a}Q${196+(i%3)*6} ${(a+b)/2+d*1.7} ${i<2?255:262} ${b}" stroke="${i%2?'#fff':'#ffd9bf'}" stroke-width="${i%3?1.5:2.4}" fill="none"/>`).join('');
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/><rect y="252" width="400" height="48" fill="#000" opacity=".12"/>${sh(200,276,150)}${plate(239)}
${tower(76)}${tower(262)}${web}${hot(200,78)}
<path d="M197 78h6q0 10-3 14q-3-4-3-14z" fill="#f26419"/><path d="M200 90V178" stroke="#fff" stroke-width="1.5"/>
<g stroke="#1b1b1a" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M194 186q-12-10-18-2l-4 8M193 191q-12-4-17 5l-1 9M194 196q-8 2-11 10l2 7M206 186q12-10 18-2l4 8M207 191q12-4 17 5l1 9M206 196q8 2 11 10l-2 7"/></g>
<ellipse cx="200" cy="186" rx="8" ry="7" fill="#1b1b1a"/><ellipse cx="200" cy="198" rx="11" ry="12" fill="#1b1b1a"/><circle cx="197" cy="184" r="2" fill="#fff"/><circle cx="203" cy="184" r="2" fill="#fff"/></svg>`};
I.unstuck=(bg='#d8cbb3')=>{
  const loop=(k)=>{const q=[];for(let t=0;t<=64;t++){const a=t/64*Math.PI*4+k*1.3,r=1-.28*Math.sin(a*1.5+k*2);q.push([176+Math.cos(a)*(66-k*3)*r+Math.sin(k*2.1)*12,198+Math.sin(a*1.02+k)*(34-k)*r-k*1.6+Math.cos(k)*4])}
    return 'M'+q.map(([x,y])=>x.toFixed(1)+' '+Math.min(y,235).toFixed(1)).join('L')};
  const strand=d=>`<path d="${d}" stroke="#a8430e" stroke-width="7.5"/><path d="${d}" stroke="#f26419" stroke-width="5"/><path d="${d}" stroke="#fbbf95" stroke-width="1.2"/>`;
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/><rect y="252" width="400" height="48" fill="#000" opacity=".12"/>${sh(200,276,150)}${plate(239)}
<g transform="translate(-16 0)" fill="none" stroke-linejoin="round" stroke-linecap="round">${strand('M176 104C170 124 190 132 180 148S168 164 182 178')}${[0,1,2,3,4,5,6].map(k=>strand(loop(k))).join('')}${strand('M112 226C92 236 78 222 66 235')}${strand('M236 222C250 236 258 226 264 235')}</g>
${hot(160,104)}
<g transform="translate(-18 0) rotate(24 300 222)">${[0,1,2,3,4,5].map(i=>`<rect x="276" y="${222-i*9}" width="54" height="9" rx="2.5" fill="#f26419"/><rect x="276" y="${222-i*9}" width="54" height="2.5" rx="1.2" fill="#fbbf95"/>`).join('')}</g>
<g transform="translate(-20 0)" stroke="#1b1b1a" stroke-width="3" stroke-linecap="round" fill="none"><path d="M340 168q12 6 16 18M330 154q22 4 34 26"/></g></svg>`};
I.warped=(bg='#cfd7d9')=>{
  const c=y=>`M84 ${y-34}Q126 ${y} 176 ${y}H224Q274 ${y} 316 ${y-34}`;
  const L=[0,1,2,3,4].map(i=>`<path d="${c(169+i*11)}" stroke="#fbbf95" stroke-width="2.6" fill="none"/>`).join('');
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/><rect y="252" width="400" height="48" fill="#000" opacity=".12"/>${sh(200,276,150)}${plate(222)}
<path d="${c(168)}V188Q274 222 224 222H176Q126 222 84 188z" fill="#f26419"/>${L}
${hot(200,164)}
<g stroke="#1b1b1a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M69 196V160M61 169l8-10 8 10M331 196V160M323 169l8-10 8 10"/></g></svg>`};

// Wood and acrylic get a tick, a roll of vinyl gets a cross.
I.sorted=(bg='#b9c6ae')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/><rect y="228" width="400" height="72" fill="#000" opacity=".1"/>${sh(134,250,74)}${sh(270,250,62)}
<path d="M84 96l74-14v158l-74 8z" fill="#c4965a"/><path d="M84 96l74-14v5l-74 14z" fill="#e0b981"/><g stroke="#a5783f" stroke-width="2" fill="none"><path d="M94 112q8 60 0 128M112 106q-8 40 2 70t0 62M132 100q10 60 0 134M148 96q-6 60 0 134"/></g>
<path d="M116 124l74-14v134l-74 8z" fill="#f26419" opacity=".86"/><path d="M116 124l74-14v5l-74 14z" fill="#fbbf95"/><path d="M128 206l46-66v18l-46 66z" fill="#fff" opacity=".28"/><circle cx="153" cy="140" r="6" fill="#7d3a12"/>
<path d="M226 120h84v122a42 12 0 0 1-84 0z" fill="#2b2b29"/><path d="M226 120h14v128q-14-3-14-7z" fill="#4a4a46"/><path d="M310 150l26 10v88l-26-6z" fill="#3a3a37"/><ellipse cx="268" cy="120" rx="42" ry="12" fill="#55554f"/><ellipse cx="268" cy="120" rx="29" ry="8" fill="#2b2b29"/><ellipse cx="268" cy="120" rx="16" ry="5" fill="#d8c3a0"/>
<circle cx="138" cy="54" r="22" fill="#fff"/><path d="M127 55l8 8 15-17" fill="none" stroke="#1b1b1a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="268" cy="54" r="22" fill="#1b1b1a"/><path d="M260 46l16 16M276 46l-16 16" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>`;

// A kerf test comb with a scrap standing in one slot.
I.comb=(bg='#8fb4cc')=>{let x=78,d='M62 150';const g=[];[9,11,13,15,17,19].forEach(w=>{d+=`H${x}V196H${x+w}V150`;g.push(x+w/2);x+=w+28});d+='H338V246H62Z';
return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/><rect y="232" width="400" height="68" fill="#000" opacity=".1"/>${sh(200,254,150)}
<path d="M${g[3]-7} 62h14v134h-14z" fill="#f26419"/><path d="M${g[3]-7} 62h4v134h-4z" fill="#fbbf95"/>
<path d="${d}" fill="#d9b27c"/><path d="M62 240H338v6H62z" fill="#b58a52"/><g stroke="#c2965c" stroke-width="2" fill="none"><path d="M72 232q60-8 128 0t128-2"/></g>
<g stroke="#5a3a18" stroke-width="2.5" stroke-linecap="round">${g.map((v,i)=>`<path d="M${v-5} 212h10M${v-5} 219h${4+i}"/>`).join('')}</g>
<g stroke="#1b1b1a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M${g[3]-52} 104h32M${g[3]-28} 96l8 8-8 8M${g[3]+52} 104h-32M${g[3]+28} 96l-8 8 8 8"/></g></svg>`};

// A finger-jointed box with its lid lifting off.
I.box=(bg='#cfd7d9')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/><rect y="196" width="400" height="104" fill="#000" opacity=".08"/>${sh(202,258,118)}<path d="M188.0 70.0L300.6 135.0L210.5 187.0L97.9 122.0Z" fill="#ecd0a0"/><path d="M188.0 76.5L289.3 135.0L210.5 180.5L109.2 122.0Z" fill="#5a3a18"/><path d="M97.9 200.0L210.5 265.0L210.5 187.0L97.9 122.0Z" fill="#d9b27c"/><path d="M97.9 122.0L210.5 187.0L216.1 183.8L103.6 118.8Z" fill="#ecd0a0"/><path d="M97.9 188.9L103.6 192.1L103.6 181.0L97.9 177.7Z" fill="#7d5630"/><path d="M204.9 250.6L210.5 253.9L210.5 242.7L204.9 239.5Z" fill="#7d5630"/><path d="M97.9 166.6L103.6 169.8L103.6 158.7L97.9 155.4Z" fill="#7d5630"/><path d="M204.9 228.3L210.5 231.6L210.5 220.4L204.9 217.2Z" fill="#7d5630"/><path d="M97.9 144.3L103.6 147.5L103.6 136.4L97.9 133.1Z" fill="#7d5630"/><path d="M204.9 206.0L210.5 209.3L210.5 198.1L204.9 194.9Z" fill="#7d5630"/><path d="M112.6 201.9L123.8 208.4L123.8 201.9L112.6 195.4Z" fill="#7d5630"/><path d="M135.1 214.9L146.3 221.4L146.3 214.9L135.1 208.4Z" fill="#7d5630"/><path d="M157.6 227.9L168.9 234.4L168.9 227.9L157.6 221.4Z" fill="#7d5630"/><path d="M180.1 240.9L191.4 247.4L191.4 240.9L180.1 234.4Z" fill="#7d5630"/><path d="M300.6 213.0L210.5 265.0L210.5 187.0L300.6 135.0Z" fill="#c2965c"/><path d="M300.6 135.0L210.5 187.0L204.9 183.8L295.0 131.8Z" fill="#ecd0a0"/><path d="M300.6 213.0L295.0 216.2L295.0 205.1L300.6 201.9Z" fill="#7d5630"/><path d="M216.1 261.8L210.5 265.0L210.5 253.9L216.1 250.6Z" fill="#7d5630"/><path d="M300.6 190.7L295.0 194.0L295.0 182.8L300.6 179.6Z" fill="#7d5630"/><path d="M216.1 239.5L210.5 242.7L210.5 231.6L216.1 228.3Z" fill="#7d5630"/><path d="M300.6 168.4L295.0 171.7L295.0 160.5L300.6 157.3Z" fill="#7d5630"/><path d="M216.1 217.2L210.5 220.4L210.5 209.3L216.1 206.0Z" fill="#7d5630"/><path d="M300.6 146.1L295.0 149.4L295.0 138.2L300.6 135.0Z" fill="#7d5630"/><path d="M216.1 194.9L210.5 198.1L210.5 187.0L216.1 183.8Z" fill="#7d5630"/><path d="M283.7 216.2L272.4 222.8L272.4 216.2L283.7 209.8Z" fill="#7d5630"/><path d="M261.2 229.2L249.9 235.8L249.9 229.2L261.2 222.8Z" fill="#7d5630"/><path d="M238.7 242.2L227.4 248.8L227.4 242.2L238.7 235.8Z" fill="#7d5630"/><path d="M109.2 96.0L210.5 154.5L210.5 148.0L109.2 89.5Z" fill="#d9b27c"/><path d="M289.3 109.0L210.5 154.5L210.5 148.0L289.3 102.5Z" fill="#c2965c"/><path d="M188.0 44.0L289.3 102.5L210.5 148.0L109.2 89.5Z" fill="#ecd0a0"/><path d="M97.9 89.5L210.5 154.5L210.5 148.0L97.9 83.0Z" fill="#f26419"/><path d="M300.6 102.5L210.5 154.5L210.5 148.0L300.6 96.0Z" fill="#cf4f0e"/><path d="M188.0 31.0L300.6 96.0L210.5 148.0L97.9 83.0Z" fill="#f7864a"/></svg>`;

document.querySelectorAll('[data-art]').forEach(el=>{const f=I[el.dataset.art];if(f)el.innerHTML=f(el.dataset.bg||undefined)});
}
