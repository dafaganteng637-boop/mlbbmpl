const $=s=>document.querySelector(s);
const ROLES={EXP:'EXP Lane',JG:'Jungler',MID:'Mid Lane',GOLD:'Gold Lane',ROAM:'Roamer'};
const RK=Object.keys(ROLES);
const BEATS={A:'MK',M:'TF',K:'TF',T:'A',F:'A'};
const SEQ=['ban:A','ban:B','ban:A','ban:B','ban:A','ban:B','pick:A','pick:B','pick:B','pick:A','pick:A','pick:B','pick:B','pick:A','pick:A','pick:B'];
const oth=s=>s==='A'?'B':'A';
const rnd=n=>Math.floor(Math.random()*n);
const H=n=>HEROES.find(h=>h.n===n);
const ovr=n=>{let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%1000;return 72+h%24};
const chip=(h,s='')=>`<span class="chip ${s} c${h.c}" title="${h.n}">${h.n.slice(0,2)}</span>`;
let G=null,anim=null;
function show(id){['menu','draft','battle'].forEach(x=>$('#'+x).hidden=x!==id)}

$('#teams').innerHTML=TEAMS.map((t,i)=>`<button class="team" style="--c:${t.color}" data-i="${i}"><b>${t.name}</b><small>${t.p.map(p=>p[0]).join(', ')}</small></button>`).join('');
$('#teams').onclick=e=>{const b=e.target.closest('.team');if(!b)return;
  const me=TEAMS[+b.dataset.i],o=TEAMS.filter(t=>t!==me);
  G={me,opp:o[rnd(o.length)],w:{me:0,opp:0},g:0};nextGame()};

function nextGame(){
  G.side=G.g%2?'B':'A';
  G.T={};G.T[G.side]=G.me;G.T[oth(G.side)]=G.opp;
  G.bans={A:[],B:[]};G.pk={A:{},B:{}};G.step=0;G.sel=null;G.slot=null;
  $('#series').textContent=`${G.me.name} ${G.w.me} - ${G.w.opp} ${G.opp.name}`;
  show('draft');loop();
}
const used=()=>new Set([...G.bans.A,...G.bans.B,...Object.values(G.pk.A),...Object.values(G.pk.B)]);

function loop(){
  if(G.step>=SEQ.length)return battle();
  const [a,s]=SEQ[G.step].split(':');
  if(a==='pick'&&s===G.side&&!G.slot)G.slot=RK.find(r=>!G.pk[s][r]);
  render();
  if(s!==G.side)setTimeout(()=>{ai(a,s);G.step++;G.sel=null;G.slot=null;loop()},750);
}
function ai(a,s){
  const U=used();
  if(a==='ban'){const pool=HEROES.filter(h=>!U.has(h.n)).sort((x,y)=>y.p-x.p).slice(0,4);G.bans[s].push(pool[rnd(pool.length)].n);return}
  const open=RK.filter(r=>!G.pk[s][r]),en=Object.values(G.pk[oth(s)]).map(H);
  let best=null,bs=-1;
  for(const h of HEROES){if(U.has(h.n)||!open.includes(h.r))continue;
    let sc=h.p+Math.random()*2.5;for(const e of en)if(BEATS[h.c].includes(e.c))sc+=1;
    if(sc>bs){bs=sc;best=h}}
  G.pk[s][best.r]=best.n;
}
function render(){
  const [a,s]=SEQ[G.step].split(':'),mine=s===G.side,U=used();
  $('#status').textContent=(a==='ban'?'Ban hero':'Pick hero')+(mine?': giliranmu':`: ${G.T[s].name} sedang memilih…`);
  $('#bans').innerHTML=['A','B'].map(x=>`<div style="color:${x==='A'?'var(--blue)':'var(--red)'}">${G.T[x].name}: ${G.bans[x].map(n=>chip(H(n),'sm')).join('')||'-'}</div>`).join('');
  const col=x=>RK.map(r=>{const p=G.T[x].p.find(q=>q[1]===r),hn=G.pk[x][r];
    const sel=x===G.side&&G.slot===r?' sel':'';
    return `<button class="slot${sel}" data-r="${r}" ${x===G.side&&a==='pick'&&mine&&!hn?'':'disabled'}><span>${p[0]}<small>${ROLES[r]} · OVR ${ovr(p[0])}</small></span>${hn?chip(H(hn)):'<span class="chip" style="background:var(--line)">?</span>'}</button>`}).join('');
  $('#mine').className='mine';$('#mine').innerHTML=col(G.side);$('#theirs').innerHTML=col(oth(G.side));
  const list=HEROES.filter(h=>a==='ban'||!G.slot||h.r===G.slot);
  $('#grid').innerHTML=list.map(h=>`<button class="hero${G.sel===h.n?' sel':''}" data-n="${h.n}" ${mine&&!U.has(h.n)?'':'disabled'}>${chip(h)}${h.n}</button>`).join('');
  $('#ok').disabled=!(mine&&G.sel&&(a==='ban'||G.slot));
  $('#ok').textContent=a==='ban'?'Ban '+(G.sel||''):'Pick '+(G.sel||'');
}
$('#mine').onclick=e=>{const b=e.target.closest('.slot');if(b&&!b.disabled){G.slot=b.dataset.r;G.sel=null;render()}};
$('#grid').onclick=e=>{const b=e.target.closest('.hero');if(b&&!b.disabled){G.sel=b.dataset.n;render()}};
$('#ok').onclick=()=>{const [a,s]=SEQ[G.step].split(':');
  if(a==='ban')G.bans[s].push(G.sel);else G.pk[s][G.slot]=G.sel;
  G.step++;G.sel=null;G.slot=null;loop()};

