'use strict';
/* Screens, players, stars, sound and saved progress. Everything stays on this device. */
const KEY='ananse-maths-1',BANDS=[['Little','Ages 3 to 5'],['Middle','Ages 6 to 8'],['Big','Ages 9 to 12']];
const app=document.getElementById('app'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const newKid=(name,band)=>({name,band,stars:0,own:['sash'],wear:['sash'],skill:{},days:[]});
let S={cur:0,sound:true,voice:true,kids:[newKid('Friend',1)]};
try{const j=JSON.parse(localStorage.getItem(KEY));if(j&&j.kids&&j.kids.length)S=j}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const kid=()=>S.kids[S.cur]||S.kids[S.cur=0];
const sk=id=>kid().skill[id]||(kid().skill[id]={l:1,up:0,down:0,right:0,seen:0});
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};

/* sound: a small thumb-piano made in the browser, so nothing is downloaded */
let AC;const NOTES=[262,294,330,392,440,523,587,659,784,880,1047,1175,1319];
const tone=(f,t=0,d=.35,v=.18)=>{if(!S.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+d)}catch(e){}};
const tick=i=>tone(NOTES[Math.abs(Math.round(i||0))%13]),cheer=()=>[0,3,5,7].forEach((n,i)=>tone(NOTES[n+2],i*.1)),oops=()=>{tone(220,0,.25,.12);tone(185,.14,.3,.12)};
const speak=(t,force)=>{if(!S.voice&&!force)return;try{const u=new SpeechSynthesisUtterance(String(t).replace(/<[^>]+>/g,' ').replace(/GH₵(\d+)/g,'$1 cedis').replace(/−/g,' minus ').replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/%/g,' percent').replace(/=/g,' equals '));u.lang='en-GB';u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
const EAR='<svg viewBox="0 0 24 24" width="28" aria-hidden="true"><path d="M3 9V15H7L13 20V4L7 9Z" fill="currentColor"/><path d="M16 8Q19 12 16 16M18.5 5.5Q23.5 12 18.5 18.5" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
const starN=n=>`<span style="display:inline-flex;align-items:center;gap:6px"><span style="width:24px">${starPic(1)}</span>${n}</span>`;
const dots=l=>`<div class="dots" role="img" aria-label="Level ${l} of 5">${range(5,i=>`<i class="${i<l?'on':''}"></i>`).join('')}</div>`;

const scene=()=>`<svg class="scene" viewBox="0 0 1200 360" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
<circle cx="700" cy="150" r="92" fill="var(--sun)"/>
<path d="M0 262Q200 170 430 240T860 214T1200 236V360H0Z" fill="var(--hill2)"/>
<path d="M0 308Q300 238 640 296T1200 276V360H0Z" fill="var(--hill)"/>
<g><path d="M1010 330Q1030 210 1000 120L1036 142L1048 60L1070 134L1112 82L1092 170Q1086 250 1116 330Z" fill="#7a431c"/><path d="M1070 134L1112 82L1092 170Q1086 250 1116 330H1080Q1062 230 1070 134Z" fill="#5a2f12"/>
<path d="M880 118Q868 72 922 66Q940 22 1004 36Q1050 -6 1106 30Q1172 22 1178 76Q1214 108 1168 134Q1120 160 1078 128Q1030 158 986 128Q914 160 880 118Z" fill="#1f6b3b"/><path d="M880 118Q914 160 986 128Q1030 158 1078 128Q1120 160 1168 134Q1186 124 1190 108Q1130 124 1078 100Q1020 126 976 102Q920 126 880 118Z" fill="#17522d"/>
${[[930,92],[1010,74],[1090,80],[1140,104]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.26)">${FR.mango}</g>`).join('')}</g>
<g class="sway" style="transform-origin:930px 118px"><path d="M930 126V196" stroke="#fffdf6" stroke-width="4"/><g transform="translate(850 176) scale(.8)">${ananse(kid().wear)}</g></g>
</svg>`;

function home(){const k=kid();document.title='Ananse Maths';
 app.innerHTML=`<div class="hero"><div class="wrap top"><b>Ananse Maths</b><button class="plain" id="dress" aria-label="Stars and dressing up, ${k.stars} stars">${starN(k.stars)}</button><button class="plain" id="grown">Grown-ups</button></div>
 <div style="position:relative;display:flow-root">${scene()}<div class="say"><div class="wrap"><h1>${k.name==='Friend'?'Come and play':'Hello, '+esc(k.name)}</h1><p>Pick a game. Six questions, then stars for Ananse.</p></div></div></div></div>
 <div class="land"><div class="wrap"><div class="tabs">${BANDS.map((b,i)=>`<button aria-pressed="${k.band===i}" data-b="${i}">${b[0]}<small>${b[1]}</small></button>`).join('')}</div>
 <div class="tiles">${ACTS.filter(a=>a.band===k.band).map(a=>`<button class="tile" data-a="${a.id}"><div class="pic" style="background:${a.bg}">${svg('0 0 200 140',a.pic())}</div><span>${a.t}</span><small>${a.s}</small>${dots(sk(a.id).l)}</button>`).join('')}</div></div></div>`;
 $$(app,'[data-b]').forEach(b=>b.onclick=()=>{k.band=+b.dataset.b;save();tick(k.band*2);const y=scrollY;home();scrollTo(0,y)});
 $$(app,'[data-a]').forEach(b=>b.onclick=()=>play(ACTS.find(a=>a.id===b.dataset.a)));
 app.querySelector('#dress').onclick=dress;app.querySelector('#grown').onclick=gate}

let Q=null; /* the question on screen */
function play(act){const N=6,res=[];let tries,locked;scrollTo(0,0);
 app.innerHTML=`<div id="play"><div class="bar"><button class="plain" id="out">Back</button><div class="steps" id="steps">${range(N,()=>'<i></i>').join('')}</div></div><div class="ask"><button class="ear" aria-label="Read it aloud">${EAR}</button><h2 id="ask"></h2></div><div class="stage" id="stage"></div><div class="foot" role="status" aria-live="polite"></div></div>`;
 const st=app.querySelector('#stage'),foot=app.querySelector('.foot');app.querySelector('#out').onclick=()=>{try{speechSynthesis.cancel()}catch(e){}home()};
 app.querySelector('.ear').onclick=()=>speak(Q.say||Q.ask,true);
 const next=()=>{if(res.length===N)return end(act,res);tries=0;locked=false;Q=act.make(sk(act.id).l);foot.className='foot';app.querySelector('#ask').innerHTML=Q.ask;st.innerHTML=Q.html;st.scrollTop=0;scrollTo(0,0);Q.on(st,api);if(act.band===0)speak(Q.say||Q.ask)};
 const finish=(first,msg,ok)=>{locked=true;const s=sk(act.id);s.seen++;if(first){s.right++;s.up++;s.down=0;if(s.up>=3&&s.l<5){s.l++;s.up=0}}else{s.up=0;s.down++;if(s.down>=2&&s.l>1){s.l--;s.down=0}}
  res.push(first);$$(app,'#steps i')[res.length-1].className=first?'y':'t';save();
  foot.className='foot on '+(ok?'ok':'hint');foot.innerHTML=`<div><p>${msg}</p><button class="big">${res.length===N?'Finish':'Next'}</button></div>`;const b=foot.querySelector('button');b.onclick=next;b.focus({preventScroll:true})};
 const api={tick,speak:t=>{if(act.band===0)speak(t)},answer(ok,hint,done){if(locked)return;
  if(ok){cheer();const m=done||Q.done;finish(tries===0,m,true);speak(act.band===0?m:'');return}
  tries++;oops();st.classList.remove('shake');void st.offsetWidth;st.classList.add('shake');
  if(tries>=3){finish(false,`Good try. ${reveal(act,Q)}`,false);if(act.band===0)speak('Good try. '+reveal(act,Q));return}
  foot.className='foot on hint';foot.innerHTML=`<div><p>${hint}</p></div>`;if(act.band===0)speak(hint)}};
 next()}
const reveal=(a,q)=>({clock:()=>`${timeWords(...q.ans)} is ${q.ans[0]}:${String(q.ans[1]).padStart(2,'0')}.`,area:()=>`A farm ${q.ans[0]} wide and ${q.ans[1]} tall works.`,grid:()=>`He was at (${q.ans[0]}, ${q.ans[1]}).`,shapes:()=>`Let's look for shapes again.`,pattern:()=>`Let's try a new pattern.`,climb:()=>`The order is ${q.ans.join(', ')}.`,more:()=>`It was the ${q.ans} side.`,slide:()=>q.done,cards:()=>`Let's try a new total.`,share:()=>`Everyone gets ${q.ans}.`,frac:()=>q.done}[a.id]||(()=>`The answer is ${q.ans}.`))();

