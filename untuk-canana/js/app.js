/* ============================================================================
   FOR CANANA — logika game
   Semua isi/teks ada di config.js. File ini biasanya nggak perlu disentuh.
   ============================================================================ */
'use strict';

const $ = id => document.getElementById(id);
const set = (id,html) => { const el=$(id); if(el) el.innerHTML=html; };
const pad2 = n => String(n).padStart(2,'0');
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));

/* ===================== LATAR ===================== */
(function(){
  const b=$('bg');
  const ic=(typeof BG_ICONS!=='undefined'&&BG_ICONS.length)?BG_ICONS:['💙','⭐'];
  for(let i=0;i<26;i++){
    const h=document.createElement('div'); h.className='fheart';
    h.textContent=ic[(Math.random()*ic.length)|0];
    h.style.left=Math.random()*100+'%';
    h.style.fontSize=(13+Math.random()*20)+'px';
    h.style.animationDuration=(12+Math.random()*14)+'s';
    h.style.animationDelay=(-Math.random()*22)+'s';
    b.appendChild(h);
  }
  for(let i=0;i<46;i++){
    const s=document.createElement('div'); s.className='star';
    s.style.left=Math.random()*100+'%'; s.style.top=Math.random()*100+'%';
    s.style.transform='scale('+(.35+Math.random()*1.1)+')';
    s.style.animationDuration=(1.6+Math.random()*3.2)+'s';
    s.style.animationDelay=(-Math.random()*4)+'s';
    b.appendChild(s);
  }
})();

/* ===================== TEKS ===================== */
set('lockBadge',TEKS.lockBadge); set('lockTitle',TEKS.lockTitle); set('lockSub',TEKS.lockSub);
set('lockMsg',TEKS.lockStart);
set('hubBadge',TEKS.hubBadge); set('hubTitle',TEKS.hubTitle); set('hubSub',TEKS.hubSub); set('xpName',TEKS.xpName);
set('heroTitle',TEKS.heroTitle); set('heroDesc',TEKS.heroDesc); set('row1Title',TEKS.row1);
set('reasonTitle',TEKS.reasonTitle); set('reasonSub',TEKS.reasonSub);
set('envTitle',TEKS.envTitle); set('envSub',TEKS.envSub); set('bdCap',TEKS.bdCap);
set('bossName',TEKS.bossName); set('askText',TEKS.askText); set('askSub',TEKS.askSub);
set('btnYes',TEKS.yesLabel); set('btnNo',TEKS.noLabel);
set('winChip',TEKS.winChip); set('yesTitle',YES_TITLE);
set('signNote',SIGNATURE); set('closerTitle',CLOSER_TITLE); set('closerSign',CLOSER_SIGN);
$('heroSince').textContent='SEJAK '+new Date(ANNIVERSARY).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'}).toUpperCase();

/* pasang stiker dari config */
function setSticker(el,src,anim){
  if(!el||!src) return;
  el.src=src;
  el.classList.remove('popin'); void el.offsetWidth; el.classList.add('popin');
  if(anim){ el.classList.remove('rage','wiggle','bounce'); el.classList.add(anim); }
}
$('lockSticker').src   = STIKER.lock;
$('reasonSticker').src = STIKER.reasons;
$('askSticker').src    = STIKER.ask;

/* klik stiker = lompat + confetti + cuitan; klik 2x = mode joget */
document.addEventListener('click',e=>{
  const b=e.target.closest('.sk'); if(!b) return;
  b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop');
  burst(e.clientX,e.clientY,14); chirp(); addScore(5);
});
document.addEventListener('dblclick',e=>{
  const b=e.target.closest('.sk'); if(!b) return;
  b.classList.toggle('hula');
  if(b.classList.contains('hula')){ chime(); toast('🕺','HULA MODE','Stitch mulai joget. Klik 2x lagi buat berhenti.'); }
});

/* ==========================================================================
   KATA-KATA CINTA — melayang terus di seluruh website
   ========================================================================== */
const LW = (typeof LOVE_WORDS!=='undefined'&&LOVE_WORDS.length)?LOVE_WORDS:['I LOVE YOU','I MISS YOU'];
const loveLayer=$('lovelayer');
function spawnLove(){
  if(!loveLayer||document.hidden) return;
  const el=document.createElement('div');
  el.className='lovefloat';
  const txt=LW[(Math.random()*LW.length)|0];
  el.textContent=txt;
  const big=txt.indexOf('1 BILLION')>=0;
  const dur=(big?22:16)+Math.random()*10;
  el.style.left=(Math.random()*88+2)+'%';
  el.style.top='100vh';
  el.style.fontSize=(big?(10+Math.random()*5):(7+Math.random()*4)).toFixed(1)+'px';
  el.style.color=['#ff8fbc','#58e2ff','#ffd36e','#9fe8c4','#c9a6ff'][(Math.random()*5)|0];
  el.style.setProperty('--rot',(Math.random()*16-8).toFixed(1)+'deg');
  el.style.setProperty('--op',(big?.5:.28)+Math.random()*.18);
  el.style.animationDuration=dur+'s';
  el.style.animationIterationCount='1';
  el.style.textShadow='0 0 12px currentColor';
  loveLayer.appendChild(el);
  setTimeout(()=>el.remove(),dur*1000+400);
}
for(let i=0;i<7;i++) setTimeout(spawnLove,i*900);
setInterval(spawnLove,2300);

