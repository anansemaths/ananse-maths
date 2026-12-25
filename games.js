'use strict';
/* Pictures, helpers and the 18 activities. Each activity makes a question for a level from 1 to 5. */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[R(0,a.length-1)];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const range=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const plural=(n,w)=>n+' '+(n===1?w:w==='mango'?'mangoes':w==='tomato'?'tomatoes':w+'s');

const svg=(vb,body,cls='')=>`<svg viewBox="${vb}" class="${cls}" aria-hidden="true">${body}</svg>`;
const FR={
 mango:'<path d="M50 14C82 10 92 42 80 66C70 88 38 94 22 76C6 56 20 20 50 14Z" fill="#ffab1f"/><path d="M80 66C70 88 38 94 22 76C44 82 66 66 74 34C86 44 85 56 80 66Z" fill="#e8622a"/><path d="M50 15C52 6 62 2 72 5C68 14 60 18 50 15Z" fill="#2f8f4e"/><ellipse cx="38" cy="36" rx="7" ry="11" fill="#ffd98a" transform="rotate(32 38 36)"/>',
 orange:'<circle cx="50" cy="54" r="37" fill="#ff8a1f"/><path d="M84 40A37 37 0 1 1 22 78A40 40 0 0 0 84 40Z" fill="#dd6212"/><path d="M50 18C54 6 66 4 74 8C70 18 60 22 50 18Z" fill="#2f8f4e"/><circle cx="36" cy="42" r="7" fill="#ffc27a"/>',
 tomato:'<ellipse cx="50" cy="56" rx="39" ry="34" fill="#e23b2a"/><path d="M86 44A39 34 0 1 1 20 74A44 36 0 0 0 86 44Z" fill="#b5261b"/><path d="M50 30L34 20L46 20L50 8L55 20L68 20Z" fill="#2f8f4e"/><ellipse cx="34" cy="46" rx="8" ry="5" fill="#ff9486"/>',
 fish:'<path d="M12 50C28 22 62 22 76 48L94 30L92 72L76 54C62 80 28 78 12 50Z" fill="#2f86c9"/><path d="M12 50C28 78 62 80 76 54C60 62 34 62 12 50Z" fill="#1d5f97"/><circle cx="30" cy="44" r="5" fill="#fff"/><circle cx="29" cy="44" r="2.5" fill="#2a1245"/>'
};
const fruit=k=>svg('0 0 100 100',FR[k]);
const poly=(n,r=44,off=-90)=>range(n,i=>{const a=(off+i*360/n)*Math.PI/180;return (50+r*Math.cos(a)).toFixed(1)+','+(50+r*Math.sin(a)).toFixed(1)}).join(' ');
const SH={
 circle:c=>`<circle cx="50" cy="50" r="42" fill="${c}"/>`,
 square:c=>`<rect x="14" y="14" width="72" height="72" fill="${c}"/>`,
 triangle:c=>`<polygon points="50,10 92,86 8,86" fill="${c}"/>`,
 rectangle:c=>`<rect x="6" y="28" width="88" height="44" fill="${c}"/>`,
 oval:c=>`<ellipse cx="50" cy="50" rx="45" ry="27" fill="${c}"/>`,
 pentagon:c=>`<polygon points="${poly(5)}" fill="${c}"/>`,
 hexagon:c=>`<polygon points="${poly(6)}" fill="${c}"/>`
};
const COL=['#c9341f','#2f86c9','#2f8f4e','#ff8a1f','#8a3fb0'];
const shape=(k,c,rot=0,s=1)=>svg('0 0 100 100',`<g transform="translate(50 50) rotate(${rot}) scale(${s}) translate(-50 -50)">${SH[k](c)}</g>`);
const starPic=on=>svg('0 0 100 100',`<path d="M50 6L63 36L96 39L71 61L79 93L50 76L21 93L29 61L4 39L37 36Z" fill="${on?'#ffb000':'#0002'}" stroke="${on?'#a8500a':'none'}" stroke-width="5" stroke-linejoin="round"/>`);

/* Ananse: our own spider, drawn in a 200 x 200 box */
const WEAR=[
 {id:'sash',vb:'44 96 110 62',n:'Kente sash',cost:0,d:'<g><path d="M52 118Q100 92 150 134L146 152Q98 112 48 136Z" fill="#ffb000"/><path d="M66 111L74 125M84 107L92 121M104 108L110 123M124 116L128 132" stroke="#c9341f" stroke-width="7"/><path d="M76 108L82 122M114 111L119 127" stroke="#2f8f4e" stroke-width="5"/></g>'},
 {id:'hat',vb:'38 4 124 54',n:'Straw hat',cost:10,d:'<ellipse cx="100" cy="44" rx="58" ry="11" fill="#d99a3c"/><path d="M68 42Q72 8 100 8T132 42Z" fill="#f0b955"/><path d="M69 34Q100 44 131 34L132 42Q100 51 68 42Z" fill="#c9341f"/>'},
 {id:'shades',vb:'54 56 92 38',n:'Sunglasses',cost:20,d:'<g fill="#111"><rect x="60" y="62" width="36" height="25" rx="10"/><rect x="104" y="62" width="36" height="25" rx="10"/><rect x="92" y="66" width="16" height="6"/></g><path d="M68 68L80 68M112 68L124 68" stroke="#7fd0ff" stroke-width="4" stroke-linecap="round"/>'},
 {id:'drum',vb:'140 110 56 74',n:'Talking drum',cost:35,d:'<g transform="translate(146 122)"><path d="M0 0H42Q28 28 42 56H0Q14 28 0 0Z" fill="#a8642a"/><path d="M4 2L16 28L4 54M21 2V54M38 2L27 28L38 54" stroke="#f6d8a0" stroke-width="2.5" fill="none"/><ellipse cx="21" cy="0" rx="22" ry="7" fill="#f6e2bd"/></g>'},
 {id:'boots',vb:'-2 144 44 44',n:'Football',cost:55,d:'<g transform="translate(20 166)"><circle r="19" fill="#fff" stroke="#2a1245" stroke-width="3"/><path d="M0 -8L8 -2L5 7H-5L-8 -2Z" fill="#2a1245"/><path d="M0 -8V-17M8 -2L17 -6M5 7L11 15M-5 7L-11 15M-8 -2L-17 -6" stroke="#2a1245" stroke-width="3"/></g>'},
 {id:'crown',vb:'52 0 96 52',n:'Gold crown',cost:80,d:'<path d="M64 46L58 10L82 28L100 4L118 28L142 10L136 46Z" fill="#ffb000" stroke="#a8500a" stroke-width="4" stroke-linejoin="round"/><circle cx="100" cy="34" r="6" fill="#c9341f"/><circle cx="78" cy="37" r="4" fill="#2f8f4e"/><circle cx="122" cy="37" r="4" fill="#2f8f4e"/>'}
];
const ananse=(wear=[],mood='happy')=>{
 const legs=[[48,96,14,66,8,104],[44,112,6,108,10,150],[52,130,20,146,28,186],[68,142,52,160,62,192]];
 const L=legs.map(l=>`<path d="M${l[0]} ${l[1]}Q${l[2]} ${l[3]} ${l[4]} ${l[5]}"/><path d="M${200-l[0]} ${l[1]}Q${200-l[2]} ${l[3]} ${200-l[4]} ${l[5]}"/>`).join('');
 return `<g fill="none" stroke="#3b1a10" stroke-width="10" stroke-linecap="round">${L}</g>
 <ellipse cx="100" cy="112" rx="58" ry="50" fill="#6d3420"/><path d="M156 100A58 50 0 0 1 52 134Q112 146 156 100Z" fill="#4a2013"/>
 <circle cx="100" cy="74" r="42" fill="#8a4629"/><path d="M142 74A42 42 0 0 1 66 98Q118 104 138 56Q142 64 142 74Z" fill="#6d3420"/>
 <ellipse cx="82" cy="73" rx="14" ry="16" fill="#fff"/><ellipse cx="118" cy="73" rx="14" ry="16" fill="#fff"/><circle cx="85" cy="75" r="7" fill="#2a1245"/><circle cx="115" cy="75" r="7" fill="#2a1245"/><circle cx="87" cy="72" r="2.5" fill="#fff"/><circle cx="117" cy="72" r="2.5" fill="#fff"/>
 ${mood==='happy'?'<path d="M82 94Q100 112 118 94Z" fill="#fff"/>':'<path d="M88 100H112" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'}
 ${WEAR.filter(w=>wear.includes(w.id)).map(w=>w.d).join('')}`};

