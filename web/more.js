// Stoic library, control exercise, journal and quiz (five languages: zh, en, ja, es, hi)
const LANGS=['zh','en','ja','es','hi'];
const tr=a=>a[Math.max(0,LANGS.indexOf(lang))];
const AUTHORS={marcus:['马可·奥勒留','Marcus Aurelius','マルクス・アウレリウス','Marco Aurelio','मार्कस ऑरेलियस'],
seneca:['塞涅卡','Seneca','セネカ','Séneca','सेनेका'],epictetus:['爱比克泰德','Epictetus','エピクテトス','Epicteto','एपिक्टेटस']};
// [author, reference, zh, en, ja, es, hi] — our own translations of the ancient texts
const LIB=[
['epictetus','Ench. 1','有些事由我们掌控，有些事则不然。','Some things are within our control, and others are not.','物事には、われわれ次第のものと、そうでないものがある。','Algunas cosas dependen de nosotros y otras no.','कुछ चीज़ें हमारे वश में हैं, कुछ नहीं।'],
['epictetus','Ench. 8','不要求事情如你所愿，而愿事情如其所是地发生，你便能顺遂。','Do not ask that events happen as you wish; wish them to happen as they do, and you will go on well.','出来事が望みどおりになることを求めず、起こるとおりを望めば、うまくいく。','No pidas que las cosas ocurran como quieres; quiérelas como ocurren y te irá bien.','यह न चाहो कि घटनाएँ तुम्हारी इच्छा से हों; जैसी होती हैं वैसी स्वीकारो, तो जीवन सहज होगा।'],
['epictetus','Disc. 3.23','先告诉自己想成为什么样的人，然后去做该做的事。','First say to yourself what you would be; then do what you have to do.','まず自分が何者になりたいかを言え。そして、なすべきことをなせ。','Di primero quién quieres ser; luego haz lo que debas hacer.','पहले खुद से कहो कि क्या बनना है; फिर जो करना है, करो।'],
['epictetus','Ench. 46','不要空谈原则，要按原则行事。','Do not talk about your principles; act on them.','原理を語るより、それを行いで示せ。','No hables de tus principios: actúa según ellos.','सिद्धांतों की बातें मत करो, उन पर चलो।'],
['marcus','10.16','别再争论好人应当如何，去做一个好人。','Stop arguing about what a good person should be. Be one.','善い人とはどうあるべきかを論じるのはやめ、そういう人であれ。','Deja de discutir cómo debe ser un buen hombre. Sélo.','अच्छा इंसान कैसा हो, इस पर बहस छोड़ो; वैसे बनो।'],
['marcus','5.1','清晨不愿起身时，告诉自己：我起来是为了做人的工作。','When you struggle to get up at dawn, tell yourself: I am rising to do the work of a human being.','夜明けに起きるのがつらい時は、「人間の仕事をするために起きるのだ」と言え。','Si al amanecer te cuesta levantarte, di: me levanto a cumplir mi tarea de ser humano.','भोर में उठना भारी लगे तो कहो: मैं मनुष्य का काम करने उठ रहा हूँ।'],
['marcus','5.16','心灵会染上思想的颜色。','The soul is dyed by the color of its thoughts.','魂は思考の色に染まる。','El alma se tiñe del color de sus pensamientos.','आत्मा अपने विचारों के रंग में रंग जाती है।'],
['marcus','6.6','最好的报复，是不变成伤害你的那种人。','The best revenge is not to become like the one who wronged you.','最良の復讐は、加害者と同じようにならないことだ。','La mejor venganza es no parecerte a quien te ofendió.','सबसे अच्छा बदला है अन्याय करने वाले जैसा न बनना।'],
['marcus','12.17','不对的事不做，不实的话不说。','If it is not right, do not do it; if it is not true, do not say it.','正しくないことはするな。真実でないことは言うな。','Si no es correcto, no lo hagas; si no es verdad, no lo digas.','जो उचित नहीं, मत करो; जो सत्य नहीं, मत कहो।'],
['marcus','6.54','对蜂群无益的，对蜜蜂也无益。','What does not benefit the hive does not benefit the bee.','蜂の群れのためにならないことは、蜂のためにもならない。','Lo que no beneficia a la colmena no beneficia a la abeja.','जो छत्ते के हित में नहीं, वह मधुमक्खी के हित में भी नहीं।'],
['marcus','4.49','要像礁石：浪头不断拍打，它屹立不动。','Be like the headland on which the waves keep breaking: it stands firm.','波が絶えず打ち寄せても動じない岬のようであれ。','Sé como el promontorio contra el que rompen las olas: permanece firme.','उस चट्टान जैसे बनो जिस पर लहरें टकराती रहती हैं, पर वह अडिग रहती है।'],
['seneca','Brev. 1','并非人生短暂，而是我们浪费了太多。','It is not that we have little time to live, but that we waste much of it.','人生が短いのではない。われわれが多くを浪費するのだ。','No es que tengamos poco tiempo, sino que perdemos mucho.','जीवन छोटा नहीं; हम उसका बहुत-सा भाग गँवा देते हैं।'],
['seneca','Ep. 71','不知驶向哪个港口的人，没有风是顺风。','If you do not know which port you are sailing to, no wind is favorable.','どの港を目指すか知らぬ者には、順風はない。','Quien no sabe a qué puerto navega no tiene viento favorable.','जिसे पता नहीं किस बंदरगाह जाना है, उसके लिए कोई हवा अनुकूल नहीं।'],
['seneca','Ep. 104','不是因为事情难我们才不敢，而是因为不敢，事情才难。','It is not because things are hard that we do not dare; because we do not dare, they are hard.','難しいから挑まないのではない。挑まないから難しいのだ。','No es que no osemos porque sean difíciles; son difíciles porque no osamos.','चीज़ें कठिन हैं इसलिए हम साहस नहीं करते, ऐसा नहीं; साहस नहीं करते इसलिए वे कठिन हैं।'],
['seneca','Ep. 7','教学相长：人在教的时候也在学。','People learn while they teach.','人は教えながら学ぶ。','Los hombres aprenden mientras enseñan.','मनुष्य सिखाते हुए सीखता है।']];
const UI={
nav:['斯多葛修习','Stoic Practice','ストア実践','Práctica diaria','स्टोइक साधना'],
navQuiz:['问答','Quiz','クイズ','Quiz','प्रश्नोत्तरी'],
lib:['📜 斯多葛名言库','📜 Stoic Library','📜 ストア名言集','📜 Biblioteca estoica','📜 स्टोइक सूक्ति संग्रह'],
all:['全部','All','すべて','Todas','सभी'],random:['🎲 随机一句','🎲 Random','🎲 ランダム','🎲 Al azar','🎲 कोई एक'],
ctl:['⚖️ 控制二分法','⚖️ Dichotomy of Control','⚖️ 制御の二分法','⚖️ Dicotomía del control','⚖️ नियंत्रण का विभाजन'],
ctlHint:['写下一件让你烦心的事，分清它归谁管。','Write down a worry, then sort it.','悩みを一つ書き、どちらか分けよう。','Escribe una preocupación y clasifícala.','एक चिंता लिखें और उसे छाँटें।'],
worry:['让我烦心的事…','Something on my mind…','気がかりなこと…','Algo que me preocupa…','कोई चिंता…'],
mine:['我能掌控','In my control','自分次第','Depende de mí','मेरे वश में'],
notMine:['我不能掌控','Not in my control','自分次第でない','No depende de mí','मेरे वश में नहीं'],
mineDo:['→ 今天就做一步。','→ Take one step today.','→ 今日、一歩踏み出そう。','→ Da un paso hoy.','→ आज एक कदम उठाएँ।'],
notDo:['→ 放下，专注自己的回应。','→ Let it go; focus on your response.','→ 手放し、自分の応じ方に集中しよう。','→ Suéltalo y cuida tu respuesta.','→ इसे जाने दें; अपनी प्रतिक्रिया पर ध्यान दें।'],
jr:['📓 晨思暮省','📓 Morning & Evening Journal','📓 朝夕の振り返り','📓 Diario de mañana y noche','📓 सुबह-शाम की डायरी'],
am:['晨：今天可能遇到什么难处？我要怎样应对？','Morning: what may test me today, and how will I respond?','朝：今日の試練は何か。どう応じるか。','Mañana: ¿qué me pondrá a prueba y cómo responderé?','सुबह: आज क्या परखेगा, और मैं कैसे जवाब दूँगा?'],
pm:['暮：今天哪里做得好？哪里可以更好？','Evening: what did I do well, and what could be better?','夕：今日よくできたこと、改善できることは？','Noche: ¿qué hice bien y qué puedo mejorar?','शाम: आज क्या अच्छा किया, क्या बेहतर हो सकता था?'],
saveBtn:['保存','Save','保存','Guardar','सहेजें'],del:['删除','Delete','削除','Borrar','हटाएँ'],
local:['只保存在本机。','Saved on this device only.','この端末にのみ保存されます。','Se guarda solo en este dispositivo.','केवल इसी डिवाइस पर सहेजा जाता है।'],
quiz:['🧠 知识问答','🧠 Quiz','🧠 クイズ','🧠 Cuestionario','🧠 प्रश्नोत्तरी'],
score:['得分','Score','得点','Puntos','अंक'],again:['重新答题','Try again','もう一度','Reintentar','फिर से']};
// [question (5 languages), options, correct index]
const M=k=>AUTHORS[k];
const QUIZ=[
[['Dan Caine 出生于哪一年？','What year was Dan Caine born?','ダン・ケインの生年は？','¿En qué año nació Dan Caine?','Dan Caine का जन्म किस वर्ष हुआ?'],['1962','1968','1974'],1],
[['他的飞行呼号是？','What is his call sign?','彼のコールサインは？','¿Cuál es su indicativo?','उनका कॉल साइन क्या है?'],['Razin','Viper','Maverick'],0],
[['他毕业于哪所军校？','Which military college did he attend?','彼の出身校は？','¿En qué academia militar estudió?','वे किस सैन्य संस्थान से पढ़े?'],['West Point','Annapolis','VMI'],2],
[['他是第几任参谋长联席会议主席？','Which number Chairman of the Joint Chiefs is he?','第何代の統合参謀本部議長？','¿Qué número de presidente del Estado Mayor Conjunto es?','वे जॉइंट चीफ्स के कौन-से अध्यक्ष हैं?'],['20','22','24'],1],
[['他常问「谁会怎么做？」','Whose example does he ask about: “What would … do?”','彼が「…ならどうする」と問う人物は？','¿Sobre quién se pregunta «¿Qué haría…?»','वे किसके बारे में पूछते हैं: “… क्या करते?”'],['Marshall','Patton','MacArthur'],0],
[['《沉思录》的作者是？','Who wrote Meditations?','『自省録』の著者は？','¿Quién escribió las Meditaciones?','Meditations किसने लिखी?'],[M('seneca'),M('epictetus'),M('marcus')],2],
[['《手册》开篇区分「可控与不可控」的是谁的教导？','Whose Enchiridion opens with what is and is not in our control?','「われわれ次第かどうか」で始まる『提要』は誰の教え？','¿De quién es el Enquiridión que empieza por lo que depende de nosotros?','किसके Enchiridion की शुरुआत नियंत्रण के भेद से होती है?'],[M('epictetus'),M('marcus'),M('seneca')],0]];
let libFilter='all',picked={},worries=loadList('dc-control'),journal=loadList('dc-journal');
const libItem=q=>`<div>“${q[2+LANGS.indexOf(lang)]}”<br><small>— ${tr(AUTHORS[q[0]])} · ${q[1]}</small></div>`;
function renderLib(){
$('#libFilter').innerHTML=['all',...Object.keys(AUTHORS)].map(k=>`<button data-a="${k}" class="${k===libFilter?'on':''}">${tr(k==='all'?UI.all:AUTHORS[k])}</button>`).join('')+`<button data-a="random">${tr(UI.random)}</button>`;
if(libFilter!=='random')$('#libList').innerHTML=LIB.filter(q=>libFilter==='all'||q[0]===libFilter).map(libItem).join('');}
function renderControl(){$('#ctlList').innerHTML=worries.map((w,i)=>`<div class="wish"><p>${esc(w.t)}</p><b>${tr(w.mine?UI.mine:UI.notMine)}</b><p>${tr(w.mine?UI.mineDo:UI.notDo)}</p><button data-del="${i}">${tr(UI.del)}</button></div>`).join('')}
function renderJournal(){$('#jrList').innerHTML=journal.map((e,i)=>`<div class="wish"><b>${esc(e.d)}</b>${e.am?`<p>🌅 ${esc(e.am)}</p>`:''}${e.pm?`<p>🌙 ${esc(e.pm)}</p>`:''}<button data-del="${i}">${tr(UI.del)}</button></div>`).join('')}
function renderQuiz(){const done=Object.keys(picked).length,right=QUIZ.filter((q,i)=>picked[i]===q[2]).length;
$('#quizList').innerHTML=QUIZ.map(([q,opts,ans],i)=>`<div class="wish"><p><b>${i+1}. ${tr(q)}</b></p><div class="row">${opts.map((o,j)=>`<button data-q="${i}" data-o="${j}" class="${i in picked?(j===ans?'right':j===picked[i]?'wrong':''):''}">${Array.isArray(o)?tr(o):o}</button>`).join('')}</div></div>`).join('');
$('#quizScore').textContent=done?`${tr(UI.score)} ${right}/${QUIZ.length}`:''}
function renderMore(){
$$('[data-ui]').forEach(e=>e.textContent=tr(UI[e.dataset.ui]));$$('[data-ui-ph]').forEach(e=>e.placeholder=tr(UI[e.dataset.uiPh]));
renderLib();renderControl();renderJournal();renderQuiz()}
$('#libFilter').onclick=e=>{const a=e.target.dataset.a;if(!a)return;
if(a==='random'){libFilter='random';renderLib();$('#libList').innerHTML=libItem(LIB[Math.random()*LIB.length|0])}else{libFilter=a;renderLib()}};
function addWorry(mine){const t=$('#worry').value.trim();if(!t)return;worries=[{t,mine},...worries].slice(0,30);save('dc-control',JSON.stringify(worries));$('#worry').value='';renderControl()}
$('#ctlMine').onclick=()=>addWorry(true);$('#ctlNot').onclick=()=>addWorry(false);
$('#ctlList').onclick=e=>{const i=e.target.dataset.del;if(i===undefined)return;worries.splice(+i,1);save('dc-control',JSON.stringify(worries));renderControl()};
$('#jrSave').onclick=()=>{const am=$('#jrAm').value.trim(),pm=$('#jrPm').value.trim();if(!am&&!pm)return;
const now=new Date(),d=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
journal=[{d,am,pm},...journal].slice(0,200);save('dc-journal',JSON.stringify(journal));$('#jrAm').value=$('#jrPm').value='';renderJournal()};
$('#jrList').onclick=e=>{const i=e.target.dataset.del;if(i===undefined)return;journal.splice(+i,1);save('dc-journal',JSON.stringify(journal));renderJournal()};
$('#quizList').onclick=e=>{const {q,o}=e.target.dataset;if(q===undefined||q in picked)return;picked[q]=+o;renderQuiz()};
$('#quizReset').onclick=()=>{picked={};renderQuiz()};
renderMore();