/* kata cinta kecil yang meletik di titik tertentu */
function lovePop(x,y,txt){
  const el=document.createElement('div');
  el.className='lovepop'; el.textContent=txt||LW[(Math.random()*LW.length)|0];
  el.style.left=x+'px'; el.style.top=y+'px';
  document.body.appendChild(el);
  setTimeout(()=>el.remove(),1600);
}

/* ledakan I LOVE YOU setelah sandi bener */
function loveBurst(done){
  const box=$('loveburst'), row=$('lbRow'), hs=$('lbHearts');
  if(!box){ if(done) done(); return; }
  const words=(typeof LOVE_BURST!=='undefined'&&LOVE_BURST.length)?LOVE_BURST:['I','LOVE','YOU'];
  row.innerHTML=''; hs.innerHTML='';
  words.forEach((w,i)=>{
    const s=document.createElement('span');
    s.className='lb-w'; s.textContent=w;
    s.style.animationDelay=(i*.34)+'s';
    row.appendChild(s);
    setTimeout(()=>s.classList.add('beat'),(i*340)+700);
  });
  $('lbSub').textContent=(typeof LOVE_BURST_SUB!=='undefined')?LOVE_BURST_SUB:'1 BILLION 💗';
  const EM=['💗','❤️','💕','💞','💖','💘','✨','💙'];
  for(let i=0;i<26;i++){
    const s=document.createElement('span');
    s.textContent=EM[(Math.random()*EM.length)|0];
    s.style.left=(Math.random()*100)+'%'; s.style.top=(Math.random()*100)+'%';
    s.style.setProperty('--dx',((Math.random()-.5)*440).toFixed(0)+'px');
    s.style.setProperty('--dy',((Math.random()-.5)*440).toFixed(0)+'px');
    s.style.setProperty('--rr',((Math.random()-.5)*360).toFixed(0)+'deg');
    s.style.animationDelay=(Math.random()*1.1).toFixed(2)+'s';
    hs.appendChild(s);
  }
  box.classList.add('on');
  setTimeout(()=>boom(),300);
  setTimeout(()=>rain(),1100);
  setTimeout(()=>{ box.classList.remove('on'); if(done) done(); },3400);
}

/* ===================== HUD ===================== */
let score=0, lives=3;
function addScore(n){ score+=n; $('score').textContent=score; }
function drawLives(){ $('lives').innerHTML=[0,1,2].map(i=>'<span class="'+(i<lives?'':'off')+'">❤️</span>').join(''); }
drawLives(); addScore(0);
function toast(icon,title,sub){
  const t=document.createElement('div'); t.className='tst';
  t.innerHTML='<div class="ti">'+icon+'</div><div><div class="tt">'+title+'</div>'+(sub?'<div class="ts">'+sub+'</div>':'')+'</div>';
  $('toast').appendChild(t); setTimeout(()=>t.remove(),3200);
}

/* ===================== ROUTER ===================== */
const STAGE={ sLock:'STAGE 00 — LOCKED', sHub:'LEVEL SELECT', sCinema:'LEVEL 01 — MEMORY CINEMA',
  sReasons:'LEVEL 02 — ACHIEVEMENTS', sForgive:'FINAL STAGE — THE ENVELOPE',
  sAsk:'FINAL BOSS — THE QUESTION', sNote:'TRUE ENDING' };
const BACKABLE=['sCinema','sReasons','sForgive','sAsk','sNote'];
let current='sLock';
function go(id){
  current=id;
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('on'));
  $(id).classList.add('on');
  $('backBtn').classList.toggle('on',BACKABLE.includes(id));
  $('hudStage').textContent=STAGE[id]||'';
  window.scrollTo(0,0);
  if(id==='sAsk') requestAnimationFrame(initNo); else parkNo();
}
$('backBtn').addEventListener('click',()=>go('sHub'));

/* ===================== LAYAR KUNCI ===================== */
let entry="", wrongCount=0, wrongTimer=null;
const dots=document.querySelectorAll('#sLock .dot');
(function buildPad(){
  const p=$('pad');
  ['1','2','3','4','5','6','7','8','9','⌫','0','OK'].forEach(k=>{
    const b=document.createElement('button');
    b.className='key'+((k==='⌫'||k==='OK')?' fn':'');
    b.textContent=k; b.addEventListener('click',()=>press(k)); p.appendChild(b);
  });
})();
function paint(){ dots.forEach((d,i)=>d.classList.toggle('fill',i<entry.length)); }
function press(k){
  startAmbient();
  if(k==='⌫'){ entry=entry.slice(0,-1); paint(); return; }
  if(k==='OK'){ check(); return; }
  if(entry.length>=4) return;
  entry+=k; paint(); click();
  if(entry.length===4) setTimeout(check,280);
}
function check(){
  const box=document.querySelector('#sLock .panel'), sk=$('lockSticker');
  if(entry.length<4){ $('lockMsg').textContent='Belum 4 angka, sayang. 🙃'; return; }
  if(entry===PASSCODE){
    $('lockMsg').textContent=CORRECT_MSG; $('lockMsg').classList.add('ok');
    chime(); boom(); addScore(100);
    clearTimeout(wrongTimer); sk.classList.remove('rage');
    setSticker(sk,STIKER.lockRight,'bounce');
    setTimeout(()=>{
      loveBurst(()=>{
        go('sHub');
        startAmbient();
        toast('🔓','STAGE 00 CLEARED','+100 XP. Selamat datang, manusia putih. 🌸');
      });
    },900);
  } else {
    box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
    $('lockMsg').textContent=WRONG[Math.min(wrongCount,WRONG.length-1)];
    wrongCount++; buzz();
    setSticker(sk,STIKER.lockWrong,'rage');
    clearTimeout(wrongTimer);
    wrongTimer=setTimeout(()=>{ sk.classList.remove('rage'); setSticker(sk,STIKER.lock); },1500);
    if(lives>0 && wrongCount%3===0){ lives=Math.max(0,lives-1); drawLives(); }
    if(wrongCount>=4) $('hintLine').textContent=TEKS.hint4;
    if(wrongCount>=7) $('hintLine').textContent=TEKS.hint7;
    entry=''; setTimeout(paint,220);
  }
}
document.addEventListener('keydown',e=>{
  if(current!=='sLock') return;
  if(/^[0-9]$/.test(e.key)) press(e.key);
  else if(e.key==='Backspace') press('⌫');
  else if(e.key==='Enter') press('OK');
});