function score(s){
  let t=0;const o=oth(s);
  for(const r of RK){const h=H(G.pk[s][r]),p=G.T[s].p.find(q=>q[1]===r);t+=h.p*10*ovr(p[0])/90}
  for(const r of RK)for(const q of RK){const h=H(G.pk[s][r]),e=H(G.pk[o][q]);
    if(BEATS[h.c].includes(e.c))t+=1.5;if(BEATS[e.c].includes(h.c))t-=1.5}
  return t;
}
// ---------- Pertandingan 2D ----------
function battle(){
  show('battle');$('#end').innerHTML='';$('#log').innerHTML='';
  const sA=score('A'),sB=score('B'),pA=1/(1+Math.exp((sB-sA)/30));
  const win=Math.random()<pA?'A':'B',lose=oth(win);
  const ev=[];let W=0;
  while(W<9){const s=Math.random()<.68?win:lose,e={s,k:rnd(5),v:rnd(5)};if(s===win){W++;if(W%3===0)e.t=W/3}ev.push(e)}
  const cv=$('#cv'),c=cv.getContext('2d'),EV=1.3,t0=performance.now();
  const pName=(s,i)=>G.T[s].p.find(q=>q[1]===RK[i])[0];
  const hName=(s,i)=>G.pk[s][RK[i]];
  let lastI=-1,k={A:0,B:0};
  function frame(now){
    const t=(now-t0)/1000,i=Math.min(Math.floor(t/EV),ev.length-1),f=Math.min(t/EV-i,1),done=t>ev.length*EV+.4;
    let wk=0;for(let j=0;j<=i;j++)if(ev[j].s===win&&(j<i||f>.5))wk++;
    const tr=Math.min(Math.floor(wk/3),2),baseDown=wk>=9;
    c.clearRect(0,0,640,360);
    c.fillStyle='#0e2a1e';c.fillRect(0,0,640,360);
    c.fillStyle='#143b2a';c.fillRect(0,130,640,100);
    // markas & turret
    const base=(x,col,dead)=>{c.fillStyle=dead?'#444':col;c.beginPath();c.arc(x,180,dead?14:28,0,7);c.fill()};
    base(40,'#3b82f6',baseDown&&win==='B');base(600,'#ef4444',baseDown&&win==='A');
    const tur=(x,col,dead)=>{if(dead)return;c.fillStyle=col;c.fillRect(x-8,160,16,40)};
    [[130,'#3b82f6','A'],[230,'#3b82f6','A'],[510,'#ef4444','B'],[410,'#ef4444','B']].forEach(([x,col,side],n)=>{
      const idx=(side==='A'?(n===0?1:0):(n===2?1:0)); // turret luar jatuh dulu
      tur(x,col,side===lose&&tr>idx)});
    // minion
    for(let m=0;m<6;m++){const xa=(t*50+m*40)%260+60;c.fillStyle='#93c5fd';c.fillRect(xa,176+Math.sin(t*4+m)*6,6,6);
      const xb=600-((t*50+m*40)%260)-60;c.fillStyle='#fca5a5';c.fillRect(xb,176+Math.sin(t*4+m+2)*6,6,6)}
    // hero
    const p=Math.min(wk/9,1),cx=320+(win==='A'?1:-1)*90*p;
    const pos=(s,n)=>({x:(s==='A'?cx-45-(n%2)*22:cx+45+(n%2)*22),y:60+n*55});
    const e=ev[i];
    for(const s of ['A','B'])for(let n=0;n<5;n++){
      let q=pos(s,n),dead=false;
      if(e.s===s&&e.k===n&&f<.55){const v=pos(oth(s),e.v),a=Math.sin(Math.min(f/.55,1)*Math.PI);q={x:q.x+(v.x-q.x)*a*.9,y:q.y+(v.y-q.y)*a*.9}}
      if(e.s!==s&&e.v===n&&f>.4)dead=true;
      c.globalAlpha=dead?.25:1;
      c.fillStyle=s==='A'?'#3b82f6':'#ef4444';c.beginPath();c.arc(q.x,q.y,16,0,7);c.fill();
      c.fillStyle='#fff';c.font='bold 11px sans-serif';c.textAlign='center';c.fillText(hName(s,n).slice(0,2),q.x,q.y+4);
      c.font='10px sans-serif';c.fillText(pName(s,n),q.x,q.y+30);c.globalAlpha=1}
    if(f>.2&&f<.55){const a=pos(e.s,e.k),v=pos(oth(e.s),e.v);c.strokeStyle='#fde047';c.lineWidth=3;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(v.x,v.y);c.stroke();
      c.fillStyle='rgba(253,224,71,.5)';c.beginPath();c.arc(v.x,v.y,10+f*40,0,7);c.fill()}
    if(i!==lastI&&f>.5){lastI=i;k[e.s]++;
      const msg=`${pName(e.s,e.k)} (${hName(e.s,e.k)}) mengalahkan ${pName(oth(e.s),e.v)} (${hName(oth(e.s),e.v)})`+(e.t===3?'. Markas hancur!':e.t?`. Turret ${G.T[oth(e.s)].name} jatuh.`:'');
      $('#log').innerHTML=msg+'<br>'+$('#log').innerHTML;
      $('#hud').innerHTML=`<span style="color:var(--blue)">${G.T.A.name} ${k.A}</span><span style="color:var(--red)">${k.B} ${G.T.B.name}</span>`}
    if(!done)anim=requestAnimationFrame(frame);else finish();
  }
  $('#hud').innerHTML=`<span style="color:var(--blue)">${G.T.A.name} 0</span><span style="color:var(--red)">0 ${G.T.B.name}</span>`;
  anim=requestAnimationFrame(frame);
  function finish(){
    const meWin=G.T[win]===G.me;G.w[meWin?'me':'opp']++;G.g++;
    $('#series').textContent=`${G.me.name} ${G.w.me} - ${G.w.opp} ${G.opp.name}`;
    const over=G.w.me===2||G.w.opp===2;
    $('#end').innerHTML=`${G.T[win].name} menang game ${G.g}. ${over?(G.w.me>G.w.opp?'Kamu juara series!':'Kamu kalah di series ini.'):''}<button class="btn" id="nx">${over?'Kembali ke menu':'Game berikutnya'}</button>`;
    $('#nx').onclick=()=>over?(show('menu'),$('#series').textContent=''):nextGame();
  }
}