/* small building helpers for questions */
const $$=(r,s)=>[...r.querySelectorAll(s)];
const opts=(list,ans,label=x=>x)=>`<div class="opts">${list.map(o=>`<button class="opt" data-v="${o}" aria-label="${o}">${label(o)}</button>`).join('')}</div>`;
const bindOpts=(root,api,ans,hint)=>$$(root,'.opt').forEach(b=>b.onclick=()=>{
 const ok=b.dataset.v===String(ans);b.classList.add(ok?'yes':'no');api.answer(ok,hint)});
const near=(n,lo,k=3)=>{const s=new Set([n]);let g=0;while(s.size<k&&g++<200){const v=n+R(-3,3);if(v>=lo)s.add(v)}return [...s].sort((a,b)=>a-b)};
const checkBtn='<button class="big check">Check</button>';
const frac=(a,b)=>`<span class="fx"><i>${a}</i><i>${b}</i></span>`;
const pressed=(b,v)=>b.setAttribute('aria-pressed',v);
const isOn=b=>b.getAttribute('aria-pressed')==='true';

const lineSvg=(lo,hi,pos,start)=>{const X=v=>20+(v-lo)*560/(hi-lo),big=hi-lo>20,st=big?5:1;let t='';
 for(let v=lo;v<=hi;v+=st){const m=big?v%10===0:v%5===0;t+=`<path d="M${X(v)} 100V${m?124:114}" stroke="currentColor" stroke-width="${m?5:3}"/>`+(m?`<text x="${X(v)}" y="150" text-anchor="middle" font-size="24" font-weight="800" fill="currentColor">${v}</text>`:'')}
 return svg('0 0 600 160',`<path d="M10 100H590" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>${t}<circle cx="${X(start)}" cy="100" r="8" fill="var(--red)"/><g transform="translate(${X(pos)-32} 26) scale(.33)">${ananse()}</g>`)};

const blockSvg=v=>{const h=Math.floor(v/100),t=Math.floor(v%100/10),o=v%10,c=(x,y,s,f)=>`<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${f}" stroke="#2a1245" stroke-width="1"/>`;
 return range(h,()=>`<svg viewBox="0 0 101 101" width="80" role="img" aria-label="one hundred">${range(100,i=>c(i%10*10+.5,Math.floor(i/10)*10+.5,10,'#c9341f')).join('')}</svg>`).join('')
 +range(t,()=>`<svg viewBox="0 0 11 101" width="13" role="img" aria-label="ten">${range(10,i=>c(.5,i*10+.5,10,'#ff8a1f')).join('')}</svg>`).join('')
 +`<span style="display:flex;flex-wrap:wrap;gap:4px;width:92px;align-content:flex-end">${range(o,()=>'<svg viewBox="0 0 11 11" width="15" role="img" aria-label="one">'+c(.5,.5,10,'#2f86c9')+'</svg>').join('')}</span>`};

const clockSvg=(h,m)=>{const p=(a,r)=>[150+r*Math.sin(a*Math.PI/180),150-r*Math.cos(a*Math.PI/180)];
 const ha=(h%12)*30+m/2,ma=m*6,[hx,hy]=p(ha,44),[mx,my]=p(ma,68);
 return `<circle cx="150" cy="150" r="142" fill="#c9341f"/><circle cx="150" cy="150" r="126" fill="#fffdf6"/>${range(60,i=>{const[a,b]=p(i*6,124),[c,d]=p(i*6,i%5?118:110);return `<path d="M${a} ${b}L${c} ${d}" stroke="#2a1245" stroke-width="${i%5?2:5}"/>`}).join('')}${range(12,i=>{const[x,y]=p((i+1)*30,92);return `<text x="${x}" y="${y+10}" text-anchor="middle" font-size="28" font-weight="800" fill="#2a1245">${i+1}</text>`}).join('')}
 <path d="M150 150L${hx} ${hy}" stroke="#2a1245" stroke-width="13" stroke-linecap="round"/><path d="M150 150L${mx} ${my}" stroke="#2f86c9" stroke-width="8" stroke-linecap="round"/><circle cx="${mx}" cy="${my}" r="13" fill="#2f86c9"/><circle cx="150" cy="150" r="10" fill="#2a1245"/>`};
const timeWords=(h,m)=>{const n=h%12+1;return m===0?`${h} o'clock`:m===30?`half past ${h}`:m===15?`quarter past ${h}`:m===45?`quarter to ${n}`:m<30?`${m} minutes past ${h}`:`${60-m} minutes to ${n}`};

const noteCol={1:'#e9b949',2:'#d7dbe2',5:'#7fb2e5',10:'#f2a65a',20:'#b99be0',50:'#8fcf9b'};
const money=(v,i)=>`<button class="money ${v<5?'coin':'note'}" style="background:${noteCol[v]}" data-v="${v}" ${i!=null?`data-i="${i}" aria-label="Take back ${v} cedis"`:`aria-label="Add ${v} cedis"`}>${v<5?v:'₵'+v}</button>`;