/* ===================== COUNTER + XP ===================== */
const startTs=new Date(ANNIVERSARY).getTime();
(function(){
  const c=$('counter');
  [['days','DAYS'],['hours','HRS'],['mins','MIN'],['secs','SEC']].forEach(([k,l])=>{
    const d=document.createElement('div'); d.className='cunit'+(k==='secs'?' sec':'');
    d.innerHTML='<div class="cnum" id="c_'+k+'">0</div><div class="clab">'+l+'</div>';
    c.appendChild(d);
  });
})();
function tick(){
  let ms=Date.now()-startTs; if(ms<0) ms=0;
  const s=Math.floor(ms/1000), d=Math.floor(s/86400), h=Math.floor(s%86400/3600),
        m=Math.floor(s%3600/60), ss=s%60;
  const put=(k,v)=>{ const el=$('c_'+k); if(el) el.textContent=v; };
  put('days',d); put('hours',pad2(h)); put('mins',pad2(m)); put('secs',pad2(ss));
  const lv=Math.floor(d/30)+1, prog=(d%30)/30*100;
  $('xpVal').textContent='LV '+lv+'  ·  '+Math.round(prog)+'%';
  $('xpFill').style.width=prog+'%';
  $('sinceLine').textContent='sejak '+new Date(ANNIVERSARY).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})
    +' · itu '+(d*24+h).toLocaleString('id-ID')+' '+TEKS.sinceWord;
}
tick(); setInterval(tick,1000);

/* ===================== LEVEL SELECT ===================== */
document.querySelectorAll('.lvl').forEach(c=>{
  c.addEventListener('click',()=>{
    startAmbient(); click();
    const t=c.dataset.go;
    if(t==='cinema'){ buildCinema(); playIntro(); }
    else if(t==='reasons') go('sReasons');
    else if(t==='forgive') go('sForgive');
  });
});
$('rainTrigger').addEventListener('click',()=>{ rain(); addScore(10); });

/* kartu foto manusia putih */
set('putihTag',TEKS.putihTag); set('putihCap',TEKS.putihCap); set('putihSub',TEKS.putihSub);
(function(){
  const card=$('putihCard'); if(!card) return;
  const KATA=['yucu banget 🌸','manis kayak gulali 🍬','manusia putihku 💗','cantik banget sih 😳','i love you 1 billion ✨'];
  let k=0;
  card.addEventListener('click',e=>{
    card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop');
    setTimeout(()=>card.classList.remove('pop'),700);
    burst(e.clientX,e.clientY,16); chirp(); addScore(5);
    lovePop(e.clientX,e.clientY-20,KATA[k++%KATA.length]);
  });
  const img=card.querySelector('img');
  if(img) img.addEventListener('error',()=>{ $('putihSub').textContent='(taruh fotonya di foto/manusiaputih.jpg ya)'; });
})();

/* ===================== CINEMA ===================== */
function playIntro(){
  const i=$('intro'), h=i.querySelector('.introL');
  i.classList.add('on'); h.style.animation='none'; void h.offsetWidth; h.style.animation=''; chime();
  setTimeout(()=>{ i.classList.remove('on'); go('sCinema'); },2400);
}
function buildCinema(){
  const r1=$('rel1'); if(r1.dataset.ready) return; r1.dataset.ready='1';
  MEMORIES.forEach((m,i)=>{
    const d=document.createElement('div'); d.className='poster';
    d.innerHTML='<div class="im">'+(m.photo?'<img src="'+m.photo+'" alt="" loading="lazy">':'<div class="ph">🎞️</div>')
      +'<div class="num">'+(i+1)+'</div></div><div class="nm">'+m.title+'</div>';
    const img=d.querySelector('img');
    if(img) img.addEventListener('error',()=>{
      const ph=document.createElement('div'); ph.className='ph'; ph.textContent='🎞️'; img.replaceWith(ph);
    });
    d.addEventListener('click',startFilm);
    r1.appendChild(d);
  });
}
document.querySelectorAll('.arrows button').forEach(b=>b.addEventListener('click',()=>{
  const el=$(b.dataset.rel); el.scrollBy({left:(+b.dataset.dir)*el.clientWidth*.8,behavior:'smooth'});
}));
$('btnPlay').addEventListener('click',startFilm);
$('btnSkipCinema').addEventListener('click',()=>go('sHub'));

/* ===================== FILM: 26 FOTO, SINKRON SAMA LAGU ===================== */
const song=$('song'), player=$('player');
const ENDING_S=22;   /* 22 detik terakhir lagu dipakai buat THE END + penutup */
let haveSong=false, filmOn=false, curIdx=-1, times=[], virtualT0=0, paused=false, pauseAt=0;
let holdAt=0, heartFired=false;