function end(act,res){const g=res.filter(Boolean).length,s=g===6?3:g>=4?2:1,k=kid();k.stars+=s;if(!k.days.includes(today()))k.days=[...k.days,today()].slice(-60);save();cheer();scrollTo(0,0);
 const nx=WEAR.find(w=>!k.own.includes(w.id));
 app.innerHTML=`<div id="play"><div class="end">${svg('0 0 200 200',ananse(k.wear),'an hop')}<h2>${s===3?'Brilliant!':s===2?'Well done!':'Good practice!'}</h2><div class="stars">${range(3,i=>starPic(i<s)).join('')}</div><p>${g} of 6 right first time. ${nx?(k.stars>=nx.cost?`You can get the ${nx.n.toLowerCase()} now.`:`${nx.cost-k.stars} more ${nx.cost-k.stars===1?'star':'stars'} for the ${nx.n.toLowerCase()}.`):'Ananse has everything!'}</p><div class="row"><button class="big" id="again">Play again</button><button class="plain" id="dr">Dress Ananse</button><button class="plain" id="hm">All games</button></div></div></div>`;
 app.querySelector('#again').onclick=()=>play(act);app.querySelector('#dr').onclick=dress;app.querySelector('#hm').onclick=home}

/* stars are never spent: reaching the number unlocks the item for good */
function dress(){const k=kid();WEAR.forEach(w=>{if(k.stars>=w.cost&&!k.own.includes(w.id))k.own.push(w.id)});save();
 app.innerHTML=`<div class="page wrap"><div class="top" style="padding:0"><button class="plain" id="b">Back</button><b></b><span class="plain">${starN(k.stars)}</span></div><h1>Dress Ananse</h1><div class="panel dress">${svg('0 0 200 200',ananse(k.wear))}<div class="wear">${WEAR.map(w=>{const o=k.own.includes(w.id);return `<button data-w="${w.id}" ${o?`aria-pressed="${k.wear.includes(w.id)}"`:'disabled style="opacity:.5"'}>${svg(w.vb,w.d)}${w.n}<small>${o?(k.wear.includes(w.id)?'Wearing':'Tap to wear'):w.cost+' stars'}</small></button>`}).join('')}</div></div></div>`;
 app.querySelector('#b').onclick=home;$$(app,'[data-w]').forEach(b=>b.onclick=()=>{const w=b.dataset.w;let n=k.wear.includes(w)?k.wear.filter(x=>x!==w):[...k.wear,w];if(w==='hat')n=n.filter(x=>x!=='crown');if(w==='crown')n=n.filter(x=>x!=='hat');k.wear=n;save();tick(4);dress()})}

