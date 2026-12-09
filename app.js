const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
/* local storage for owner edits */
const DB=new Promise(r=>{try{const q=indexedDB.open('sd',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}});
const dbget=async k=>{const d=await DB;return d?new Promise(r=>{const q=d.transaction('f').objectStore('f').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r()}):null};
const dbset=async(k,v)=>{const d=await DB;if(d)await new Promise(r=>{const t=d.transaction('f','readwrite');t.objectStore('f').put(v,k);t.oncomplete=r;t.onerror=r})};
/* matrix rain */
const cv=$('#rain');
if(cv&&!RM){const x=cv.getContext('2d');let w,h,y;const S=()=>{w=cv.width=innerWidth;h=cv.height=innerHeight;y=Array(Math.ceil(w/16)).fill(0).map(()=>Math.random()*h/16)};S();addEventListener('resize',S);
setInterval(()=>{x.fillStyle='rgba(2,11,20,.14)';x.fillRect(0,0,w,h);x.fillStyle='#00ffe7';x.font='14px monospace';y.forEach((v,i)=>{x.fillText(Math.random()<.5?'0':'1',i*16,v*16);y[i]=v*16>h&&Math.random()>.97?0:v+1})},70)}
/* simulated threat map: attacks arrive at the Sri Lanka node and get blocked */
const ob=$('#orb');
if(ob){const x=ob.getContext('2d'),D=Math.min(devicePixelRatio||1,2),PI=Math.PI;let S,R;
const fit=()=>{S=ob.clientWidth||240;ob.width=ob.height=S*D;R=S*.34;x.setTransform(D,0,0,D,0,0)};fit();addEventListener('resize',fit);
const V=(la,lo)=>{la*=PI/180;lo*=PI/180;return[Math.cos(la)*Math.sin(lo),Math.sin(la),Math.cos(la)*Math.cos(lo)]};
const C=[['Colombo',6.9,79.9],['London',51.5,-.1],['New York',40.7,-74],['Tokyo',35.7,139.7],['Sydney',-33.9,151.2],['Dubai',25.2,55.3],['Sao Paulo',-23.5,-46.6],['Cape Town',-33.9,18.4],['Singapore',1.35,103.8]].map(([n,a,b])=>({n,v:V(a,b)})),H=C[0].v;
const dots=[...Array(380)].map((_,i)=>{const y=1-2*i/379,r=Math.sqrt(1-y*y),a=i*2.39996;return[Math.cos(a)*r,y,Math.sin(a)*r]});
let t=-1.3,sp=.0035,tl=.3,tt=.3,pk=[],pl=[],n=0,last=0;const cnt=$('#blk');
addEventListener('pointermove',e=>{sp=.0035+(e.clientX/innerWidth-.5)*.006;tt=.15+e.clientY/innerHeight*.4});
const rot=q=>{const c=Math.cos(t),s=Math.sin(t),X=q[0]*c+q[2]*s,Z=-q[0]*s+q[2]*c,u=Math.cos(tl),w=Math.sin(tl);return[X,q[1]*u-Z*w,q[1]*w+Z*u]},pr=p=>[S/2+p[0]*R,S/2-p[1]*R];
const arc=(a,b,s)=>{const w=Math.acos(Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])),k=Math.sin(w),u=Math.sin((1-s)*w)/k,v=Math.sin(s*w)/k,h=1+.3*Math.sin(PI*s);return[(a[0]*u+b[0]*v)*h,(a[1]*u+b[1]*v)*h,(a[2]*u+b[2]*v)*h]};
const line=(f,N)=>{let on=false;x.beginPath();for(let i=0;i<=N;i++){const p=rot(f(i/N));if(p[2]<0){on=false;continue}const q=pr(p);on?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]);on=true}x.stroke()};
(function d(ts){t+=sp;tl+=(tt-tl)*.03;x.clearRect(0,0,S,S);
const g=x.createRadialGradient(S/2,S/2,R*.7,S/2,S/2,R*1.2);g.addColorStop(0,'rgba(0,102,255,.14)');g.addColorStop(1,'rgba(0,102,255,0)');x.fillStyle=g;x.beginPath();x.arc(S/2,S/2,R*1.2,0,2*PI);x.fill();
x.lineWidth=.6;x.strokeStyle='rgba(0,255,231,.17)';
for(let la=-60;la<=60;la+=30)line(f=>V(la,f*360),60);for(let lo=0;lo<360;lo+=30)line(f=>V(-90+f*180,lo),30);
dots.forEach(a=>{const p=rot(a);if(p[2]<0)return;const q=pr(p);x.fillStyle='rgba(0,255,231,'+(.1+.4*p[2])+')';x.fillRect(q[0],q[1],1.3,1.3)});
if(!RM&&ts-last>1600){last=ts;pk.push({a:C[1+Math.random()*8|0].v,t:ts})}
x.lineWidth=1;
pk=pk.filter(k=>{const s=(ts-k.t)/2000;if(s>=1){pl.push({t:ts});cnt&&(cnt.textContent=++n);return false}
x.strokeStyle='rgba(255,0,102,.2)';line(f=>arc(k.a,H,f*s),24);
for(let j=0;j<7;j++){const p=rot(arc(k.a,H,Math.max(0,s-j*.018)));if(p[2]<0)continue;const q=pr(p);x.fillStyle='rgba(255,0,102,'+(1-j/7)+')';x.beginPath();x.arc(q[0],q[1],2.4-j*.25,0,2*PI);x.fill()}return true});
C.forEach((c,i)=>{const p=rot(c.v);if(p[2]<0)return;const q=pr(p);x.fillStyle=i?'#7aa2bd':'#00ffe7';x.beginPath();x.arc(q[0],q[1],i?2:3.6,0,2*PI);x.fill();
if(!i){const m=(ts%2400)/2400;x.strokeStyle='rgba(0,255,231,'+(1-m)+')';x.beginPath();x.arc(q[0],q[1],4+m*14,0,2*PI);x.stroke();if(p[2]>.35){x.fillStyle='#00ffe7';x.font='11px "Share Tech Mono",monospace';x.fillText('SRI LANKA',q[0]+9,q[1]-8)}}});
pl=pl.filter(o=>{const s=(ts-o.t)/900;if(s>=1)return false;const p=rot(H);if(p[2]>0){const q=pr(p);x.strokeStyle='rgba(77,148,255,'+(1-s)+')';x.lineWidth=1.6;x.beginPath();x.arc(q[0],q[1],6+s*26,0,2*PI);x.stroke()}return true});
RM||requestAnimationFrame(d)})(0)}
/* progress, cursor, tilt, magnet */
let mx=-99,my=-99,rx=-99,ry=-99,ta=null,ma=null;const cr=document.createElement('div'),cd=document.createElement('div');cr.id='cr';cd.id='cd';
if(fine){document.documentElement.classList.add('fine');document.body.append(cr,cd);(function l(){rx+=(mx-rx)*.16;ry+=(my-ry)*.16;cr.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(l)})()}
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;cd.style.transform='translate('+mx+'px,'+my+'px)';cr.classList.toggle('h',!!e.target.closest('a,button,.box,.btn'));
const g=$('#glow');if(g){g.style.left=mx+'px';g.style.top=my+'px'}
if(RM||!fine)return;const t=e.target.closest('.box,.ph'),m=e.target.closest('.btn');
if(ta&&ta!==t)ta.style.transform='';if(ma&&ma!==m)ma.style.transform='';ta=t;ma=m;
if(t){const r=t.getBoundingClientRect();t.style.transform='perspective(700px) rotateX('+(-((e.clientY-r.top)/r.height-.5)*7)+'deg) rotateY('+(((e.clientX-r.left)/r.width-.5)*9)+'deg)'}
if(m){const r=m.getBoundingClientRect();m.style.transform='translate('+((e.clientX-r.left)/r.width-.5)*14+'px,'+((e.clientY-r.top)/r.height-.5)*10+'px)'}});
document.addEventListener('pointerleave',()=>{ta&&(ta.style.transform='');ma&&(ma.style.transform='')});
/* kinetic text */
function split(e){if(e.dataset.s)return;e.dataset.s=1;let i=0;e.setAttribute('aria-label',e.textContent);e.innerHTML=e.textContent.split(' ').map(w=>'<span class="w" aria-hidden="true">'+[...w].map(c=>'<span class="ch" style="--i:'+(i++)+'">'+c+'</span>').join('')+'</span>').join(' ')}
function reveal(r){(r||document).querySelectorAll('h2,.sp').forEach(e=>{split(e);e.classList.remove('go');void e.offsetWidth;e.classList.add('go')})}
const io=new IntersectionObserver(e=>e.forEach(n=>n.isIntersecting&&n.target.classList.add('in')),{threshold:.12});$$('.rv').forEach(n=>io.observe(n));
/* curtain page transitions */
const ct=document.createElement('div');ct.id='curtain';ct.textContent='SD_';document.body.append(ct);
const cvA=(a,b,f)=>ct.animate([{transform:'translateY('+a+')'},{transform:'translateY('+b+')'}],{duration:650,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).finished.then(f);
if(document.documentElement.classList.contains('cv')){try{delete sessionStorage.cv}catch(e){}cvA('0%','-100%',()=>document.documentElement.classList.remove('cv'))}
addEventListener('pageshow',e=>{e.persisted&&ct.getAnimations().forEach(a=>a.cancel())});
document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"]');if(!a||RM||e.metaKey||e.ctrlKey||a.target)return;e.preventDefault();try{sessionStorage.cv=1}catch(x){}cvA('100%','0%',()=>location.href=a.href)});
/* soundtrack: your file if set, otherwise generated ambience */
const Snd=(()=>{const AC=window.AudioContext||window.webkitAudioContext,V=CFG.volume??.5,M={whoami:[110,[0,3,7,10],1.1],arsenal:[98,[0,2,7,9],1.5],projects:[123,[0,4,7,11],1.3],leadership:[87,[0,5,7,12],1],beyond:[104,[0,3,5,8],.8],contact:[130,[0,4,9,12],.8],research:[92,[0,3,7,8],1.6],certificates:[116,[0,2,4,9],1.2]};
let ac,mg,cur,want,on=false,tk=0,vol=V;const ui=document.createElement('div');ui.id='snd';ui.innerHTML='<button class="btn" aria-label="Toggle sound">♪ sound off</button><input type="range" min="0" max="1" step=".05" aria-label="Volume"><span class="nm"></span>';document.body.append(ui);
const bt=ui.firstChild,rg=ui.children[1],nm=ui.lastChild;rg.value=vol;
const init=()=>{if(!AC||ac)return;ac=new AC();mg=ac.createGain();mg.gain.value=vol;mg.connect(ac.destination)};
function synth(k){const[f,sc,d]=M[k]||M.whoami,g=ac.createGain(),n=ac.currentTime;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.35,n+2.5);g.connect(mg);
const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.value=700;fl.connect(g);const lf=ac.createOscillator(),lg=ac.createGain();lf.frequency.value=.12;lg.gain.value=300;lf.connect(lg);lg.connect(fl.frequency);lf.start();
const os=[[1,'sawtooth',-6],[1.5,'triangle',5],[2,'sine',0],[.5,'sine',0]].map(([m,t,c])=>{const o=ac.createOscillator();o.type=t;o.frequency.value=f*m;o.detune.value=c;o.connect(fl);o.start();return o});
const iv=setInterval(()=>{if(ac.state!=='running')return;const t=ac.currentTime,o=ac.createOscillator(),e=ac.createGain();o.frequency.value=f*4*2**(sc[Math.random()*sc.length|0]/12);e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(.2,t+.03);e.gain.exponentialRampToValueAtTime(.0001,t+1.8);o.connect(e);e.connect(g);o.start();o.stop(t+1.9)},900/d);
return{stop(){clearInterval(iv);g.gain.setTargetAtTime(0,ac.currentTime,.4);setTimeout(()=>{os.forEach(o=>o.stop());lf.stop();g.disconnect()},2000)}}}
function file(u,k){const a=new Audio(u);a.loop=true;a.volume=0;a.play().catch(()=>{});let v=0;const t=setInterval(()=>{v=Math.min(1,v+.05);a.volume=v*vol;v>=1&&clearInterval(t)},80);
const r={a,stop(){clearInterval(t);const q=setInterval(()=>{a.volume=Math.max(0,a.volume-.06);a.volume<.02&&(clearInterval(q),a.pause())},60)}};a.onerror=()=>{if(cur===r){init();cur=synth(k)}};return r}
async function play(k){want=k;const n=++tk,T=CFG.tracks[k]||{};nm.textContent=on?T.name||'':'';if(!on)return;cur&&cur.stop();cur=null;const b=await dbget('a:'+k),u=b?URL.createObjectURL(b):T.file;if(n!==tk||!on)return;init();cur=u?file(u,k):synth(k)}

function set(v) {
    on = v;

    try {
        localStorage.snd = v ? 1 : 0;
    } catch(e) {}

    bt.textContent = v ? '♪ sound on' : '♪ sound off';

    if (v) {
        init();

        if (ac && ac.state === 'suspended') {
            ac.resume().catch(() => {});
        }

        if (want) {
            play(want);
        }
    } else {
        tk++;

        if (cur) {
            cur.stop();
        }

        cur = null;
        nm.textContent = '';
    }
}

//CONNECT SOUND BUTTON
bt.addEventListener('click', function() {
    set(!on);
});

bt.addEventListener('click', function() {
    set(!on);
});
/* UI sound effects */
function fx(type) {
    if (!on) return;

    init();
    if (!ac) return;

    if (ac.state === 'suspended') {
        ac.resume();
    }

    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();

    const settings = {
        hover: { freq: 680, end: 850, duration: 0.07, volume: 0.025 },
        click: { freq: 480, end: 240, duration: 0.12, volume: 0.07 },
        intro: { freq: 330, end: 990, duration: 0.35, volume: 0.09 }
    };

    const s = settings[type] || settings.click;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(s.freq, now);
    osc.frequency.exponentialRampToValueAtTime(
        s.end, now + s.duration
    );

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(
        s.volume, now + 0.015
    );
    gain.gain.exponentialRampToValueAtTime(
        0.0001, now + s.duration
    );

    osc.connect(gain);
    gain.connect(mg);

    osc.start(now);
    osc.stop(now + s.duration + 0.02);
}

/* Hover sound */
document.addEventListener('pointerover', e => {
    const el = e.target.closest('a, button, .btn');

    if (!el || ui.contains(el) || el.contains(e.relatedTarget)) return;

    fx('hover');
});

/* Click and intro sounds */
document.addEventListener('click', e => {
    if (e.target.closest('#boot')) {
        fx('intro');
        return;
    }

    if (ui.contains(e.target)) return;

    if (e.target.closest('a, button, .btn')) {
        fx('click');
    }
});
rg.oninput=()=>{vol=+rg.value;mg&&(mg.gain.value=vol);cur&&cur.a&&(cur.a.volume=vol)};
['pointerdown','keydown'].forEach(t=>addEventListener(t,()=>{if(on){init();ac&&ac.state!=='running'&&ac.resume();cur&&cur.a&&cur.a.paused&&cur.a.play().catch(()=>{})}}));
let st=false;try{st=localStorage.snd==='1'}catch(e){}if(st)set(true);
return{play,set}})();
/* photos (config paths, or owner uploads) */
(async()=>{for(const e of $$('[data-ph]')){const k=e.dataset.ph,b=await dbget('p:'+k),u=b?URL.createObjectURL(b):CFG.photos[k];if(!u)continue;const im=new Image();im.onload=()=>{e.style.backgroundImage='url("'+u+'")';e.classList.add('ok')};im.src=u}
for(const im of $$('.cert img')){const k=im.getAttribute('src').split('/').pop().split('.')[0],b=await dbget('p:'+k);if(b){im.src=URL.createObjectURL(b);im.hidden=false}}})();
/* owner edit panel: open any page with ?edit */
if(/[?&]edit/.test(location.search)){const p=document.createElement('div');p.id='ed';
const row=(l,k,a)=>'<label>'+l+'<input type="file" accept="'+a+'" data-k="'+k+'"></label>';
p.innerHTML='<b>Edit mode</b><p>Choose a file to replace a track or photo. It is saved in this browser only. To publish it, put the file in assets/ and set its path in config.js.</p><h4>Soundtracks</h4>'+Object.keys(CFG.tracks).map(k=>row(CFG.tracks[k].name+' ('+k+')','a:'+k,'audio/*')).join('')+'<h4>Photos</h4>'+[...Object.keys(CFG.photos),'crta','ccna','office','english','boxing','astronomy','htb'].map(k=>row(k,'p:'+k,'image/*')).join('')+'<button class="btn" id="rs">reset all</button>';
document.body.append(p);p.onchange=async e=>{const f=e.target.files[0];if(f){await dbset(e.target.dataset.k,f);location.reload()}};
$('#rs').onclick=async()=>{const d=await DB,t=d.transaction('f','readwrite');t.objectStore('f').clear();t.oncomplete=()=>location.reload()}}
/* inner pages */
if(document.body.dataset.page){Snd.play(document.body.dataset.page);reveal()}

$$('.pg').forEach(p=>[...p.children].forEach((c,i)=>c.style.setProperty('--k',i)));