if(SONG_FILE){
  song.src=SONG_FILE;
  song.addEventListener('loadedmetadata',()=>{ haveSong=true; computeTimes(); showLen(); });
  song.addEventListener('error',()=>{ haveSong=false; computeTimes(); showLen(); });
}
function computeTimes(){
  const n=MEMORIES.length;
  if(Array.isArray(SLIDE_TIMES)&&SLIDE_TIMES.length===n){ times=SLIDE_TIMES.slice(); return; }
  const dur=(haveSong&&isFinite(song.duration)&&song.duration>5)?song.duration:n*(SLIDE_MS/1000)+ENDING_S;
  const usable=Math.max(dur-ENDING_S,n*2.5);
  times=Array.from({length:n},(_,i)=>+(i*usable/n).toFixed(2));
}
computeTimes();
function filmTotal(){
  return (haveSong&&isFinite(song.duration)&&song.duration>5)?song.duration:times[times.length-1]+SLIDE_MS/1000+ENDING_S;
}
function mmss(t){ return pad2(Math.floor(t/60))+':'+pad2(Math.floor(t%60)); }
function showLen(){
  $('heroLen').textContent=mmss(filmTotal());
  const h=$('audioHint');
  if(haveSong){ h.className='audiohint'; h.textContent='♪ '+SONG_TITLE+' — FOTO GANTI NGIKUTIN LAGU'; }
  else { h.className='audiohint warn'; h.textContent='⚠ LAGU BELUM KEBACA. FILM TETAP JALAN PAKAI TIMER.'; }
}
showLen();

function buildPlayer(){
  if(player.dataset.ready) return; player.dataset.ready='1';
  MEMORIES.forEach((m,i)=>{
    const s=document.createElement('div'); s.className='slide';
    const bg=m.photo
      ? '<div class="blurbg" style="background-image:url(\''+m.photo+'\')"></div>'
       +'<div class="bg" style="background-image:url(\''+m.photo+'\')"></div>'
      : '<div class="phb"><b>🎞️</b>slot foto '+(i+1)+'<i>fotonya belum ada</i></div>';
    s.innerHTML=bg+'<div class="vig"></div><div class="cap"><h4>'+m.title+'</h4><p>'+m.caption+'</p></div>';
    player.appendChild(s);
    if(m.photo){
      const probe=new Image();
      probe.onerror=()=>{
        const el=s.querySelector('.bg'); if(!el) return;
        const blur=s.querySelector('.blurbg'); if(blur) blur.remove();
        const ph=document.createElement('div'); ph.className='phb';
        ph.innerHTML='<b>🎞️</b>slot foto '+(i+1)+'<i>taruh '+m.photo+'</i>';
        el.replaceWith(ph);
      };
      probe.src=m.photo;
    }
  });
  /* penutup: THE END -> kalimat -> hati (digerakkan oleh waktu lagu, lihat endingState) */
  const ET=(typeof END_TITLE!=='undefined')?END_TITLE:'THE END';
  const E1=(typeof END_LINE1!=='undefined')?END_LINE1:'Once again,';
  const E2=(typeof END_LINE2!=='undefined')?END_LINE2:'I love you in every universe';
  const es=document.createElement('div'); es.className='endseq'; es.id='endSeq';
  es.innerHTML='<div class="es-float" id="esFloat"></div><div class="es-in">'
    +'<div class="es-end" id="esEnd">'+ET+'</div>'
    +'<div class="es-after">'
      +'<div class="es-l1" id="esL1">'+E1+'</div>'
      +'<div class="es-l2" id="esL2">'+E2+'</div>'
      +'<div class="es-heart" id="esHeart"><svg viewBox="0 0 100 90" aria-hidden="true">'
        +'<defs><linearGradient id="esGrad" x1="0" y1="0" x2="0" y2="1">'
        +'<stop offset="0" stop-color="#ffb3d1"/><stop offset="1" stop-color="#ff3f84"/></linearGradient></defs>'
        +'<path fill="url(#esGrad)" d="M50 86C18 62 2 44 2 26 2 12 13 3 26 3c10 0 19 6 24 15C55 9 64 3 74 3c13 0 24 9 24 23 0 18-16 36-48 60z"/>'
        +'<path fill="#fff" opacity=".55" d="M20 17c-6 3-9 9-8 15 .5-5 3-9 8-12 4-2 9-2 12 0-3-4-8-5-12-3z"/>'
      +'</svg></div>'
    +'</div></div>';
  player.appendChild(es);
  const bar=document.createElement('div'); bar.className='barw';
  bar.innerHTML='<div class="barbg"><div id="barf"></div></div>'+
    '<div class="barinfo"><span id="binfo">01 / '+pad2(MEMORIES.length)+'</span><span id="btime">00:00</span><span>'+SONG_TITLE+'</span></div>';
  player.appendChild(bar);
  const c=document.createElement('div'); c.className='pctl';
  c.innerHTML='<button id="btnPause">❚❚ PAUSE</button><button id="btnEnd">SKIP ⏭</button>';
  player.appendChild(c);
  $('btnEnd').addEventListener('click',endFilm);
  $('btnPause').addEventListener('click',togglePause);
}
function startFilm(){
  buildPlayer(); computeTimes(); stopAmbient();
  filmOn=true; paused=false; curIdx=-1; holdAt=0; resetEnding();
  player.classList.add('on');
  if(haveSong){ try{ song.currentTime=0; song.volume=.85; song.play().catch(()=>{}); }catch(e){} }
  virtualT0=performance.now();
  showSlide(0);
  requestAnimationFrame(filmLoop);
  toast('🎬','NOW PLAYING',SONG_TITLE);
}
function filmT(){
  if(paused) return pauseAt;
  if(haveSong&&song.ended) return filmTotal();
  return (haveSong&&!song.paused)?song.currentTime:(performance.now()-virtualT0)/1000;
}
function filmLoop(){
  if(!filmOn) return;
  const t=filmT(), total=filmTotal();
  let idx=0; for(let i=0;i<times.length;i++) if(t>=times[i]) idx=i;
  if(idx!==curIdx) showSlide(idx);
  const bf=$('barf'); if(bf) bf.style.width=clamp(t/total*100,0,100)+'%';
  const bt=$('btime'); if(bt) bt.textContent=mmss(t)+' / '+mmss(total);
  endingState(t);
  /* lagu habis: tahan layar hati ±3 detik, baru keluar */
  if(t>=total-0.05||(haveSong&&song.ended)){
    if(!holdAt) holdAt=performance.now();
    if(performance.now()-holdAt>3000){ endFilm(); return; }
  }
  requestAnimationFrame(filmLoop);
}