function gate(){const a=R(12,19),b=R(6,9);app.innerHTML=`<div class="page wrap"><button class="plain" id="b">Back</button><h1>For grown-ups</h1><div class="panel" style="max-width:460px"><h2>What is ${a} × ${b}?</h2><p style="margin-bottom:14px">This keeps small fingers out of the settings.</p><div class="num"></div><div class="pad" style="margin-block:14px"></div><div class="row"><button class="step rub" style="background:var(--soft)">Clear</button><button class="big check">Open</button></div></div></div>`;app.querySelector('#b').onclick=home;numpad(app,{answer:ok=>ok?grown():oops()},a*b)}

function grown(){const k=kid(),tried=ACTS.filter(a=>k.skill[a.id]&&k.skill[a.id].seen),pc=a=>Math.round(100*k.skill[a.id].right/k.skill[a.id].seen);
 const weak=tried.filter(a=>k.skill[a.id].seen>=6&&pc(a)<60).sort((x,y)=>pc(x)-pc(y)).slice(0,2);
 app.innerHTML=`<div class="page wrap"><button class="plain" id="b">Back to games</button><h1>For grown-ups</h1>
 <div class="panel"><h2>Players on this device</h2><div class="kids">${S.kids.map((c,i)=>`<div><b>${esc(c.name)}</b><span>${BANDS[c.band][1]}</span>${i===S.cur?'<span class="plain">Playing now</span>':`<button class="plain" data-p="${i}">Switch</button>`}${S.kids.length>1?`<button class="plain" data-x="${i}">Remove</button>`:''}</div>`).join('')}</div>
 <form id="add" style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap"><label for="nick" style="flex:1 1 200px">${S.kids.length===1&&k.name==='Friend'?'What should Ananse call your child?':'Add another child (a nickname is enough)'}<input type="text" id="nick" maxlength="14" autocomplete="off"></label><button class="big" style="align-self:end">Save name</button></form></div>
 <div class="panel"><h2>How ${k.name==='Friend'?'your child':esc(k.name)} is doing</h2>${tried.length?`<p style="margin-bottom:10px">Played on ${k.days.length} ${k.days.length===1?'day':'days'}. ${weak.length?'Worth more practice: '+weak.map(a=>a.t).join(' and ')+'.':'Nothing stands out as a problem yet.'}</p>${tried.map(a=>`<div class="skill"><span>${a.t}</span>${dots(k.skill[a.id].l)}<em>${pc(a)}% first try</em></div>`).join('')}`:'<p>No games played yet. Levels and scores will show here after the first round.</p>'}</div>
 <div class="panel"><h2>Settings</h2><div class="set"><span>Sounds</span><button class="plain" id="snd" aria-pressed="${S.sound}">${S.sound?'On':'Off'}</button></div><div class="set"><span>Read questions aloud for ages 3 to 5</span><button class="plain" id="vo" aria-pressed="${S.voice}">${S.voice?'On':'Off'}</button></div></div>
 <div class="panel"><h2>Good to know</h2><p>The level rises after three right first tries in a row, and drops after two misses. There are no timers, adverts or purchases. Names and scores stay in this browser on this device and are not sent anywhere. Clearing the browser's data erases them.</p></div></div>`;
 scrollTo(0,0);app.querySelector('#b').onclick=home;
 app.querySelector('#snd').onclick=()=>{S.sound=!S.sound;save();grown()};app.querySelector('#vo').onclick=()=>{S.voice=!S.voice;save();grown()};
 $$(app,'[data-p]').forEach(b=>b.onclick=()=>{S.cur=+b.dataset.p;save();grown()});
 $$(app,'[data-x]').forEach(b=>b.onclick=()=>{if(b.dataset.sure){const i=+b.dataset.x,me=kid();S.kids.splice(i,1);S.cur=Math.max(0,S.kids.indexOf(me));save();grown()}else{b.dataset.sure=1;b.textContent='Tap again to erase'}});
 app.querySelector('#add').onsubmit=e=>{e.preventDefault();const n=app.querySelector('#nick').value.trim();if(!n)return;if(S.kids.length===1&&k.name==='Friend')k.name=n;else if(S.kids.length<8){S.kids.push(newKid(n,1));S.cur=S.kids.length-1}save();grown()}}

/* works offline once installed from its own web address */
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')&&!window.claude)navigator.serviceWorker.register('sw.js').catch(()=>{});
home();