const numpad=(root,api,ans,hint,max=4)=>{let v='';const out=root.querySelector('.num'),show=()=>out.textContent=v||'?';
 const p=root.querySelector('.pad');p.innerHTML=range(10,i=>`<button data-k="${(i+1)%10}">${(i+1)%10}</button>`).join('');
 p.onclick=e=>{const k=e.target.dataset.k;if(k!=null&&v.length<max){v+=k;show()}};
 root.querySelector('.rub').onclick=()=>{v='';show()};
 root.querySelector('.check').onclick=()=>{if(!v)return;api.answer(+v===ans,hint);if(+v!==ans){v='';show()}};show()};

const ACTS=[
/* ---------- ages 3 to 5 ---------- */
{id:'count',band:0,t:'Count the mangoes',s:'Counting to 15',bg:'#ffd35c',pic:()=>range(3,i=>`<g transform="translate(${i*62+4} ${i%2?6:26}) scale(.72)">${FR.mango}</g>`).join(''),
 make(l){const n=R(l===1?1:l,[3,5,8,10,15][l-1]),k=pick(['mango','orange','tomato']);
  return{ans:n,ask:`How many ${k==='mango'?'mangoes':k==='tomato'?'tomatoes':'oranges'}?`,done:`Yes! ${plural(n,k)}.`,
  html:`<div class="count">${range(n,()=>`<button class="fruit" aria-label="Count this one">${fruit(k)}</button>`).join('')}</div>${opts(near(n,1),n)}`,
  on(r,a){let c=0;$$(r,'.fruit').forEach(b=>b.onclick=()=>{if(b.lastChild.tagName==='EM')return;b.insertAdjacentHTML('beforeend',`<em>${++c}</em>`);a.speak(c);a.tick(c)});bindOpts(r,a,n,'Tap each one to count it.')}}}},
{id:'feed',band:0,t:'Feed Ananse',s:'Give the right number',bg:'#ff9d6b',pic:()=>`<g transform="translate(60 0) scale(.62)">${ananse()}</g><g transform="translate(4 70) scale(.5)">${FR.mango}</g>`,
 make(l){const n=R(l===1?1:2,[3,5,7,10,12][l-1]),k=pick(['mango','orange','fish']),tot=n+R(2,3);
  return{ans:n,ask:`Give Ananse ${k==='fish'?n+' fish':plural(n,k)}.`,done:`Yum! You gave ${n}.`,
  html:`<div class="row" style="gap:16px;flex-wrap:nowrap;width:100%">${svg('0 0 200 200',ananse(),'an')}<div class="pile basket" aria-label="Basket"></div></div><div class="pile tray">${range(tot,()=>`<button class="fruit" aria-label="Move this one">${fruit(k)}</button>`).join('')}</div>${checkBtn}`,
  on(r,a){r.querySelector('.an').style.width='38%';const B=r.querySelector('.basket'),T=r.querySelector('.tray');$$(r,'.fruit').forEach(b=>b.onclick=()=>{(b.parentNode===T?B:T).append(b);b.focus();const c=B.children.length;a.speak(c||'none');a.tick(c)});
   r.querySelector('.check').onclick=()=>{const c=B.children.length;a.answer(c===n,c<n?`That is ${c}. Ananse wants more.`:`That is ${c}. That is too many. Tap one to take it back.`)}}}}},
{id:'more',band:0,t:'More or fewer',s:'Compare two groups',bg:'#8fd0f5',pic:()=>range(4,i=>`<g transform="translate(${i%2*44+4} ${Math.floor(i/2)*52+18}) scale(.48)">${FR.orange}</g>`).join('')+`<g transform="translate(128 42) scale(.5)">${FR.orange}</g>`,
 make(l){const hi=[5,7,9,12,15][l-1],gap=[3,2,2,1,1][l-1];let x=R(1,hi-gap),y=R(x+gap,Math.min(hi,x+gap+2));const few=l>1&&Math.random()<.45,k=pick(['mango','orange','tomato','fish']);if(Math.random()<.5)[x,y]=[y,x];const ans=(few?x<y:x>y)?'left':'right';
  return{ans,ask:`Which side has ${few?'fewer':'more'}?`,done:`Yes! ${few?Math.min(x,y):Math.max(x,y)} is ${few?'fewer':'more'} than ${few?Math.max(x,y):Math.min(x,y)}.`,
  html:`<div class="two">${[['left',x],['right',y]].map(([s,c])=>`<button class="pile opt2" data-v="${s}" aria-label="${s} side, ${c}">${range(c,()=>fruit(k)).join('')}</button>`).join('')}</div>`,
  on(r,a){$$(r,'.opt2').forEach(b=>b.onclick=()=>a.answer(b.dataset.v===ans,'Count both sides, then choose.'))}}}},
{id:'shapes',band:0,t:'Shape hunt',s:'Find every one',bg:'#c8a2ea',pic:()=>`<g transform="translate(6 30) scale(.6)">${SH.triangle('#c9341f')}</g><g transform="translate(72 34) scale(.56)">${SH.circle('#2f86c9')}</g><g transform="translate(134 36) scale(.54)">${SH.square('#2f8f4e')}</g>`,
 make(l){const names=['circle','square','triangle','rectangle','oval','pentagon','hexagon'].slice(0,l+2),w=pick(names),n=R(2,4);
  /* a square is also a rectangle, so the two never share a question */
  const others=names.filter(x=>x!==w&&!(w==='rectangle'&&x==='square')&&!(w==='square'&&x==='rectangle')&&!(w==='oval'&&x==='circle'));
  const list=shuf([...range(n,()=>w),...range(8-n,()=>pick(others))]);
  return{ans:w,list,ask:`Tap every ${w}.`,done:`Yes! You found all ${n}.`,
  html:`<div class="shapes">${list.map((s,i)=>`<button data-v="${s}" aria-pressed="false" aria-label="Shape ${i+1}">${shape(s,pick(COL),l>2?R(-25,25):0,l>1?R(65,95)/100:.9)}</button>`).join('')}</div>${checkBtn}`,
  on(r,a){const b=$$(r,'.shapes button');b.forEach(x=>x.onclick=()=>{pressed(x,!isOn(x));a.tick(3)});
   r.querySelector('.check').onclick=()=>a.answer(b.every(x=>isOn(x)===(x.dataset.v===w)),b.some(x=>isOn(x)&&x.dataset.v!==w)?`One of those is not a ${w}. Tap it to let go.`:`There are more to find.`)}}}},
{id:'pattern',band:0,t:'What comes next?',s:'Patterns',bg:'#9ddc9b',pic:()=>range(4,i=>`<g transform="translate(${i*49+4} 52) scale(.44)">${i%2?SH.triangle('#2f8f4e'):SH.circle('#c9341f')}</g>`).join(''),
 make(l){const unit=pick([['AB'],['AB','ABB'],['AAB','ABB'],['ABC','AAB'],['ABC','AABB','ABCB']][l-1]),ks=shuf(['circle','square','triangle','hexagon']).slice(0,3),cs=shuf(COL).slice(0,3),len=unit.length===4?7:unit.length*2+R(0,1);
  const at=i=>unit.charCodeAt(i%unit.length)-65,ans=at(len),p=i=>shape(ks[i],cs[i]);
  return{ans,ask:'What comes next?',done:'Yes! You saw the pattern.',html:`<div class="train">${range(len,i=>`<span>${p(at(i))}</span>`).join('')}<span>?</span></div><div class="opts">${shuf([0,1,2]).map(i=>`<button class="opt" data-v="${i}" aria-label="${ks[i]}">${p(i)}</button>`).join('')}</div>`,
  on(r,a){bindOpts(r,a,ans,'Say the shapes out loud from the start.')}}}},
{id:'climb',band:0,t:'Climb the web',s:'Numbers in order',bg:'#ffd35c',pic:()=>`<g stroke="#fff" stroke-width="4" fill="none"><path d="M100 2V138M20 20L180 120M180 20L20 120"/><path d="M100 30L140 46V94L100 110L60 94V46Z"/></g>${[[100,30,3],[60,94,1],[140,94,2]].map(([x,y,n])=>`<circle cx="${x}" cy="${y}" r="19" fill="#c9341f"/><text x="${x}" y="${y+8}" text-anchor="middle" font-size="24" font-weight="800" fill="#fff">${n}</text>`).join('')}`,
 make(l){const n=[4,5,7,8,10][l-1],s=l<4?1:R(2,10),nums=range(n,i=>s+i),slots=shuf(range(12)).slice(0,n),pos=slots.map(q=>[q%4*25+4+R(0,5),Math.floor(q/4)*33+3+R(0,7)]);
  return{ans:nums,ask:`Tap the numbers in order. Start at ${s}.`,done:`You climbed to ${s+n-1}!`,html:`<div class="bub"><svg></svg>${nums.map((v,i)=>`<button data-v="${v}" style="left:${pos[i][0]}%;top:${pos[i][1]}%">${v}</button>`).join('')}</div>`,
  on(r,a){let k=0,last=null;const box=r.querySelector('.bub'),sv=box.querySelector('svg');$$(r,'.bub button').forEach(b=>b.onclick=()=>{if(b.classList.contains('done'))return;if(+b.dataset.v!==nums[k]){a.answer(false,`Look for ${nums[k]}.`);return}
   b.classList.add('done');const c=[b.offsetLeft+32,b.offsetTop+32];if(last)sv.insertAdjacentHTML('beforeend',`<path d="M${last}L${c}" stroke="var(--red)" stroke-width="5" stroke-linecap="round"/>`);last=c;a.speak(nums[k]);a.tick(k);if(++k===n)a.answer(true)})}}}},
/* ---------- ages 6 to 8 ---------- */
{id:'jump',band:1,t:'Number line hops',s:'Add and take away',bg:'#9ddc9b',pic:()=>`<path d="M6 116H194" stroke="#2a1245" stroke-width="6"/>${range(7,i=>`<path d="M${16+i*28} 108V126" stroke="#2a1245" stroke-width="4"/>`).join('')}<path d="M44 104Q72 40 100 104Q128 40 156 104" fill="none" stroke="#c9341f" stroke-width="6" stroke-dasharray="4 10" stroke-linecap="round"/><g transform="translate(128 34) scale(.32)">${ananse()}</g>`,
 make(l){const big=l>3,hi=big?100:20,sub=l>1&&Math.random()<.5;let s,d;if(l===5){s=R(21,79);d=R(11,20)}else if(l===4){s=R(2,7)*10+R(0,5);d=pick([10,20,11,12])}else{const m=[10,15,20][l-1];s=sub?R(6,m):R(1,m-5);d=R(2,sub?Math.min(s,9):Math.min(9,m-s))}
  const e=sub?s-d:s+d;return{ans:e,start:s,ask:`Ananse is on ${s}. Hop ${sub?'back':'on'} ${d}. Where does he land?`,done:`${s} ${sub?'−':'+'} ${d} = ${e}`,
  html:`<div class="ln" style="width:100%"></div><div class="num"></div><div class="row">${(big?[-10,-1,1,10]:[-1,1]).map(v=>`<button class="step" data-v="${v}">${v<0?'− ':'+ '}${Math.abs(v)}</button>`).join('')}</div>${checkBtn}`,
  on(r,a){let p=s;const draw=()=>{r.querySelector('.ln').innerHTML=lineSvg(0,hi,p,s);r.querySelector('.num').textContent=p};draw();$$(r,'.step').forEach(b=>b.onclick=()=>{p=Math.max(0,Math.min(hi,p+ +b.dataset.v));draw();a.tick(p%12)});r.querySelector('.check').onclick=()=>a.answer(p===e,`Start at the red dot on ${s} and hop ${sub?'left':'right'} ${d} times.`)}}}},
{id:'tens',band:1,t:'Tens and ones',s:'Build a number',bg:'#ff9d6b',pic:()=>range(3,i=>`<g transform="translate(${24+i*30} 14)">${range(10,j=>`<rect y="${j*11}" width="20" height="11" fill="#c9341f" stroke="#fffdf6"/>`).join('')}</g>`).join('')+range(4,i=>`<rect x="${128+i%2*26}" y="${76+Math.floor(i/2)*26}" width="20" height="20" fill="#2f86c9"/>`).join(''),
 make(l){const n=R(...[[11,19],[20,50],[34,99],[101,299],[210,599]][l-1]),H=l>3;const hs=Math.floor(n/100),t=Math.floor(n%100/10),o=n%10;
  return{ans:n,ask:`Build ${n}.`,done:`${n} is ${H?hs+' hundreds, ':''}${t} tens and ${o} ones.`.replace(/\b1 (hundred|ten|one)s/g,'1 $1'),
  html:`<div class="blocks"></div><div class="num"></div><div class="row">${[...(H?[100]:[]),10,1].map(v=>`<button class="step" data-v="${v}">+ ${v}</button><button class="step" data-v="-${v}" style="background:var(--soft)">− ${v}</button>`).join('')}</div>${checkBtn}`,
  on(r,a){let v=0;const c={100:0,10:0,1:0},draw=()=>{v=c[100]*100+c[10]*10+c[1];r.querySelector('.blocks').innerHTML=blockSvg(v);r.querySelector('.num').textContent=v};draw();$$(r,'.step').forEach(b=>b.onclick=()=>{const d=+b.dataset.v,k=Math.abs(d);c[k]=Math.max(0,Math.min(9,c[k]+Math.sign(d)));draw();a.tick(c[k])});r.querySelector('.check').onclick=()=>a.answer(v===n,`${n} has ${t} in the tens place and ${o} in the ones place.`)}}}},
{id:'market',band:1,t:'Market day',s:'Pay in cedis',bg:'#ffd35c',pic:()=>`<path d="M20 40H180L190 66H10Z" fill="#c9341f"/><path d="M46 40L40 66H70L72 40ZM100 40H128L134 66H104Z" fill="#fffdf6"/><path d="M20 66V134M180 66V134" stroke="#7a431c" stroke-width="8"/><rect x="14" y="100" width="172" height="34" fill="#a8642a"/>${['tomato','orange','mango'].map((k,i)=>`<g transform="translate(${30+i*50} 66) scale(.4)">${FR[k]}</g>`).join('')}`,
 make(l){const ch=l===5,item=pick(['a pineapple','a bag of rice','tomatoes','a loaf of bread','smoked fish','a ball','a pencil case']);let n,paid;if(ch){paid=pick([20,50]);n=R(3,paid-3)}else n=R(...[[2,9],[6,19],[12,39],[25,99]][l-1]);const ans=ch?paid-n:n;
  return{ans,ask:ch?`You sell ${item} for GH₵${n}. The customer gives GH₵${paid}. Give the change.`:`Buy ${item} for GH₵${n}. Pay the exact money.`,say:ch?`You sell ${item} for ${n} cedis. The customer gives ${paid} cedis. Give the change.`:`Buy ${item} for ${n} cedis. Pay the exact money.`,done:ch?`${paid} − ${n} = ${ans}. Good change!`:`Exactly GH₵${n}. Thank you!`,
  html:`<div class="pile hand" aria-label="Money on the table"></div><div class="num"></div><div class="row purse">${[1,2,5,10,20,50].filter(v=>l>2||v<=20).map(v=>money(v)).join('')}</div>${checkBtn}`,
  on(r,a){let h=[];const sum=()=>h.reduce((x,y)=>x+y,0),draw=()=>{r.querySelector('.hand').innerHTML=h.map(money).join('')||'<span>Tap money to put it here. Tap again to take it back.</span>';r.querySelector('.num').textContent='GH₵'+sum()};draw();
   r.querySelector('.purse').onclick=e=>{const b=e.target.closest('button');if(b&&h.length<14){h.push(+b.dataset.v);h.sort((x,y)=>y-x);draw();a.tick(4)}};
   r.querySelector('.hand').onclick=e=>{const b=e.target.closest('button');if(b){h.splice(+b.dataset.i,1);draw();a.tick(1)}};
   r.querySelector('.check').onclick=()=>a.answer(sum()===ans,ch?`Count up from ${n} until you reach ${paid}.`:sum()<n?`You need GH₵${n-sum()} more.`:`That is GH₵${sum()-n} too much.`)}}}},
{id:'clock',band:1,t:'Set the clock',s:'Telling the time',bg:'#8fd0f5',pic:()=>`<g transform="translate(32 2) scale(.45)">${clockSvg(3,0)}</g>`,
 make(l){const h=R(1,12),m=pick([[0],[0,30],[0,15,30,45],[5,10,20,25,40,50],[5,10,20,25,35,40,50,55]][l-1]);
  return{ans:[h,m],ask:`Make the clock say ${timeWords(h,m)}.`,done:`${h}:${String(m).padStart(2,'0')} is ${timeWords(h,m)}.`,
  html:`<svg viewBox="0 0 300 300" class="gridb clk" style="max-width:290px;cursor:grab" role="img" aria-label="Clock"></svg><div class="row" style="max-width:270px"><button class="step" data-v="-60">− hour</button><button class="step" data-v="60">+ hour</button><button class="step" data-v="-5">− 5 min</button><button class="step" data-v="5">+ 5 min</button></div>${checkBtn}`,
  on(r,a){let t=720;const c=r.querySelector('.clk'),draw=()=>{t=(t+720)%720;c.innerHTML=clockSvg(Math.floor(t/60)||12,t%60)};draw();
   const move=e=>{const b=c.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,m=Math.round(((Math.atan2(x,-y)*180/Math.PI+360)%360)/30)%12*5;let d=m-t%60;if(d>30)d-=60;if(d<-30)d+=60;if(d){t+=d;draw();a.tick(m/5)}};
   c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);move(e);c.onpointermove=move};c.onpointerup=c.onpointercancel=()=>c.onpointermove=null;
   $$(r,'.step').forEach(b=>b.onclick=()=>{t+=+b.dataset.v;draw();a.tick(5)});
   r.querySelector('.check').onclick=()=>a.answer(t===(h%12)*60+m,`The long blue hand shows minutes. It should point to ${m/5||12}. The short hand shows the hour.`)}}}},
{id:'share',band:1,t:'Share fairly',s:'First steps in division',bg:'#c8a2ea',pic:()=>range(3,i=>`<ellipse cx="${36+i*64}" cy="104" rx="29" ry="15" fill="#fffdf6"/><g transform="translate(${18+i*64} 64) scale(.36)">${FR.orange}</g>`).join('')+`<g transform="translate(78 8) scale(.42)">${FR.orange}</g>`,
 make(l){const p=l<3?R(2,3):R(3,4),e=R(2,[3,4,5,6,8][l-1]),n=p*e,k=pick(['orange','mango']);
  return{ans:e,p,ask:`Share ${plural(n,k)} fairly between ${p} friends.`,done:`${n} ÷ ${p} = ${e}. Everyone gets ${e}.`,
  html:`<div class="num"></div><div class="plates">${range(p,i=>`<button aria-label="Plate ${i+1}"></button>`).join('')}</div><div class="row"><button class="step undo" style="background:var(--soft)">Start again</button>${checkBtn}</div>`,
  on(r,a){let c=Array(p).fill(0),left=n;const b=$$(r,'.plates button'),draw=()=>{b.forEach((x,i)=>{x.innerHTML=range(c[i],()=>fruit(k)).join('');x.setAttribute('aria-label',`Plate ${i+1}, ${c[i]}`)});r.querySelector('.num').textContent=left?`${left} left`:'All shared'};draw();b.forEach((x,i)=>x.onclick=()=>{if(left){left--;c[i]++;draw();a.tick(c[i])}});r.querySelector('.undo').onclick=()=>{c.fill(0);left=n;draw()};r.querySelector('.check').onclick=()=>a.answer(!left&&c.every(x=>x===e),left?'Keep going until none are left. Tap a plate to give one.':'The plates are not equal. Start again and give one to each in turn.')}}}},
{id:'cards',band:1,t:'Make the total',s:'Number bonds',bg:'#ff9d6b',pic:()=>[[7,24,-8],[3,84,4],[10,140,10]].map(([n,x,a],i)=>`<g transform="translate(${x} 34) rotate(${a})"><rect width="46" height="70" rx="10" fill="${i===2?'#c9341f':'#fffdf6'}"/><text x="23" y="46" text-anchor="middle" font-size="30" font-weight="800" fill="${i===2?'#fff':'#2a1245'}">${n}</text></g>`).join(''),
 make(l){const k=l<3?2:l<5?R(2,3):3,m=[8,10,12,25,40][l-1],w=range(k,()=>R(1,m)),t=w.reduce((x,y)=>x+y,0),cards=shuf([...w,...range(6-k,()=>R(1,m))]);
  return{ans:t,list:cards,ask:`Pick cards that make ${t}.`,done:`${w.length} cards or more, and they make ${t}.`,html:`<div class="cards">${cards.map(c=>`<button aria-pressed="false" data-v="${c}">${c}</button>`).join('')}</div><div class="num">0</div>${checkBtn}`,
  on(r,a){const b=$$(r,'.cards button'),on=()=>b.filter(isOn).map(x=>+x.dataset.v),sum=()=>on().reduce((x,y)=>x+y,0);b.forEach(x=>x.onclick=()=>{pressed(x,!isOn(x));r.querySelector('.num').textContent=on().join(' + ')||0;a.tick(3)});r.querySelector('.check').onclick=()=>{const s=sum(),c=on();this_done=`${c.join(' + ')} = ${s}`;a.answer(s===t,s<t?`Your cards make ${s}. You need ${t-s} more.`:`Your cards make ${s}. That is ${s-t} too many.`,this_done)}}}}},