/* ---- penutup film ----
   Semua dihitung dari e = detik sejak penutup mulai (22 detik sebelum lagu habis),
   jadi ikut berhenti saat di-pause dan nggak bisa meleset dari lagunya.
     e 0.0  layar menggelap
     e 1.8  "THE END" muncul        e 6.4  "THE END" menghilang
     e 7.8  "Once again,"           e 9.6  "I love you in every universe"
     e 13.4 baru hati muncul + confetti + hati-hati melayang */
function resetEnding(){
  heartFired=false;
  const es=$('endSeq'); if(es) es.classList.remove('on');
  player.classList.remove('ending','paused');
  ['esEnd','esL1','esL2','esHeart'].forEach(id=>{ const el=$(id); if(el) el.classList.remove('in'); });
  const f=$('esFloat'); if(f) f.innerHTML='';
}
function spawnEndHearts(){
  const box=$('esFloat'); if(!box) return; box.innerHTML='';
  const EM=['💗','❤️','💕','💞','💘'];
  for(let i=0;i<22;i++){
    const s=document.createElement('span');
    s.textContent=EM[(Math.random()*EM.length)|0];
    s.style.left=(Math.random()*94)+'%';
    s.style.fontSize=(16+Math.random()*26).toFixed(0)+'px';
    s.style.setProperty('--d',(7+Math.random()*6).toFixed(1)+'s');
    s.style.setProperty('--dl',(Math.random()*5).toFixed(1)+'s');
    s.style.setProperty('--r',((Math.random()-.5)*60).toFixed(0)+'deg');
    box.appendChild(s);
  }
}
function endingState(t){
  const es=$('endSeq'); if(!es) return;
  const e=t-(filmTotal()-ENDING_S);
  const on=(id,v)=>{ const el=$(id); if(el) el.classList.toggle('in',v); };
  es.classList.toggle('on',e>=0);
  player.classList.toggle('ending',e>=0);
  on('esEnd', e>=1.8 && e<6.4);
  on('esL1',  e>=7.8);
  on('esL2',  e>=9.6);
  const heart=e>=13.4;
  on('esHeart',heart);
  if(heart&&!heartFired){ heartFired=true; spawnEndHearts(); boom(); chime(); }
}
function showSlide(i){
  curIdx=i;
  const slides=player.querySelectorAll('.slide');
  if(!slides[i]) return;
  const dur=(times[i+1]!==undefined?times[i+1]-times[i]:filmTotal()-times[i]);
  slides.forEach(s=>s.classList.remove('on'));
  const s=slides[i];
  s.style.setProperty('--ken',Math.max(3,dur+1)+'s');
  s.querySelectorAll('.bg,.blurbg,.cap h4,.cap p').forEach(el=>{
    el.style.animation='none'; void el.offsetWidth; el.style.animation='';
  });
  s.classList.add('on');
  const info=$('binfo'); if(info) info.textContent=pad2(i+1)+' / '+pad2(slides.length);
}
function togglePause(){
  paused=!paused; player.classList.toggle('paused',paused);
  const b=$('btnPause');
  if(paused){
    pauseAt=filmT(); if(haveSong) song.pause(); b.textContent='▶ PLAY';
    player.querySelectorAll('.slide.on .bg,.slide.on .blurbg').forEach(e=>e.style.animationPlayState='paused');
  } else {
    if(haveSong) song.play().catch(()=>{}); else virtualT0=performance.now()-pauseAt*1000;
    b.textContent='❚❚ PAUSE';
    player.querySelectorAll('.slide.on .bg,.slide.on .blurbg').forEach(e=>e.style.animationPlayState='running');
    requestAnimationFrame(filmLoop);
  }
}
function endFilm(){
  if(!filmOn) return;
  filmOn=false; paused=false; resetEnding();
  if(haveSong){ try{ song.pause(); song.currentTime=0; }catch(e){} }
  player.classList.remove('on');
  player.querySelectorAll('.slide').forEach(s=>s.classList.remove('on'));
  const b=$('btnPause'); if(b) b.textContent='❚❚ PAUSE';
  addScore(150); toast('🏅','LEVEL 01 CLEARED','+150 XP. Makasih udah nonton. 💗');
  go('sHub');
  if(bgmWanted) setTimeout(startAmbient,400);   /* backsound nyala lagi */
}
document.addEventListener('keydown',e=>{
  if(!filmOn) return;
  if(e.key==='Escape') endFilm();
  if(e.key===' '){ e.preventDefault(); togglePause(); }
});

