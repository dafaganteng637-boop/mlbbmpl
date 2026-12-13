const $=s=>document.querySelector(s);
const RK=['EXP','JG','MID','GOLD','ROAM'],RN={EXP:'EXP Lane',JG:'Jungler',MID:'Mid Lane',GOLD:'Gold Lane',ROAM:'Roamer'};
const hs=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const rng=seed=>{let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function show(id){['menu','pick','season'].forEach(x=>$('#'+x).hidden=x!==id)}
let S=null,raf=0;

function bestText(){
  const b=ls.get('k160:best'),d=ls.get('k160:d:'+today());
  $('#best').textContent=(b?`Rekor terbaikmu: ${b.w}-${b.l}. `:'')+(d?`Harian hari ini: ${d.w}-${d.l}.`:'');
}
bestText();
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{
  const m=b.dataset.m,code=$('#code').value.trim().toLowerCase();
  if(m==='room'&&!code){$('#code').focus();$('#code').placeholder='Isi kode room dulu';return}
  start(m,code)});

function start(mode,code){
  const seed=mode==='daily'?'D'+today():mode==='room'?'R'+code:'F'+Math.random();
  const R=rng(hs(seed));
  const packs=RK.map(r=>{const p=POOL.filter(x=>x.r===r).map(x=>[R(),x]).sort((a,b)=>a[0]-b[0]).slice(0,5).map(x=>x[1]);return p});
  S={mode,code,seed,packs,round:0,picks:[]};
  $('#series').textContent=mode==='daily'?'Harian '+today():mode==='room'?'Room '+code:'Bebas';
  show('pick');renderPick();
}
const rate=p=>{let c=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)if(p[i].t===p[j].t)c+=1.5;return p.reduce((a,x)=>a+x.o,0)/p.length+Math.min(c,6)};
const squad=()=>S.picks.map(p=>`<span class="sq" style="--c:${p.c}">${p.n} <em>${p.o}</em></span>`).join('');
function renderPick(){
  if(S.round>=5)return summary();
  const r=RK[S.round];
  $('#phead').innerHTML=`<h2>Pilih ${RN[r]} (${S.round+1}/5)</h2>`;
  $('#cards').innerHTML=S.packs[S.round].map((p,i)=>`<button class="pc" style="--c:${p.c}" data-i="${i}"><b>${p.n}</b><span>${p.t}</span><em>${p.o}</em></button>`).join('');
  $('#squad').innerHTML=squad();
}
$('#cards').onclick=e=>{const b=e.target.closest('.pc');if(!b)return;S.picks.push(S.packs[S.round][+b.dataset.i]);S.round++;renderPick()};
function summary(){
  $('#phead').innerHTML='<h2>Tim kamu siap</h2>';
  const r=rate(S.picks);
  $('#cards').innerHTML=`<p class="note">Rating tim ${r.toFixed(1)} (rata-rata OVR ditambah bonus chemistry bila ada pemain satu tim).</p><button class="btn" id="go">Mulai musim 16 laga</button>`;
  $('#go').onclick=season;$('#squad').innerHTML=squad();
}
function season(){
  show('season');$('#end').innerHTML='';$('#log').innerHTML='';
  const my=rate(S.picks),key=S.picks.map(p=>p.n).join();
  const R=rng(hs(S.seed+'|s|'+key)),O=rng(hs(S.seed+'|o'));
  const opps=TEAMS.map(t=>({t,o:t.p.reduce((a,p)=>a+ovrOf(p[0],t.name),0)/5})).map(x=>[O(),x]).sort((a,b)=>a[0]-b[0]).slice(0,8).map(x=>x[1]);
  const res=[...opps,...opps].map(o=>{let a=0,b=0;while(a<2&&b<2)R()<1/(1+Math.exp((o.o-my)/8))?a++:b++;return{o,a,b,w:a>b}});
  const c=$('#sc').getContext('2d'),STEP=1000,t0=performance.now(),X=i=>30+i*38.6;
  let parts=[],last=-1,W=0,L=0,endAt=0;
  const burst=(x,y,col,n)=>{for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*5,vy:-Math.random()*5-1,l:1,col})};
  function frame(now){
    const t=(now-t0)/STEP,n=Math.min(Math.floor(t),16),f=t-n;
    c.clearRect(0,0,640,220);
    c.fillStyle='rgba(10,4,28,.55)';c.fillRect(0,0,640,220);
    c.strokeStyle='#6d5bb5';c.lineWidth=2;c.beginPath();c.moveTo(X(0),110);c.lineTo(X(15),110);c.stroke();
    let w=0,l=0;
    for(let i=0;i<16;i++){
      const done=i<n||(i===n&&f>.5&&n<16);
      if(done){res[i].w?w++:l++}
      c.fillStyle=done?(res[i].w?'#22c55e':'#ef4444'):'#2a2350';
      c.beginPath();c.arc(X(i),110,12,0,7);c.fill();
      c.fillStyle='#fff';c.font='bold 10px sans-serif';c.textAlign='center';c.fillText(done?(res[i].w?'W':'L'):i+1,X(i),114);
    }
    if(n<16){
      const from=n?X(n-1):10,p=Math.min(f/.5,1),e=p*p*(3-2*p),bx=from+(X(n)-from)*e,by=110-Math.sin(p*Math.PI)*34-16;
      c.fillStyle='#e8b04a';c.beginPath();c.arc(bx,by,9,0,7);c.fill();
      if(f>.5&&last<n){last=n;const r=res[n];r.w?W++:L++;burst(X(n),110,r.w?'#22c55e':'#ef4444',14);
        $('#log').innerHTML=`Laga ${n+1}: vs ${r.o.t.name} ${r.a}-${r.b} ${r.w?'MENANG':'KALAH'}<br>`+$('#log').innerHTML}
    }
    $('#shead').innerHTML=`<h2>Rekor ${w}-${l}</h2>`;
    parts=parts.filter(q=>q.l>0);
    for(const q of parts){q.x+=q.vx;q.y+=q.vy;q.vy+=.15;q.l-=.015;c.globalAlpha=Math.max(q.l,0);c.fillStyle=q.col;c.fillRect(q.x,q.y,5,5);c.globalAlpha=1}
    if(t>=16.6&&!endAt){endAt=now;finish(W,L);if(L===0)for(let i=0;i<120;i++)parts.push({x:Math.random()*640,y:-10,vx:(Math.random()-.5)*2,vy:Math.random()*2,l:2.5,col:['#e8b04a','#a855f7','#38bdf8','#fff'][i%4]})}
    if(!endAt||now-endAt<3500||parts.length)raf=requestAnimationFrame(frame);
  }
  cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);
  function finish(w,l){
    const b=ls.get('k160:best');if(!b||w>b.w)ls.set('k160:best',{w,l});
    if(S.mode==='daily'){const k='k160:d:'+today(),d=ls.get(k);if(!d||w>d.w)ls.set(k,{w,l})}
    bestText();
    const txt=`16-0 MPL ID S18 | ${S.mode==='room'?'Room '+S.code:S.mode==='daily'?'Harian '+today():'Bebas'} | ${w}-${l} | ${S.picks.map(p=>p.n).join(', ')}`;
    $('#end').innerHTML=`${l===0?'🏆 16-0 SEMPURNA!':`Musim selesai: ${w}-${l}`}<button class="btn" id="cp">Salin hasil</button><button class="btn" id="again">Kembali ke menu</button>`;
    $('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(txt);$('#cp').textContent='Tersalin'}catch(e){$('#cp').textContent=txt}};
    $('#again').onclick=()=>{show('menu');$('#series').textContent=''};
  }
}
