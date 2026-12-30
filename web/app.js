const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const load=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const loadList=k=>{try{const v=JSON.parse(load(k)||'[]');return Array.isArray(v)?v:[]}catch(e){return[]}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang=load('dc-lang'),qi=0,cardStyle='warm';
if(!I18N[lang])lang='zh';
const BIRTH=new Date(1968,7,10);
const PHOTOS=[
["General_John_D._Caine.jpg","Official portrait, 2025"],
["251019-D-FN350-3567_SecDef_Pete_Hegseth_Travel_to_NAS_Fallon.jpg","Taxis an F-16, NAS Fallon, 2025"],
["251019-D-FN350-3535_SecDef_Pete_Hegseth_Travel_to_NAS_Fallon.jpg","Flying F-16s at NAS Fallon, 2025"],
["CJCS Participates in Honor Guard Ceremony (9180791).jpg","Honor Guard ceremony"],
["CJCS Participates in Honor Guard Ceremony (9180796).jpg","Honor Guard ceremony"],
["CJCS Participates in Tri-CHOD Meeting (9180896).jpg","Tri-CHOD meeting, Seoul"],
["CJCS Participates in Tri-CHOD Meeting (9180903).jpg","Tri-CHOD meeting"],
["Group Photo with CJCS and U S Africa Command Leadership (9139516).jpg","With U.S. Africa Command leadership"],
["CJCS Gen Caine meets with U S Africa Command Leadership (9139534).jpg","Africa Command leadership meeting"],
["CJCS Gen Caine greets and presents coins U S Africa Command team members (9139517).jpg","Presenting coins to Africa Command team"],
["CJCS Gen Dan Caine presents U S Marine Corps Cpl Bryan Saravia with a coin (10093713).jpg","Presenting a coin to Cpl. Bryan Saravia"],
["Operation Epic Fury Press Briefing (9592016).jpg","Pentagon press briefing"],
["Press Briefing (9603190).jpg","Pentagon press briefing"],
["SW, CJCS Conduct Operation Epic Fury Presser (9544194).jpg","Press conference with the Secretary"],
["SECWAR Visits SOUTHCOM HQ (10119512).jpg","Visit to SOUTHCOM HQ"],
["SECWAR Visits SOUTHCOM HQ (10119515).jpg","Visit to SOUTHCOM HQ"],
["Dan Caine and Mark Rutte (55281505790).jpg","With NATO Secretary General Mark Rutte, Brussels 2026"],
["Veterans Day Wreath Laying Ceremony with CJCS Gen Dan Caine and Ambassador to Panama (10086890).jpg","Veterans Day wreath laying, Panama"]];
const BOOKS=[["Meditations","Marcus Aurelius"],["The Daily Stoic","Ryan Holiday & Stephen Hanselman"],["The Obstacle Is the Way","Ryan Holiday"],["Ego Is the Enemy","Ryan Holiday"],["Stillness Is the Key","Ryan Holiday"],["Leadership","Henry Kissinger"],["Diplomacy","Henry Kissinger"],["Atomic Habits","James Clear"],["Man's Search for Meaning","Viktor Frankl"],["The Effective Executive","Peter Drucker"],["Range","David Epstein"],["Destined for War","Graham Allison"],["The Federalist Papers","Hamilton, Jay & Madison"],["48 Laws of Power","Robert Greene"],["33 Strategies of War","Robert Greene"],["Digital Minimalism","Cal Newport"],["Wartime Writings","Antoine de Saint-Exupéry"],["The Leader's Bookshelf","James Stavridis"],["American Generalship","Edgar Puryear"],["A Message to Garcia","Elbert Hubbard"],["Strength for Service","Norman Nygaard"],["A Calendar of Wisdom","Leo Tolstoy"],["Words of Wisdom","—"],["The Maxwell Daily Reader","John Maxwell"]];
const EXTRA={
zh:{books:"📚 他的书单 · Current Reading List",booksIntro:"来自 dancaine.net 官方书单（2022–2024）：「所有领袖都是读者。」《沉思录》年年重读，书页已被翻烂、写满笔记。",stoic:"🏛️ 斯多葛哲学",stoicIntro:"Dan 的晨读常年有《沉思录》和《每日斯多葛》——斯多葛的自律、镇定与担当，正是他领导力的底色。"},
en:{books:"📚 His Reading List",booksIntro:"From dancaine.net (2022–2024): “All leaders are readers.” Meditations is re-read yearly — his copy is tattered and covered in notes.",stoic:"🏛️ Stoic Philosophy",stoicIntro:"Meditations and The Daily Stoic anchor Dan's morning reads — Stoic discipline, calm and duty underpin his leadership."},
ja:{books:"📚 彼の読書リスト",booksIntro:"dancaine.net公式リスト（2022–2024）：「すべてのリーダーは読書家である」。『自省録』は毎年読み返し、書き込みでボロボロだという。",stoic:"🏛️ ストア哲学",stoicIntro:"朝の読書には常に『自省録』と『デイリー・ストイック』。ストア派の自律・冷静・責任感が彼のリーダーシップの礎。"},
es:{books:"📚 Su lista de lectura",booksIntro:"De dancaine.net (2022–2024): «Todos los líderes son lectores». Meditaciones se relee cada año; su ejemplar está gastado y lleno de notas.",stoic:"🏛️ Filosofía estoica",stoicIntro:"Meditaciones y The Daily Stoic anclan sus lecturas matutinas: disciplina, calma y deber estoicos sostienen su liderazgo."},
hi:{books:"📚 उनकी पठन सूची",booksIntro:"dancaine.net से (2022–2024): «सभी नेता पाठक होते हैं।» Meditations हर साल फिर पढ़ी जाती है — उनकी प्रति फटी और नोट्स से भरी है।",stoic:"🏛️ स्टोइक दर्शन",stoicIntro:"Meditations और The Daily Stoic उनकी सुबह की पढ़ाई का आधार हैं — स्टोइक अनुशासन, शांति और कर्तव्य उनके नेतृत्व की नींव हैं।"}};
const STOIC={
zh:[["你有力量控制自己的心灵，而不是外在事件。认识到这一点，你就会找到力量。","马可·奥勒留《沉思录》"],["人不是被事物本身困扰，而是被对事物的看法困扰。","爱比克泰德《手册》"],["我们在想象中受的苦，远多于在现实中。","塞涅卡《书信集》"],["障碍即道路。","马可·奥勒留《沉思录》（Ryan Holiday 以此为书名）"]],
en:[["You have power over your mind — not outside events. Realize this, and you will find strength.","Marcus Aurelius, Meditations"],["Men are disturbed not by things, but by the views which they take of things.","Epictetus, Enchiridion"],["We suffer more often in imagination than in reality.","Seneca, Letters"],["The impediment to action advances action. What stands in the way becomes the way.","Marcus Aurelius, Meditations"]],
ja:[["あなたには自分の心を支配する力がある。外の出来事ではない。それに気づけば、力を得る。","マルクス・アウレリウス『自省録』"],["人を悩ませるのは物事そのものではなく、物事に対する見方である。","エピクテトス『提要』"],["私たちは現実よりも想像の中で苦しむことが多い。","セネカ『書簡集』"],["障害こそが道である。","マルクス・アウレリウス『自省録』"]],
es:[["Tienes poder sobre tu mente, no sobre los acontecimientos externos. Compréndelo y hallarás fuerza.","Marco Aurelio, Meditaciones"],["No nos perturban las cosas, sino la opinión que tenemos de ellas.","Epicteto, Enquiridión"],["Sufrimos más en la imaginación que en la realidad.","Séneca, Cartas"],["El obstáculo es el camino.","Marco Aurelio, Meditaciones"]],
hi:[["आपके पास अपने मन पर शक्ति है — बाहरी घटनाओं पर नहीं। यह समझो, शक्ति मिलेगी।","मार्कस ऑरेलियस, Meditations"],["मनुष्य वस्तुओं से नहीं, उनके बारे में अपने विचारों से परेशान होता है।","एपिक्टेटस, Enchiridion"],["हम वास्तविकता से अधिक कल्पना में पीड़ित होते हैं।","सेनेका, पत्र"],["बाधा ही मार्ग है।","मार्कस ऑरेलियस, Meditations"]]};
const WISH={
zh:{warm:"障碍即道路。镇定、担当，行动胜于荣誉。",fun:"你有力量控制自己的心灵，而不是外在事件。",hot:"向偶像致敬！What would Marshall do? Lead well! 🔥"},
en:{warm:"The obstacle is the way. Calm, duty, actions over accolades.",fun:"You have power over your mind — not outside events.",hot:"Salute to the idol! What would Marshall do? Lead well! 🔥"},
ja:{warm:"障害こそが道。冷静に、責任を持って、栄誉より行動を。",fun:"あなたには自分の心を支配する力がある。",hot:"憧れの人へ敬礼！マーシャルならどうするか。Lead well! 🔥"},
es:{warm:"El obstáculo es el camino. Calma, deber, acciones sobre honores.",fun:"Tienes poder sobre tu mente, no sobre los acontecimientos externos.",hot:"¡Saludo al ídolo! ¿Qué haría Marshall? Lead well! 🔥"},
hi:{warm:"बाधा ही मार्ग है। शांति, कर्तव्य, सम्मान से बढ़कर कार्य।",fun:"आपके पास अपने मन पर शक्ति है — बाहरी घटनाओं पर नहीं।",hot:"आदर्श को सलाम! मार्शल क्या करते? Lead well! 🔥"}};
const STAMP_ICONS=["🏛️","✈️","🎖️","📚","🪔","💌","⭐","🦁"];
let stamps=new Set(loadList('dc-stamps'));
function stamp(i){if(!stamps.has(i)){stamps.add(i);save('dc-stamps',JSON.stringify([...stamps]));renderStamps();if(stamps.size===8)confetti(220)}}
function renderStamps(){$('#stamps').innerHTML=STAMP_ICONS.map((s,i)=>`<div class="stamp ${stamps.has(i)?'got':''}">${s}</div>`).join('');
$('#stampCount').textContent=stamps.size+'/8';$('#coupon').textContent=stamps.size===8?I18N[lang].coupon:''}
function nextBirthday(now=new Date()){let y=now.getFullYear(),d=new Date(y,7,10);if(now>=new Date(y,7,11))d=new Date(y+1,7,10);return d}
function tick(){const now=new Date(),t=nextBirthday(now);const d=Math.max(0,Math.round((t-new Date(now.getFullYear(),now.getMonth(),now.getDate()))/864e5)),L=I18N[lang];
const dm=STOIC[lang][Math.floor((now-now.getTimezoneOffset()*6e4)/864e5)%STOIC[lang].length];const dEl=$('#dailyMaxim');if(dEl){dEl.textContent='“'+dm[0]+'”';$('#dailyMaximSrc').textContent='— '+dm[1]}
let age=now.getFullYear()-1968-((now.getMonth()<7||(now.getMonth()===7&&now.getDate()<10))?1:0);
$('#ageNow').textContent=age;$('#lifeDays').textContent=Math.floor((now-BIRTH)/864e5).toLocaleString();
$('#toSixty').textContent=d.toLocaleString()+' '+L.days}
function confetti(n=140){const c=$('#confetti'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
const ps=Array.from({length:n},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.4,v:2+Math.random()*4,s:5+Math.random()*7,r:Math.random()*6.3,col:['#f5c542','#e63946','#22d3ee','#c084fc','#6ee7b7'][Math.random()*5|0]}));
let t0=performance.now();(function f(t){x.clearRect(0,0,c.width,c.height);ps.forEach(p=>{p.y+=p.v;p.r+=.05;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.col;x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore()});
if(t-t0<3200)requestAnimationFrame(f);else x.clearRect(0,0,c.width,c.height)})(t0)}
function render(){const L=I18N[lang];document.documentElement.lang=lang;document.title=L.title;
$$('[data-i18n]').forEach(e=>e.textContent=L[e.dataset.i18n]||'');
$$('[data-i18n-ph]').forEach(e=>e.placeholder=L[e.dataset.i18nPh]||'');
$('#lang').value=lang;
$('#timeline').innerHTML=L.tl.map(([y,t])=>`<div><b>${y}</b><p>${t}</p></div>`).join('');
const q=L.qt[qi%L.qt.length];$('#quoteText').textContent='“'+q[0]+'”';$('#quoteSrc').textContent='— '+q[1];
$('#gallery').innerHTML=PHOTOS.map(([f,cap],i)=>`<figure><img loading="lazy" src="${window.PHOTO_DATA['p'+String(i+1).padStart(2,'0')]}" alt="Dan Caine — ${cap}"><figcaption>${cap} · <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f)}">Wikimedia Commons / DVIDS · Public domain</a></figcaption></figure>`).join('');
$('#booksTitle').textContent=EXTRA[lang].books;$('#booksIntro').textContent=EXTRA[lang].booksIntro;
$('#bookList').innerHTML=BOOKS.map(([t,a])=>`<div>📖 ${t}<br><small>${a}</small></div>`).join('');
$('#stoicTitle').textContent=EXTRA[lang].stoic;$('#stoicIntro').textContent=EXTRA[lang].stoicIntro;
$('#stoicList').innerHTML=STOIC[lang].map(([t,a])=>`<div>“${t}”<br><small>— ${a}</small></div>`).join('');
$('#wrapped').innerHTML=L.wrappedItems.map(t=>`<div>${t}</div>`).join('');
renderStamps();renderWall();renderIV();renderMission();window.renderMore?.();drawCard();tick()}
function renderWall(){const w=loadList('dc-wishes');
$('#wishWall').innerHTML=w.map(x=>`<div class="wish"><b>${esc(x.n)}</b><p>${esc(x.m)}</p></div>`).join('')||'<p>🏛️</p>'}
function drawCard(){const c=$('#cardCanvas'),x=c.getContext('2d'),L=I18N[lang];
const g=x.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#141b45');g.addColorStop(1,'#3b1050');
x.fillStyle=g;x.fillRect(0,0,900,1200);x.strokeStyle='#f5c542';x.lineWidth=10;x.strokeRect(36,36,828,1128);
x.textAlign='center';x.fillStyle='#f5c542';x.font='90px serif';x.fillText('🏛️',450,190);
x.fillStyle='#fff';x.font='bold 64px sans-serif';x.fillText('Dan Caine',450,300);
x.font='34px sans-serif';x.fillStyle='#f5c542';x.fillText('Actions, not accolades · Lead well',450,365);
const msg=$('#cardMsg').value||WISH[lang][cardStyle];x.fillStyle='#f5f1e6';x.font='40px sans-serif';
wrap(x,msg,450,520,720,58);
x.font='36px sans-serif';x.fillStyle='#f5c542';x.fillText('— '+($('#cardName').value||'Fan'),450,1020);
x.font='28px sans-serif';x.fillStyle='#b9bedd';x.fillText(L.sub,450,1090)}
// CJK has no spaces, so break it per character; keep closing punctuation off line starts
function wrap(x,text,cx,y,maxW,lh,maxLines=8){const cjk='\\u3000-\\u30ff\\u3400-\\u9fff\\uff00-\\uffef';
const re=new RegExp(`\\n|[${cjk}]|[^\\S\\n]+|[^\\s${cjk}]+`,'gu'),lines=[];let line='';
for(const tok of text.match(re)||[]){
if(tok==='\n'){lines.push(line);line='';continue}
if(x.measureText(line+tok).width<=maxW||/^[，。！？、；：）」』”’…]$/.test(tok)){line+=tok;continue}
if(line){lines.push(line);line=''}
for(const ch of tok.trimStart()){if(x.measureText(line+ch).width>maxW){lines.push(line);line=''}line+=ch}}
if(line)lines.push(line);
if(lines.length>maxLines){lines.length=maxLines;lines[maxLines-1]=lines[maxLines-1].slice(0,-1)+'…'}
for(const l of lines){x.fillText(l.trim(),cx,y);y+=lh}return y}
// events
$('#lang').onchange=e=>{const box=$('#cardMsg'),preset=Object.values(WISH[lang]).includes(box.value);
lang=e.target.value;save('dc-lang',lang);if(preset)box.value=WISH[lang][cardStyle];stamp(3);render()};
const THEMES=['','aurora','mint','sunset'];let ti=Math.max(0,THEMES.indexOf(load('dc-theme')||''));
document.body.dataset.theme=THEMES[ti];
$('#themeBtn').onclick=()=>{ti=(ti+1)%4;document.body.dataset.theme=THEMES[ti];save('dc-theme',THEMES[ti]);stamp(6)};
if(!document.fullscreenEnabled||window.AndroidBridge)$('#fsBtn').hidden=true;
$('#fsBtn').onclick=()=>document.documentElement.requestFullscreen?.();
$('#celebrate').onclick=()=>{confetti(220);stamp(0)};
$('#nextQuote').onclick=()=>{qi++;stamp(4);render()};
$('.styles button[data-style=warm]').classList.add('on');
$$('.styles button').forEach(b=>b.onclick=()=>{cardStyle=b.dataset.style;$$('.styles button').forEach(x=>x.classList.toggle('on',x===b));$('#cardMsg').value=WISH[lang][cardStyle];drawCard()});
$('#genCard').onclick=()=>{$('#cardMsg').value=WISH[lang][cardStyle];stamp(5);drawCard()};
$('#cardName').oninput=drawCard;$('#cardMsg').oninput=drawCard;
$('#download').onclick=()=>{drawCard();const url=$('#cardCanvas').toDataURL('image/png'),ios=window.webkit?.messageHandlers?.savePng;
if(window.AndroidBridge)AndroidBridge.savePng(url);else if(ios)ios.postMessage(url);
else{const a=document.createElement('a');a.download='dancaine-maxim-card.png';a.href=url;a.click()}stamp(5)};
// candles
let lit=0;function candles(){$('#cake').innerHTML=Array.from({length:9},(_,i)=>`<span class="candle ${i<lit?'':'out'}" data-i="${i}">${i<lit?'🪔':'🏛️'}</span>`).join('');
$$('.candle').forEach(c=>c.onclick=()=>{if(+c.dataset.i>=lit){lit=+c.dataset.i+1;check()}})}
function check(){candles();if(lit>=9){lit=9;$('#gameMsg').textContent=I18N[lang].allOut;confetti(260);stamp(1);stamp(7)}}
let blowTimer;const lightOne=()=>{if(lit<9){lit++;check()}};
$('#blow').addEventListener('pointerdown',()=>{clearInterval(blowTimer);lightOne();blowTimer=setInterval(lightOne,450)});
$('#blow').addEventListener('click',e=>{if(e.detail===0)lightOne()});
for(const ev of['pointerup','pointercancel','blur'])addEventListener(ev,()=>clearInterval(blowTimer));
$('#relight').onclick=()=>{lit=0;$('#gameMsg').textContent='';candles()};
$('#postWish').onclick=()=>{const n=$('#wallName').value.trim(),m=$('#wallMsg').value.trim();if(!m)return;
const w=loadList('dc-wishes');w.unshift({n:n||'Fan',m});save('dc-wishes',JSON.stringify(w.slice(0,60)));
$('#wallMsg').value='';stamp(2);renderWall();confetti(90)};
// Interviews & Marshall (appended; rendered on language change via observer below)
const IV=[
["2025-04-01","参议院确认听证会（全程）","https://www.youtube.com/watch?v=VIvf7hB7pis","自称「非传统提名人，处在非传统时代」；感谢前任主席 CQ Brown；谈现代化、预算、北约盟友、印太与中俄伊威胁；就 Signal 群聊泄密答问。"],
["2025-04-01","确认听证会开场陈述（PBS）","https://www.youtube.com/watch?v=2kP-96eJZHU","「在我们家，我们服役；被召唤时，我们总是说好。」强调以压倒性实力缔造和平、必要时打赢战争；承诺坦率、非党派地提供军事建议。"],
["2025-04-01","确认听证会直播（AP）","https://www.youtube.com/watch?v=MtQpV3-u5gA","否认戴过 MAGA 帽或政治商品（「34年从未戴过」）；称 Signal 群是党派政治群、联合部队不应在内；若命令违法将直言反对。"],
["2025-06-22","五角大楼记者会：打击伊朗核设施","https://www.youtube.com/watch?v=ARwRsOvVmew","与国防部长 Hegseth 共同简报对伊朗三处核设施的打击；冷静详述 B-2 与 GBU-57 巨型钻地弹的运用。"],
["2025-06-26","五角大楼记者会：福尔多打击细节","https://jifco.defense.gov/Media/Multimedia/IFC-Videos/videoid/968149/","15年规划福尔多目标；12枚钻地弹经通风井打入、每井6枚；不做战损评估（BDA归情报界）；表扬乌代德基地44名爱国者导弹士兵。"],
["2026-02-23","VMI 马歇尔领导力研讨会主旨演讲","https://www.vmi.edu/marshall-leadership-and-awards-seminar-returns-to-vmi/","「回家真好」；学员时代帮办马歇尔研讨会；遇难题自问 What would Marshall do?（人生中问过几百次）；马歇尔谦逊、重人、重行动不重荣耀。"],
["2026-09","AFA 空天部队协会主旨演讲","https://www.youtube.com/watch?v=Le6gj7FNolo","纪念9·11二十五周年；现代战场从海底到地月空间；关键是接触中适应创新；引1941年马歇尔的领导力条令谈联合领导。"],
["2026-11-03","海军战争学院演讲","https://usnwc.edu/News-and-Events/News/Chairman-of-the-Joint-Chiefs-of-Staff-Addresses-Students-Faculty-and-Staff-at-Naval-War-College","建议建立在关系上、关系建立在信任上；引马歇尔：「领导力基于对人的了解，人是战争的根本工具。」"],
["2026-12-28","海湖庄园记者会：古巴行动简报","https://www.youtube.com/watch?v=fz3wudBOL64","详述行动目标、情报与规划；称美军飞机舰艇未遭射击；关塔那摩增派防御；与古巴军方保持沟通。"]];
const IV_HEAD={zh:"🎙️ 采访与演讲 · 原视频",en:"🎙️ Interviews & Speeches",ja:"🎙️ インタビューと講演",es:"🎙️ Entrevistas y discursos",hi:"🎙️ साक्षात्कार और भाषण"};
const MARSHALL={
zh:["⭐ 他的偶像：乔治·C·马歇尔将军","VMI 学员四年，Dan 宿舍窗外就是马歇尔雕像；他说自己一生几百次自问「What would Marshall do?（马歇尔会怎么做？）」。2026年2月在 VMI 马歇尔研讨会主旨演讲中他说：「我职业生涯向许多领袖学习，但乔治·马歇尔只有一个。」他书单里有《Partners in Command: Eisenhower and Marshall》。上任不久，他还送给国防部长一幅马歇尔肖像——丘吉尔称马歇尔为「胜利的组织者」。出处：VMI / DVIDS / 马歇尔基金会报道。"],
en:["⭐ His Idol: Gen. George C. Marshall","At VMI, Dan lived four years looking out on Marshall's statue; he has asked himself hundreds of times, “What would Marshall do?” In his Feb 2026 VMI keynote: “There are many leaders I have learned from, but there is only one George Marshall.” His reading list includes Partners in Command: Eisenhower and Marshall. Sources: VMI / DVIDS / Marshall Foundation."],
ja:["⭐ 憧れの人：ジョージ・C・マーシャル将軍","VMI在学中4年間、寮の窓からマーシャル像を眺めた。人生で何百回も「マーシャルならどうするか」と自問したという。2026年2月のVMI講演：「学んだリーダーは多いが、ジョージ・マーシャルは一人だけだ」。出典：VMI / DVIDS / マーシャル財団。"],
es:["⭐ Su ídolo: el general George C. Marshall","En VMI vivió cuatro años frente a la estatua de Marshall; se ha preguntado cientos de veces «¿Qué haría Marshall?». En su discurso de 2026 en VMI: «He aprendido de muchos líderes, pero solo hay un George Marshall». Fuentes: VMI / DVIDS / Fundación Marshall."],
hi:["⭐ उनके आदर्श: जनरल George C. Marshall","VMI में चार साल उनके कमरे की खिड़की से मार्शल की मूर्ति दिखती थी; उन्होंने सैकड़ों बार खुद से पूछा, «मार्शल क्या करते?» 2026 के VMI भाषण में: «मैंने कई नेताओं से सीखा, पर जॉर्ज मार्शल एक ही हैं।» स्रोत: VMI / DVIDS / मार्शल फाउंडेशन।"]};
const IV_EN=['Senate confirmation hearing (full)', 'Confirmation hearing: opening statement (PBS)', 'Confirmation hearing livestream (AP)', 'Pentagon briefing: strikes on Iranian nuclear sites', 'Pentagon briefing: details of the Fordow strike', 'Keynote at the VMI Marshall leadership seminar', 'AFA (Air & Space Forces Association) keynote', 'Speech at the U.S. Naval War College', 'Mar-a-Lago briefing on the Cuba strike'];
function renderIV(){$('#ivTitle').textContent=IV_HEAD[lang];
$('#ivList').innerHTML=IV.map(([d,t,u,sum],i)=>`<div><small>${d}</small><br><a target="_blank" rel="noopener" href="${u}">▶ ${lang==='zh'?t:IV_EN[i]}</a>${lang==='zh'?`<p style="font-weight:400;font-size:15px">${sum}</p>`:''}</div>`).join('');
$('#marshallTitle').textContent=MARSHALL[lang][0];$('#marshallBody').textContent=MARSHALL[lang][1]}

const MISSION={zh:"🏛️ 宗旨：推广斯多葛哲学 · 致敬丹·凯恩",en:"🏛️ Mission: Promoting Stoic philosophy · Honoring Dan Caine",ja:"🏛️ 宗旨：ストア哲学を広め、ダン・ケインを称える",es:"🏛️ Misión: Promover la filosofía estoica · Honrar a Dan Caine",hi:"🏛️ मिशन: स्टोइक दर्शन का प्रचार · Dan Caine का सम्मान"};
function renderMission(){$('#mission').textContent=MISSION[lang]}
candles();render();setInterval(tick,1000);