/* ===================== ACHIEVEMENTS ===================== */
let ri=0;
const rBtn=$('btnReason');
function addReason(quiet){
  if(ri>=REASONS.length) return;
  const d=document.createElement('div'); d.className='rcard';
  d.innerHTML='<div class="rnum">'+pad2(ri+1)+'</div><div class="rtxt">'+REASONS[ri]+'</div>';
  $('reasonList').appendChild(d); ri++;
  $('reasonProg').textContent=ri+' / '+REASONS.length;
  $('reasonFill').style.width=(ri/REASONS.length*100)+'%';
  addScore(10);
  if(!quiet){
    const m=$('reasonSticker');
    m.classList.remove('hop'); void m.offsetWidth; m.classList.add('hop');
    chirp(); d.scrollIntoView({behavior:'smooth',block:'center'});
  }
  if(ri===REASONS.length){
    rBtn.textContent='SEMUANYA KEBUKA 💙'; rBtn.disabled=true; rBtn.style.filter='grayscale(.4)';
    setSticker($('reasonSticker'),STIKER.reasonsDone,'bounce');
    setTimeout(()=>{ boom(); toast('🏆','LEVEL 02 CLEARED','Semua achievement kebuka. Lanjut ke FINAL STAGE.'); },400);
  }
}
rBtn.addEventListener('click',()=>addReason(false));
$('btnAllReasons').addEventListener('click',()=>{ while(ri<REASONS.length) addReason(true); boom(); });
$('reasonProg').textContent='0 / '+REASONS.length;

/* ===================== ENVELOPE ===================== */
const env=$('openEnv');
function openEnv(){ startAmbient(); chime(); go('sAsk'); }
env.addEventListener('click',openEnv);
env.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); openEnv(); } });

/* ==========================================================================
   FINAL BOSS — tombol NO cuma lari-larian DI DALAM kotak pertanyaan
   (arena = .choices, yang pakai overflow:hidden), jadi mustahil keluar
   dari kotak dan mustahil kepencet.
   ========================================================================== */
const btnNo=$('btnNo'), btnYes=$('btnYes'), tease=$('tease'), arena=$('choices');
let runs=0, yesScale=1, lastRun=0, noReady=false;

/* batas gerak, dihitung relatif terhadap arena */
function bounds(){
  const w=btnNo.offsetWidth||120, h=btnNo.offsetHeight||46, m=8;
  return { w:w, h:h, m:m,
           maxX:Math.max(m, arena.clientWidth - w - m),
           maxY:Math.max(m, arena.clientHeight - h - m) };
}
/* posisi tombol YES, dalam koordinat arena */
function yesLocal(){
  const z=arena.getBoundingClientRect(), r=btnYes.getBoundingClientRect();
  return { left:r.left-z.left, top:r.top-z.top, right:r.right-z.left, bottom:r.bottom-z.top };
}
function placeNo(x,y){
  const b=bounds();
  btnNo.style.left=clamp(x,b.m,b.maxX)+'px';
  btnNo.style.top =clamp(y,b.m,b.maxY)+'px';
}
/* posisi awal: pojok kanan atas arena */
function initNo(){
  const b=bounds();
  noReady=true;
  placeNo(b.maxX,b.m);
  btnNo.style.transform='none';
}
function parkNo(){ noReady=false; }
/* penjaga: pastikan tombol tetap utuh di dalam arena */
function keepNoVisible(){
  if(current!=='sAsk'||!noReady) return;
  const b=bounds();
  const x=btnNo.offsetLeft, y=btnNo.offsetTop;
  if(x<b.m-1||x>b.maxX+1||y<b.m-1||y>b.maxY+1) placeNo(x,y);
}
setInterval(keepNoVisible,350);
['resize','orientationchange'].forEach(ev=>addEventListener(ev,keepNoVisible,{passive:true}));

/* cari titik terjauh dari kursor yang masih di dalam arena dan nggak nutupin YES */
function flee(px,py){
  if(current!=='sAsk') return;
  const now=Date.now(); if(now-lastRun<60) return; lastRun=now;
  if(!noReady) initNo();

  const b=bounds(), z=arena.getBoundingClientRect(), y=yesLocal();
  const plx=px-z.left, ply=py-z.top;           /* kursor dalam koordinat arena */
  const curX=btnNo.offsetLeft, curY=btnNo.offsetTop;
  const minMove=Math.max(40,Math.min(b.maxX-b.m,b.maxY-b.m)*0.35);

  const cands=[];
  for(let i=0;i<80;i++){
    const nx=b.m+Math.random()*(b.maxX-b.m);
    const ny=b.m+Math.random()*(b.maxY-b.m);
    cands.push({
      nx:nx, ny:ny,
      far:Math.hypot(nx+b.w/2-plx, ny+b.h/2-ply),
      moved:Math.hypot(nx-curX,ny-curY),
      onYes:(nx<y.right+6 && nx+b.w>y.left-6 && ny<y.bottom+6 && ny+b.h>y.top-6)
    });
  }
  let ok=cands.filter(c=>!c.onYes && c.moved>minMove);
  if(!ok.length) ok=cands.filter(c=>!c.onYes);
  if(!ok.length) ok=cands;
  ok.sort((a,c)=>c.far-a.far);
  const pick=ok[Math.floor(Math.random()*Math.min(6,ok.length))];
  placeNo(pick.nx,pick.ny);
  btnNo.style.transform='rotate('+(Math.random()*20-10)+'deg) scale('+(0.9+Math.random()*0.08)+')';

  runs++;
  tease.textContent=TEASES[(runs-1)%TEASES.length];
  $('bossFill').style.width=Math.max(8,100-runs*5)+'%';
  if(runs%3===0) chirp();
  if(runs===6) setSticker($('askSticker'),STIKER.askBeg);
  if(runs===12) toast('😤','TOMBOL NO: LEVEL 2','Dia makin lincah. Tapi dia nggak akan keluar kotak.');
  if(runs%4===0){
    yesScale=Math.min(1.16,yesScale+.03);
    btnYes.style.transform='translate(-50%,-50%) scale('+yesScale+')';
    btnYes.style.filter='drop-shadow(0 0 '+Math.min(26,8+runs)+'px rgba(255,127,174,.75))';
  }
}
/* laptop: kabur begitu kursor mendekat */
addEventListener('pointermove',e=>{
  if(current!=='sAsk'||e.pointerType==='touch') return;
  const r=btnNo.getBoundingClientRect();
  const d=Math.hypot(e.clientX-(r.left+r.width/2), e.clientY-(r.top+r.height/2));
  if(d<Math.max(r.width,r.height)/2+80) flee(e.clientX,e.clientY);
},{passive:true});
/* HP & semua cara pencet: ditolak, tombolnya melompat */
['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','click','focus','keydown','contextmenu'].forEach(ev=>{
  btnNo.addEventListener(ev,e=>{
    e.preventDefault(); e.stopPropagation();
    const r=btnNo.getBoundingClientRect();
    flee(e.clientX||r.left+r.width/2, e.clientY||r.top+r.height/2);
  },{passive:false});
});
btnNo.addEventListener('mouseenter',e=>flee(e.clientX,e.clientY));
btnNo.setAttribute('tabindex','-1');
btnNo.setAttribute('aria-disabled','true');