/* ---------- ages 9 to 12 ---------- */
{id:'times',band:2,t:'Times table drum',s:'Tables 2 to 12',bg:'#ff9d6b',pic:()=>`<g transform="translate(16 20) scale(1.5 1.7)"><path d="M0 0H42Q28 28 42 56H0Q14 28 0 0Z" fill="#a8642a"/><path d="M4 2L16 28L4 54M21 2V54M38 2L27 28L38 54" stroke="#f6d8a0" stroke-width="2.5" fill="none"/><ellipse cx="21" cy="0" rx="22" ry="7" fill="#f6e2bd"/></g><text x="140" y="90" text-anchor="middle" font-size="44" font-weight="800" fill="#2a1245">7×8</text>`,
 make(l){const a1=pick([[2,5,10],[3,4],[6,7],[8,9],[11,12,7,8]][l-1]),b=R(2,l<2?10:12),div=l>1&&Math.random()<.35,p=a1*b;
  return{ans:div?b:p,ask:div?`${p} ÷ ${a1} = ?`:`${a1} × ${b} = ?`,say:div?`What is ${p} divided by ${a1}?`:`What is ${a1} times ${b}?`,done:div?`${p} ÷ ${a1} = ${b}`:`${a1} × ${b} = ${p}`,
  html:`<div class="arr" style="width:100%"></div><div class="num"></div><div class="pad"></div><div class="row"><button class="step rub" style="background:var(--soft)">Clear</button><button class="step dots1">Show dots</button>${checkBtn}</div>`,
  on(r,a){numpad(r,a,div?b:p,div?`Think: ${a1} times what makes ${p}?`:`Try ${a1} × ${b-1} = ${a1*(b-1)}, then add ${a1} more.`);r.querySelector('.dots1').onclick=()=>{r.querySelector('.arr').innerHTML=svg(`0 0 ${b*22} ${a1*22}`,range(p,i=>`<circle cx="${i%b*22+11}" cy="${Math.floor(i/b)*22+11}" r="8" fill="${Math.floor(i/b)%2?'#c9341f':'#ff8a1f'}"/>`).join(''));r.querySelector('.arr svg').style.cssText='max-height:180px;margin:auto'}}}}},
{id:'frac',band:2,t:'Fraction loaf',s:'Shade and compare',bg:'#ffd35c',pic:()=>`<path d="M14 100V62Q14 34 44 34H156Q186 34 186 62V100Z" fill="#a8642a"/><path d="M14 100V66Q14 44 44 44H100V100Z" fill="#f6d8a0"/><path d="M57 40V100M100 36V100M143 40V100" stroke="#6b3a14" stroke-width="5"/>`,
 make(l){let d,n,q,done;if(l<3){d=R(2,l===1?5:8);n=R(1,d-1);q=`Shade ${frac(n,d)} of the loaf.`;done=`${n} of ${d} equal parts.`}
  else if(l<5){const b=R(2,4),a=R(1,b-1),k=l===3?2:3;d=b*k;n=a*k;q=`Shade the same amount as ${frac(a,b)}.`;done=`${a}/${b} is the same as ${n}/${d}.`;var say=`Shade the same amount as ${a} out of ${b}.`}
  else{const c=pick([[1,2,1,4,4],[1,2,1,3,6],[1,4,3,8,8],[1,3,1,6,6],[2,5,1,10,10],[1,2,2,5,10],[1,3,1,4,12]]);d=c[4];n=c[0]*d/c[1]+c[2]*d/c[3];q=`Shade ${frac(c[0],c[1])} + ${frac(c[2],c[3])} of the loaf.`;done=`Together that is ${n}/${d}.`;say=`Shade ${c[0]} over ${c[1]}, plus ${c[2]} over ${c[3]}.`}
  return{ans:n,ask:q,say:say||`Shade ${n} out of ${d} equal parts.`,done,html:`<div class="frac">${range(d,i=>`<button aria-pressed="false" aria-label="Part ${i+1} of ${d}"></button>`).join('')}</div><div class="num"></div>${checkBtn}`,
  on(r,a){const b=$$(r,'.frac button'),c=()=>b.filter(isOn).length,s=()=>r.querySelector('.num').innerHTML=frac(c(),d);s();b.forEach(x=>x.onclick=()=>{pressed(x,!isOn(x));s();a.tick(c())});r.querySelector('.check').onclick=()=>a.answer(c()===n,l<3?`The bottom number is ${d}, so there are ${d} parts. Shade ${n}.`:l<5?`The loaf has ${d} parts now. How many parts make the same amount?`:`Change both fractions so the bottom number is ${d}, then add the tops.`)}}}},
{id:'area',band:2,t:'Plan the farm',s:'Area and perimeter',bg:'#9ddc9b',pic:()=>`<g transform="translate(20 14)">${range(40,i=>`<rect x="${i%8*20}" y="${Math.floor(i/8)*22}" width="19" height="21" fill="${i%8<5&&i<24?'#2f8f4e':'#d9f2d3'}"/>`).join('')}</g>`,
 make(l){const w=R(2,[5,8,8,8,8][l-1]),h=R(2,[4,6,6,6,6][l-1]),A=w*h,P=2*(w+h),per=l===3||(l===2&&Math.random()<.4),both=l>3;
  return{ans:[w,h],ask:both?`Mark a farm with area ${A} squares and perimeter ${P}.`:per?`Mark a farm with a perimeter of ${P}.`:`Mark a farm with an area of ${A} squares.`,done:'That farm works!',
  html:`<svg viewBox="0 0 402 302" class="gridb farm" role="img" aria-label="Grid 8 by 6"></svg><p class="read" style="font-weight:800;font-size:20px;text-align:center"></p><p style="text-align:center">Drag across the field to mark a rectangle.</p>${checkBtn}`,
  on(r,a){let s=null,e=null;const g=r.querySelector('.farm'),W=()=>s?Math.abs(s[0]-e[0])+1:0,H=()=>s?Math.abs(s[1]-e[1])+1:0;
   const draw=()=>{const x0=s?Math.min(s[0],e[0]):9,y0=s?Math.min(s[1],e[1]):9;g.innerHTML=range(48,i=>{const x=i%8,y=Math.floor(i/8),on=x>=x0&&x<x0+W()&&y>=y0&&y<y0+H();return `<rect x="${x*50+2}" y="${y*50+2}" width="48" height="48" rx="6" fill="${on?'#2f8f4e':'light-dark(#d9f2d3,#2c4a5a)'}"/>`+(on?`<path d="M${x*50+26} ${y*50+40}V22M${x*50+26} ${y*50+30}Q${x*50+12} ${y*50+26} ${x*50+14} ${y*50+14}Q${x*50+26} ${y*50+16} ${x*50+26} ${y*50+30}" stroke="#d9f2d3" stroke-width="4" fill="none"/>`:'')}).join('');
    r.querySelector('.read').textContent=s?(l<3?`${W()} wide, ${H()} tall`:`${W()} by ${H()}`):'No farm yet'};draw();
   const cell=v=>{const b=g.getBoundingClientRect();return[Math.max(0,Math.min(7,Math.floor((v.clientX-b.left)/b.width*8))),Math.max(0,Math.min(5,Math.floor((v.clientY-b.top)/b.height*6)))]};
   g.onpointerdown=v=>{g.setPointerCapture(v.pointerId);s=e=cell(v);draw();a.tick(2);g.onpointermove=m=>{const c=cell(m);if(c+''!==e+''){e=c;draw();a.tick(W()+H())}}};g.onpointerup=g.onpointercancel=()=>g.onpointermove=null;
   r.querySelector('.check').onclick=()=>{if(!s)return;const x=W()*H(),y=2*(W()+H());a.answer((per?true:x===A)&&(per||both?y===P:true),per?`Your perimeter is ${W()} + ${H()} + ${W()} + ${H()} = ${y}.`:both?`Yours has area ${x} and perimeter ${y}.`:`Yours is ${W()} × ${H()} = ${x} squares.`,per?`${W()} + ${H()} + ${W()} + ${H()} = ${y}`:`${W()} × ${H()} = ${x} squares`)}}}}},
{id:'grid',band:2,t:'Web map',s:'Coordinates',bg:'#8fd0f5',pic:()=>`<path d="M30 8V124H190" stroke="#2a1245" stroke-width="6" fill="none"/><g stroke="#fffdf6" stroke-width="3">${range(4,i=>`<path d="M${62+i*32} 8V120M34 ${92-i*26}H190"/>`).join('')}</g><g transform="translate(98 14) scale(.28)">${ananse()}</g>`,
 make(l){const neg=l>2,lo=neg?-4:0,hi=neg?4:l===1?5:8,x=R(lo,hi),y=R(lo,hi);let ask=`Ananse hides at (${x}, ${y}). Tap the spot.`,hint=`Go ${Math.abs(x)} ${x<0?'left':'right'} from the middle first, then ${Math.abs(y)} ${y<0?'down':'up'}.`;
  if(!neg)hint=`Go ${x} to the right first, then ${y} up.`;
  if(l===5){let sx,sy;do{sx=R(-4,4);sy=R(-4,4)}while(sx===x||sy===y);ask=`Start at (${sx}, ${sy}). Go ${Math.abs(x-sx)} ${x<sx?'left':'right'} and ${Math.abs(y-sy)} ${y<sy?'down':'up'}. Tap where you land.`;hint=`Put your finger on (${sx}, ${sy}) and move one line at a time.`}
  return{ans:[x,y],lo,hi,ask:ask.replace(/\((-?\d+), (-?\d+)\)/g,'<span style="white-space:nowrap">($1, $2)</span>'),say:ask.replace(/\((-?\d+), (-?\d+)\)/g,'$1, $2').replace(/-(\d)/g,'minus $1'),done:`Found him at (${x}, ${y})!`,html:`<svg viewBox="0 0 400 400" class="gridb map" role="img" aria-label="Coordinate grid"></svg>`,
  on(r,a){const g=r.querySelector('.map'),n=hi-lo,u=340/n,X=v=>38+(v-lo)*u,Y=v=>362-(v-lo)*u;let p=null;
   const draw=(win)=>{g.innerHTML=range(n+1,i=>{const v=lo+i,ax=v===0;return `<path d="M${X(v)} ${Y(lo)}V${Y(hi)}M${X(lo)} ${Y(v)}H${X(hi)}" stroke="currentColor" stroke-opacity="${ax?1:.25}" stroke-width="${ax?4:2}"/>${neg&&v===0?'':`<text x="${X(v)}" y="${Y(0)+25}" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor">${v}</text><text x="${X(0)-9}" y="${Y(v)+6}" text-anchor="end" font-size="18" font-weight="800" fill="currentColor">${v}</text>`}`}).join('')+(p?`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="11" fill="var(--red)"/>`:'')+(win?`<g transform="translate(${X(x)-30} ${Y(y)-32}) scale(.3)">${ananse()}</g>`:'')};draw();
   g.onclick=e=>{const b=g.getBoundingClientRect(),q=(v,o,s)=>(v-o)/s*400,cx=Math.round((q(e.clientX,b.left,b.width)-38)/u)+lo,cy=Math.round((362-q(e.clientY,b.top,b.height))/u)+lo;if(cx<lo||cx>hi||cy<lo||cy>hi)return;p=[cx,cy];const ok=cx===x&&cy===y;draw(ok);a.answer(ok,`That is (${cx}, ${cy}). `+hint)}}}}},
{id:'scale',band:2,t:'Balance the scale',s:'Find x',bg:'#c8a2ea',pic:()=>`<path d="M100 20V122M64 124H136M30 40L170 24" stroke="#2a1245" stroke-width="7" stroke-linecap="round"/><path d="M8 78H52L30 40ZM148 62H192L170 24Z" fill="#fffdf6"/><path d="M4 78H56Q50 98 30 98T4 78ZM144 62H196Q190 82 170 82T144 62Z" fill="#c9341f"/>`,
 make(l){const x=R(2,[9,12,10,10,9][l-1]),k=l<3?1:R(2,[3,4,6][l-3]),c=l===3?0:R(2,l<3?9:12),minus=l>1&&c&&Math.random()<.5&&k*x>c,rhs=k*x+(minus?-c:c),left=v=>k*v+(minus?-c:c),eq=`${k>1?k+'x':'x'}${c?(minus?' − ':' + ')+c:''} = ${rhs}`;
  return{ans:x,ask:eq,say:`${k>1?k+' x':'x'}${c?(minus?' minus ':' plus ')+c:''} equals ${rhs}. What is x?`,done:`x = ${x}`,
  html:`<svg viewBox="0 0 500 250" class="sc" role="img" aria-label="Scale"></svg><div class="num"></div><div class="row"><button class="step" data-v="-1">− 1</button><button class="step" data-v="1">+ 1</button></div>${checkBtn}`,
  on(r,a){let v=0;const draw=t=>{const y=t*26,L=125+y,Rr=125-y,pan=(cx,cy,txt)=>`<path d="M${cx} ${cy-45}L${cx-70} ${cy+20}M${cx} ${cy-45}L${cx+70} ${cy+20}" stroke="currentColor" stroke-width="4"/><path d="M${cx-85} ${cy+20}H${cx+85}Q${cx+60} ${cy+58} ${cx} ${cy+58}T${cx-85} ${cy+20}Z" fill="var(--red)"/><text x="${cx}" y="${cy+14}" text-anchor="middle" font-size="30" font-weight="800" fill="currentColor">${txt}</text>`;
    r.querySelector('.sc').innerHTML=`<path d="M250 60V235M180 238H320" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M110 ${L-45}L390 ${Rr-45}" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>${pan(110,L,eq.split(' = ')[0])}${pan(390,Rr,rhs)}`;r.querySelector('.num').textContent='x = '+v};draw(0);
   $$(r,'.step').forEach(b=>b.onclick=()=>{v=Math.max(0,Math.min(20,v+ +b.dataset.v));draw(0);a.tick(v%12)});
   r.querySelector('.check').onclick=()=>{const d=Math.sign(left(v)-rhs);draw(d);a.answer(!d,`With x = ${v} the left side is ${left(v)}. That is too ${d>0?'heavy':'light'}.`)}}}}},
{id:'slide',band:2,t:'Decimal river',s:'Decimals and percent',bg:'#8fd0f5',pic:()=>`<path d="M0 60Q50 36 100 60T200 60V140H0Z" fill="#2f86c9"/><path d="M0 92Q50 70 100 92T200 92V140H0Z" fill="#1d5f97"/><path d="M96 30L144 62H60Z" fill="#c9341f"/><path d="M52 64H152Q142 88 122 88H82Q62 88 52 64Z" fill="#a8642a"/><text x="100" y="124" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">0.75</text>`,
 make(l){let v,txt,say;const step=l===1||l===2?.1:.05;if(l===1){v=R(1,9)/10;txt=v.toFixed(1);say='zero point '+Math.round(v*10)}else if(l===2){v=R(1,9)/10;txt=v*100;txt=Math.round(txt)+'%';say=Math.round(v*100)+' percent'}else if(l===3){v=(R(0,9)*2+1)*.05;txt=v.toFixed(2);say=txt}else if(l===4){v=(R(0,9)*2+1)*.05;txt=Math.round(v*100)+'%';say=txt.replace('%',' percent')}else{const f=pick([[1,4],[3,4],[2,5],[3,5],[7,10],[3,20],[9,20],[1,5],[4,5]]);v=f[0]/f[1];txt=frac(...f);say=f[0]+' over '+f[1]}
  const k=Math.round(v/step),N=Math.round(1/step);return{ans:k,ask:`Row the boat to ${txt}.`,say:`Row the boat to ${say}.`,done:`${v.toFixed(2)} is ${Math.round(v*100)}%.`,
  html:`<svg viewBox="0 0 600 190" class="gridb riv" style="max-width:640px" role="slider" tabindex="0" aria-label="Boat" aria-valuemin="0" aria-valuemax="${N}"></svg><p>Drag the boat along the river, or use the arrows.</p><div class="row"><button class="step" data-v="-1">←</button><button class="step" data-v="1">→</button></div>${checkBtn}`,
  on(r,a){let p=0;const s=r.querySelector('.riv'),X=i=>40+i*520/N,draw=()=>{s.setAttribute('aria-valuenow',p);s.innerHTML=`<rect x="0" y="86" width="600" height="58" rx="20" fill="#2f86c9"/>${range(N+1,i=>`<path d="M${X(i)} 118V${i%(N/2)===0?144:134}" stroke="#fff" stroke-width="${i%(N/2)===0?6:3}"/>`).join('')}${[[0,'0'],[N/2,'half'],[N,'1']].map(([i,t])=>`<text x="${X(i)}" y="176" text-anchor="middle" font-size="26" font-weight="800" fill="currentColor">${t}</text>`).join('')}<g transform="translate(${X(p)} 0)"><path d="M0 14L34 68H0Z" fill="#c9341f"/><path d="M0 10V76" stroke="#6b3a14" stroke-width="6"/><path d="M-40 74H40Q32 102 14 102H-14Q-32 102 -40 74Z" fill="#a8642a"/><path d="M0 102V116" stroke="#fff" stroke-width="5"/></g>`};draw();
   const go=q=>{q=Math.max(0,Math.min(N,q));if(q!==p){p=q;draw();a.tick(p%12)}},mv=e=>{const b=s.getBoundingClientRect();go(Math.round(((e.clientX-b.left)/b.width*600-40)/520*N))};
   s.onpointerdown=e=>{s.setPointerCapture(e.pointerId);mv(e);s.onpointermove=mv};s.onpointerup=s.onpointercancel=()=>s.onpointermove=null;s.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(p+d)}};$$(r,'.step').forEach(b=>b.onclick=()=>go(p+ +b.dataset.v));
   r.querySelector('.check').onclick=()=>a.answer(p===k,`Your boat is at ${(p*step).toFixed(2)}. The river from 0 to 1 is cut into ${N} equal parts.`)}}}}
];
let this_done='';