btnYes.addEventListener('click',()=>{
  startAmbient(); boom(); chime(); addScore(626);
  $('bossFill').style.width='0%';
  toast('💗','FINAL BOSS CLEARED','+626 XP — TRUE ENDING');
  setTimeout(()=>{ go('sNote'); typeNote(); },500);
});

/* ===================== ENDING ===================== */
let typing=false;

/* Pecah teks jadi "karakter utuh". Emoji itu sering terdiri dari 2+ kode
   (pasangan surrogate, ❤ + variation selector, dsb). Kalau diketik per kode,
   emojinya tampil setengah-setengah dan di sebagian HP jadi kotak. */
function graphemes(s){
  if(typeof Intl!=='undefined' && Intl.Segmenter){
    try{ return Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(s),x=>x.segment); }catch(e){}
  }
  const cps=Array.from(s), out=[];
  for(let i=0;i<cps.length;i++){
    let g=cps[i];
    while(i+1<cps.length && (cps[i+1]==='️'||cps[i+1]==='‍'||/[\u{1F3FB}-\u{1F3FF}]/u.test(cps[i+1]))){
      i++; g+=cps[i];
      if(cps[i]==='‍' && i+1<cps.length){ i++; g+=cps[i]; }
    }
    out.push(g);
  }
  return out;
}
function typeNote(){
  if(typing) return; typing=true;
  const box=$('typed'); box.innerHTML=''; let pi=0;
  const cur=document.createElement('span'); cur.className='cursor';
  (function nextPara(){
    if(pi>=NOTE.length){
      cur.remove();
      $('signNote').style.opacity='1';
      const cb=$('closerBox');
      cb.style.display='block'; cb.style.animation='enter .9s ease both';
      $('closerText').innerHTML=CLOSER.map(t=>'<p>'+t+'</p>').join('');
      $('btnNoteBack').style.display='inline-block';
      setTimeout(()=>{ boom(); rain(); },400);
      return;
    }
    const p=document.createElement('p'); box.appendChild(p); p.appendChild(cur);
    const chars=graphemes(NOTE[pi]); let ci=0;
    (function type(){
      if(ci<chars.length){
        const g=chars[ci++];
        cur.remove(); p.appendChild(document.createTextNode(g)); p.appendChild(cur);
        if(ci%4===0) click();
        setTimeout(type, g==='.'?160:(g.length>2?90:32));
      } else { pi++; setTimeout(nextPara,600); }
    })();
  })();
}
$('btnNoteBack').addEventListener('click',()=>go('sHub'));

/* ===================== CONFETTI ===================== */
const cv=$('conf'), ctx=cv.getContext('2d');
let parts=[], running=false;
function sizeC(){ cv.width=innerWidth*devicePixelRatio; cv.height=innerHeight*devicePixelRatio;
  ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0); }
sizeC(); addEventListener('resize',sizeC);
const COLS=['#3d93d8','#58e2ff','#bfe6ff','#ff7fae','#ffd36e','#2ee6a8','#ffffff','#c45cff'];
function add(x,y,n,up){
  for(let i=0;i<n;i++) parts.push({
    x:x+(Math.random()-.5)*120, y:y+(Math.random()-.5)*90,
    vx:(Math.random()-.5)*11, vy:up?(Math.random()*-13-3):(Math.random()*-6-1),
    r:5+Math.random()*8, c:COLS[(Math.random()*COLS.length)|0],
    a:Math.random()*6.28, va:(Math.random()-.5)*.25,
    sh:Math.random()<.5?'h':(Math.random()<.6?'f':'s'), alive:1});
  if(!running){ running=true; draw(); }
}
function boom(){ add(innerWidth/2,innerHeight/2,180,true); }
function burst(x,y,n){ add(x,y,n,true); }
function rain(){
  for(let i=0;i<80;i++) parts.push({
    x:Math.random()*innerWidth, y:-20-Math.random()*320,
    vx:(Math.random()-.5)*2, vy:2+Math.random()*3, r:6+Math.random()*9,
    c:COLS[(Math.random()*COLS.length)|0], a:Math.random()*6.28,
    va:(Math.random()-.5)*.1, sh:Math.random()<.55?'f':'h', alive:1});
  if(!running){ running=true; draw(); }
}
function heartPath(s){
  ctx.beginPath(); ctx.moveTo(0,s*.3);
  ctx.bezierCurveTo(0,-s*.1,-s,-s*.35,-s,s*.15);
  ctx.bezierCurveTo(-s,s*.65,-s*.2,s*.8,0,s*1.2);
  ctx.bezierCurveTo(s*.2,s*.8,s,s*.65,s,s*.15);
  ctx.bezierCurveTo(s,-s*.35,0,-s*.1,0,s*.3); ctx.closePath();
}
function flower(s,col){
  for(let i=0;i<5;i++){
    const a=i*Math.PI*2/5;
    ctx.beginPath();
    ctx.ellipse(Math.cos(a)*s*.62,Math.sin(a)*s*.62,s*.44,s*.62,a+Math.PI/2,0,Math.PI*2);
    ctx.fillStyle=col; ctx.fill();
  }
  ctx.beginPath(); ctx.arc(0,0,s*.3,0,Math.PI*2); ctx.fillStyle='#ffd36e'; ctx.fill();
}
function draw(){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  parts.forEach(p=>{
    p.vy+=.22; p.x+=p.vx; p.y+=p.vy; p.a+=p.va; p.vx*=.995;
    if(p.y>innerHeight+60) p.alive=0;
    ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.a);
    if(p.sh==='h'){ ctx.fillStyle=p.c; heartPath(p.r*.7); ctx.fill(); }
    else if(p.sh==='f'){ flower(p.r*.85,p.c); }
    else { ctx.fillStyle=p.c; ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r*.6); }
    ctx.restore();
  });
  parts=parts.filter(p=>p.alive);
  if(parts.length) requestAnimationFrame(draw);
  else { running=false; ctx.clearRect(0,0,innerWidth,innerHeight); }
}

/* ===================== SUARA ===================== */
const musicBtn=$('music'), bgm=$('bgm');
let ac=null, ambient=false, bgmWanted=false;
function AC(){ try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); if(ac.state==='suspended') ac.resume(); }catch(e){} return ac; }

/* backsound website = lagu beneran (Hong Kong — The Weeknd) */
if(typeof BACKSOUND_FILE!=='undefined' && BACKSOUND_FILE){
  bgm.src=BACKSOUND_FILE; bgm.loop=true; bgm.volume=0;
  musicBtn.title=BACKSOUND_TITLE;
}
function fadeBgm(to,ms){
  const from=bgm.volume, t0=performance.now();
  (function step(){
    const k=Math.min(1,(performance.now()-t0)/ms);
    bgm.volume=clamp(from+(to-from)*k,0,1);
    if(k<1) requestAnimationFrame(step);
  })();
}
function startAmbient(){
  AC();                                   /* buka audio context buat efek suara */
  if(!bgm.src){ musicBtn.style.display='none'; return; }
  bgmWanted=true;
  if(ambient||filmOn) return;
  ambient=true; musicBtn.textContent='🔊'; musicBtn.classList.add('playing');
  bgm.play().then(()=>fadeBgm(.42,1400)).catch(()=>{ ambient=false; musicBtn.textContent='🎵'; musicBtn.classList.remove('playing'); });
}
function stopAmbient(){
  ambient=false; musicBtn.textContent='🎵'; musicBtn.classList.remove('playing');
  fadeBgm(0,500); setTimeout(()=>{ if(!ambient) bgm.pause(); },520);
}
musicBtn.addEventListener('click',()=>{
  if(ambient){ bgmWanted=false; stopAmbient(); } else startAmbient();
});
function click(){
  if(!AC()) return;
  const o=ac.createOscillator(), g=ac.createGain(), t=ac.currentTime;
  o.type='square'; o.frequency.value=1100+Math.random()*300;
  g.gain.setValueAtTime(.011,t); g.gain.exponentialRampToValueAtTime(.0001,t+.035);
  o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t+.04);
}
function chirp(){
  if(!AC()) return;
  const o=ac.createOscillator(), g=ac.createGain(), t=ac.currentTime;
  o.type='sawtooth';
  o.frequency.setValueAtTime(420,t);
  o.frequency.exponentialRampToValueAtTime(1250,t+.09);
  o.frequency.exponentialRampToValueAtTime(700,t+.2);
  g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(.045,t+.02);
  g.gain.exponentialRampToValueAtTime(.0001,t+.26);
  o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t+.28);
}
function buzz(){
  if(!AC()) return;
  const o=ac.createOscillator(), g=ac.createGain(), t=ac.currentTime;
  o.type='sawtooth'; o.frequency.setValueAtTime(220,t); o.frequency.exponentialRampToValueAtTime(90,t+.28);
  g.gain.setValueAtTime(.06,t); g.gain.exponentialRampToValueAtTime(.0001,t+.3);
  o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t+.32);
}
function chime(){
  if(!AC()) return;
  [392,523.25,659.25,1046.5].forEach((f,i)=>{
    const o=ac.createOscillator(), g=ac.createGain(), t=ac.currentTime+i*.09;
    o.type='sine'; o.frequency.value=f;
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.1,t+.03);
    g.gain.exponentialRampToValueAtTime(.0001,t+1.5);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t+1.6);
  });
}

/* ===================== MULAI ===================== */
go('sLock');
