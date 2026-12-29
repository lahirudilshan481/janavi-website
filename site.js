{
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)];
/* focus rings only for people using the keyboard */
addEventListener('keydown',e=>{if(e.key==='Tab')document.documentElement.classList.add('keys')});addEventListener('pointerdown',()=>document.documentElement.classList.remove('keys'));
/* phone menu: one sheet that opens out of its own button */
const setMenu=o=>{const m=$('menu'),r=m.getBoundingClientRect(),n=$('nav'),q=n.getBoundingClientRect();if(o){n.style.setProperty('--mx',r.left+r.width/2-q.left+'px');n.style.setProperty('--my',r.top+r.height/2-q.top+'px')}
n.classList.toggle('open',o);m.setAttribute('aria-expanded',o);m.setAttribute('aria-label',o?'Close menu':'Menu');document.documentElement.classList.toggle('held',o)};
$('menu').onclick=()=>setMenu(!$('nav').classList.contains('open'));
$('nav').addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){setMenu(false);$('menu').focus()}});
matchMedia('(min-width:1021px)').addEventListener('change',()=>setMenu(false));
/* already on Home: the logo and the Home link glide back to the top */
document.addEventListener('click',e=>{const a=e.target.closest('a[href="index.html"],a[href="#home"]'),t=document.querySelector('.front');if(!a||!t||!t.offsetHeight||e.metaKey||e.ctrlKey)return;e.preventDefault();const c=matchMedia('(prefers-reduced-motion:reduce)').matches;self.glide?glide.scrollTo(0):scrollTo({top:0,behavior:c?'auto':'smooth'})});
/* Header: on Home the curved cut around the menu stretches out into a floating bar */
const fronts=all('.front,.cover'),h=document.querySelector('header'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let sNow=0,sRun=0,home=false,big=false,wide=0,edgeIn=0,edgeFrom=0;const skin=h.querySelector('.skin'),line=h.querySelector('.edge path');
/* one outline, seven points a side: the curved cut, a plain bar, and the round end of the floating bar. It is blended, never swapped. */
const CUT=[[-78,0],[-58,0],[-49.5,15],[-40.5,30],[-31.5,45],[-22,60],[0,60]],BAR=[[0,0],[0,0],[0,20],[0,30],[0,40],[0,60],[0,60]],CAP=[[30,0],[13.4,0],[0,13.4],[0,30],[0,46.6],[13.4,60],[30,60]];
const outline=s=>{const A=home?(big?CUT:CAP):BAR,x=edgeFrom+(edgeIn-edgeFrom)*s,p=A.map(([a,b],i)=>[x+a+(CAP[i][0]-a)*s,b+(CAP[i][1]-b)*s]),L=p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)),R=p.map(q=>(wide-q[0]).toFixed(1)+' '+q[1].toFixed(1));
const d=`M${L[0]}C${L[1]} ${L[2]} ${L[3]}C${L[4]} ${L[5]} ${L[6]}L${R[6]}C${R[5]} ${R[4]} ${R[3]}C${R[2]} ${R[1]} ${R[0]}Z`;skin.style.clipPath=`path("${d}")`;line.setAttribute('d',d)};const put=(k,v)=>h.style.setProperty(k,v);
const fit=()=>{home=fronts.some(x=>x.offsetHeight>0);big=innerWidth>1020;h.classList.toggle('wide',home);const W=h.clientWidth,rim=(W-Math.min(1160,W-24))/2,g=parseFloat(getComputedStyle(h).paddingLeft);
put('--in',rim+'px');put('--dx',rim+(big?20:12)-g+'px');wide=W;edgeIn=rim;edgeFrom=home&&big?(W-$('nav').offsetWidth)/2:0;want()};
const ease=()=>{const g=Math.min(1,Math.max(0,(scrollY-6)/240));sNow=still?g:sNow+(g-sNow)*.11;sRun=Math.abs(g-sNow)>.0015&&!still;if(!sRun)sNow=g;const s=sNow*sNow*(3-2*sNow);
put('--s',s.toFixed(4));outline(s);put('--o',home&&!big?s.toFixed(3):1);h.classList.toggle('over',home&&s<(big?.72:.4));if(sRun)requestAnimationFrame(ease)};
function want(){if(!sRun){sRun=1;requestAnimationFrame(ease)}}
addEventListener('scroll',want,{passive:true});addEventListener('resize',fit);document.fonts?.ready.then(fit);fit()
/* Home: one pinned scene driven by scroll, smoothed a little on every frame */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=x=>Math.min(1,Math.max(0,x)),span=(p,a,b)=>{const t=cl((p-a)/(b-a));return t*t*(3-2*t)};
/* Glide on mouse wheel and trackpad; phones keep their own touch scrolling */
if(!calm&&self.Lenis)self.glide=new Lenis({autoRaf:true,lerp:.085,wheelMultiplier:.95,allowNestedScroll:true,anchors:true});
if($('pin')){const pin=$('pin'),hero=pin.firstElementChild,says=all('.say2');
let now=0,run=0;
const goal=()=>{const b=pin.getBoundingClientRect();return b.height?cl(-b.top/(b.height-innerHeight)):0};
const paint=p=>{hero.style.setProperty('--y',span(p,.05,.8));hero.style.setProperty('--b',cl((p-.2)/.6));
[[-.1,-.02,.2,.29],[.31,.41,.56,.65],[.68,.79,2,3]].forEach(([a,b,c,d],i)=>{const x=span(p,a,b),y=span(p,c,d),o=x*(1-y);says[i].style.opacity=o;says[i].style.transform=`translateY(calc(${innerWidth>820?'-50%':'0px'} + ${(1-x)*44-y*44}px))`;says[i].style.visibility=o?'':'hidden'})};
const step=()=>{const g=goal();now+=(g-now)*.16;if(Math.abs(g-now)<.0004){now=g;run=0}else run=requestAnimationFrame(step);paint(now)};
if(!calm){const on=()=>{if(!run)run=requestAnimationFrame(step)};addEventListener('scroll',on,{passive:true});addEventListener('resize',on);now=goal();paint(now)}else paint(1)
const gal=$('gal'),move=d=>gal.scrollBy({left:d*(gal.firstElementChild.offsetWidth+20),behavior:calm?'auto':'smooth'}),ends=()=>{$('back').disabled=gal.scrollLeft<8;$('fwd').disabled=gal.scrollLeft>gal.scrollWidth-gal.clientWidth-8};
$('back').onclick=()=>move(-1);$('fwd').onclick=()=>move(1);gal.onscroll=ends;gal.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}};ends()}
/* keep the header still while pages change */
for(const n of['pageswap','pagereveal'])addEventListener(n,e=>{if(e.viewTransition){const r=document.documentElement;r.classList.add('vt');e.viewTransition.finished.finally(()=>r.classList.remove('vt'))}});
/* Phones: the Call and Quote bar stays away while the screen already has those buttons */
{const bar=$('bar'),spots=all('.front,.cover,.end,footer,#f'),view=()=>bar.classList.toggle('show',scrollY>160&&!spots.some(e=>{const r=e.getBoundingClientRect();return r.height&&r.top<innerHeight*.8&&r.bottom>innerHeight*.35}));
addEventListener('scroll',view,{passive:true});addEventListener('resize',view);view()}
/* Drawing and built comparison */
if($('cmp')){const box=$('cmp'),cut=$('cut'),set=v=>box.style.setProperty('--x',v+'%');let hand=calm;
cut.oninput=()=>{hand=true;set(cut.value)};cut.onpointerdown=()=>{hand=true;box.classList.remove('keys')};cut.onkeydown=()=>box.classList.add('keys');cut.onkeyup=e=>{if(e.key==='Tab')box.classList.add('keys')};
/* it wipes from drawing to built as you scroll, until someone takes hold of it */
const wipe=()=>{if(hand)return;const r=box.getBoundingClientRect();if(!r.height||r.bottom<0||r.top>innerHeight)return;const v=76-56*span((innerHeight-r.top)/innerHeight,.62,1.06);cut.value=v;set(v)};
addEventListener('scroll',wipe,{passive:true});addEventListener('resize',wipe);wipe()}
/* Concept films: put house.mp4, apartment.mp4 and commercial.mp4 in the videos folder and they play here */
if($('films')){const films=all('.film'),tabs=all('.tab'),go=f=>films.forEach((x,i)=>{const on=x===f,v=x.querySelector('video');x.classList.toggle('on',on);tabs[i].setAttribute('aria-selected',on);tabs[i].tabIndex=on?0:-1;if(on&&!calm&&x.classList.contains('has'))v.play().catch(()=>{});else v.pause()});
tabs.forEach((t,i)=>{t.onclick=()=>go(films[i]);t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=(i+d+tabs.length)%tabs.length;go(films[n]);tabs[n].focus()}}});
films.forEach(x=>{const v=x.querySelector('video'),b=x.querySelector('.full');
v.onloadeddata=()=>{x.classList.add('has');b.hidden=false;if(x.classList.contains('on'))go(x)};
b.onclick=()=>{v.controls=true;const r=v.requestFullscreen?.()??v.webkitEnterFullscreen?.();r?.catch?.(()=>v.controls=false)}});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)films.forEach(x=>x.querySelector('video').controls=false)});
const near=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){near.disconnect();all('.film video').forEach(v=>{v.preload='auto';v.src=v.dataset.src})}},{rootMargin:'400px'});near.observe($('films'))}
/* Years count up the first time they are seen */
if(!calm){const nums=all('.team b').filter(b=>/^\d/.test(b.textContent)),count=new IntersectionObserver(l=>l.forEach(e=>{if(!e.isIntersecting)return;count.unobserve(e.target);const b=e.target,n=parseInt(b.textContent),t0=performance.now();
const f=t=>{const k=Math.min(1,(t-t0)/1100);b.textContent=Math.round(n*(1-(1-k)**3))+'+ years';if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});nums.forEach(b=>count.observe(b))}
/* Home: night globe that turns to the Gulf and Sri Lanka as it scrolls into view */
if($('globe')&&self.d3){const box=$('globe'),cv=box.querySelector('canvas'),g=cv.getContext('2d'),chips=[...box.querySelectorAll('.chip')],A=[54.9,24.6],B=[80.2,7.2],C=[51.4,25.3],mids=[d3.geoInterpolate(A,B),d3.geoInterpolate(C,B)],rise=[.2,.34],
proj=d3.geoOrthographic().clipAngle(90),path=d3.geoPath(proj,g),grid=d3.geoGraticule().step([15,15])(),
lights=[[55.3,25.2,3],[54.4,24.4,2.4],[51.5,25.3,2],[46.7,24.7,2.6],[39.2,21.5,2],[58.4,23.6,1.6],[48,29.4,1.8],[50.1,26.4,1.8],[44.4,33.3,2],[51.4,35.7,2.4],[59.6,36.3,1.4],[31.2,30,2.8],[29,41,2.6],[35.2,31.8,1.5],[67,24.9,2.6],[74.3,31.5,2.4],[73.1,33.7,1.7],[69.2,34.5,1.4],[72.9,19.1,3],[77.2,28.6,3],[77.6,13,2.4],[80.3,13.1,2.3],[78.5,17.4,2.2],[88.4,22.6,2.5],[72.6,23,2],[73.9,18.5,1.8],[76.3,10,1.6],[75.8,26.9,1.5],[80.9,26.8,1.6],[90.4,23.8,2.4],[85.3,27.7,1.4],[96.2,16.9,1.7],[100.5,13.8,2.5],[101.7,3.1,2],[103.8,1.4,2.2],[79.9,6.9,2.4],[80.6,7.3,1.3],[80.2,6,1.2],[80,9.7,1.2],[36.8,-1.3,1.8],[38.7,9,1.8],[45.3,2,1.2],[39.3,-6.8,1.4],[44.2,15.4,1.3],[69.3,41.3,1.6],[32.6,15.6,1.6]];
let W=0,H=0,R=0,X=0,Y=0,raf=0,seen=false;
const size=()=>{W=box.clientWidth;H=box.clientHeight;const k=Math.min(2,devicePixelRatio||1);cv.width=W*k;cv.height=H*k;g.setTransform(k,0,0,k,0,0);const wide=innerWidth>820;R=wide?Math.min(W*.37,H*.8):Math.min(W*.82,360);X=wide?W*.73:W*.5;Y=wide?H*.62:H*.78;proj.scale(R).translate([X,Y])};
/* a point lifted above the surface, so the line arches over the sea */
const lift=(t,j=0)=>{const p=proj(mids[j](t));if(!p)return null;const h=1+rise[j]*Math.sin(Math.PI*t);return[X+(p[0]-X)*h,Y+(p[1]-Y)*h-R*rise[j]*.5*Math.sin(Math.PI*t)]};
const glow=(x,y,r,c,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c+a+')');q.addColorStop(1,c+'0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const draw=now=>{const r=box.getBoundingClientRect(),q=calm?1:cl((innerHeight-r.top)/(innerHeight*.5+r.height*.5)),e=1-(1-q)**3;
proj.rotate([-(12+55*e)+(calm?0:Math.sin(now/9000)*1.6),-17]);g.clearRect(0,0,W,H);
let s=g.createRadialGradient(X,Y,R*.94,X,Y,R*1.22);s.addColorStop(0,'rgba(120,184,255,.5)');s.addColorStop(.25,'rgba(80,150,235,.2)');s.addColorStop(1,'rgba(60,130,220,0)');g.fillStyle=s;g.beginPath();g.arc(X,Y,R*1.22,0,7);g.fill();
s=g.createRadialGradient(X-R*.35,Y-R*.45,R*.1,X,Y,R);s.addColorStop(0,'#1f5da3');s.addColorStop(.55,'#0f3566');s.addColorStop(1,'#061733');g.fillStyle=s;g.beginPath();g.arc(X,Y,R,0,7);g.fill();
g.beginPath();path(grid);g.strokeStyle='rgba(191,220,246,.09)';g.lineWidth=1;g.stroke();
g.beginPath();path(LAND);s=g.createRadialGradient(X-R*.3,Y-R*.4,R*.1,X,Y,R);s.addColorStop(0,'#3d7fc4');s.addColorStop(.6,'#235790');s.addColorStop(1,'#0d2c55');g.fillStyle=s;g.fill();g.strokeStyle='rgba(191,220,246,.45)';g.lineWidth=.8;g.stroke();
HOMES.forEach(h=>{g.save();g.shadowColor='#9fd0ff';g.shadowBlur=22;g.beginPath();path(h);g.fillStyle='#e8f4ff';g.fill();g.restore()});
const c=proj.invert([X,Y]);lights.forEach(([x,y,z])=>{if(d3.geoDistance([x,y],c)>1.45)return;const p=proj([x,y]);glow(p[0],p[1],z*R/115,'rgba(255,205,130,',.55);g.fillStyle='#fff0d2';g.beginPath();g.arc(p[0],p[1],z*R/900+.5,0,7);g.fill()});
s=g.createRadialGradient(X-R*.3,Y-R*.4,R*.5,X,Y,R);s.addColorStop(0,'rgba(6,23,51,0)');s.addColorStop(1,'rgba(6,23,51,.62)');g.fillStyle=s;g.beginPath();g.arc(X,Y,R,0,7);g.fill();
g.strokeStyle='rgba(191,226,255,.55)';g.lineWidth=1.2;g.beginPath();g.arc(X,Y,R,Math.PI*1.02,Math.PI*1.8);g.stroke();
const n=calm?1:cl((q-.45)/.4);mids.forEach((_,j)=>{const pts=[];for(let i=0;i<=60*n;i++){const p=lift(i/60,j);if(p)pts.push(p)}
if(pts.length>1){g.lineCap='round';[[j?7:9,'rgba(140,200,255,.18)'],[j?1.8:2.6,j?'rgba(255,255,255,.8)':'#fff']].forEach(([w,k])=>{g.lineWidth=w;g.strokeStyle=k;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()})}});
if(n===1&&!calm){mids.forEach((_,j)=>{const t=(now/2600+j*.7)%2,p=lift(t<1?t:2-t,j);glow(p[0],p[1],j?15:20,'rgba(255,255,255,',.9);g.fillStyle='#fff';g.beginPath();g.arc(p[0],p[1],j?2.8:3.6,0,7);g.fill()})}
const dot=R<400?5:7;[A,B,C].forEach((z,i)=>{const p=proj(z);if(!calm){const k=(now/2400+i*.5)%1;g.strokeStyle=`rgba(255,255,255,${(1-k)*.7})`;g.lineWidth=1.5;g.beginPath();g.arc(p[0],p[1],dot+k*(i===2?16:30),0,7);g.stroke()}
g.fillStyle='#1c5fa8';g.strokeStyle='#fff';g.lineWidth=dot*.42;g.beginPath();g.arc(p[0],p[1],dot,0,7);g.fill();g.stroke();const b=chips[i];const x=[p[0]-b.offsetWidth*.62,Math.min(p[0]+20,W-b.offsetWidth-10),R<400?p[0]-b.offsetWidth*.86:p[0]-b.offsetWidth-18][i],y=p[1]+[dot+13,26-b.offsetHeight/2,R<400?-b.offsetHeight-dot-12:-10-b.offsetHeight/2][i];b.style.transform=`translate(${Math.max(10,x)}px,${y}px)`})};
const loop=t=>{if(box.offsetHeight){if(box.clientWidth!==W||box.clientHeight!==H)size();draw(t)}raf=seen&&!calm?requestAnimationFrame(loop):0};
new IntersectionObserver(l=>{seen=l[0].isIntersecting;if(seen&&!raf)raf=requestAnimationFrame(loop)}).observe(box);
addEventListener('resize',()=>{if(calm&&seen)requestAnimationFrame(loop)})}
/* Live city times */
const at=(d,z)=>d.toLocaleTimeString('en-GB',{timeZone:z,hour:'2-digit',minute:'2-digit'}),clocks=()=>all('[data-tz]').forEach(e=>e.textContent=at(new Date(),e.dataset.tz)+(e.closest('.clock,.chip')?'':' now'));
/* Remote management: working-day overlap with live clocks */
if($('day')){const S=8,E=22,p=h=>(h-S)/(E-S)*100+'%',w=(a,b)=>(b-a)/(E-S)*100+'%';
$('day').innerHTML=[['Sri Lanka',9,'Asia/Colombo','lk'],['Dubai',10.5,'Asia/Dubai','ae'],['Doha',11.5,'Asia/Qatar','qa']].map(([c,s,z,k],i)=>`<span><img class="flag" src="flag-${k}.svg" alt="">${c}<small data-tz="${z}"></small></span><div class="track${i?'':' home'}"><i style="left:${p(s)};width:${w(s,s+8)}"></i>${i?`<b style="left:${p(s)};width:${w(s,17)}">${17-s} hours shared</b>`:''}<u></u></div>`).join('')+'<span></span><div class="axis">'+[9,13,17,21].map(h=>`<span style="left:${p(h)}">${h>12?h-12+' pm':h+' am'}</span>`).join('')+'</div>';
const tick=()=>{const d=new Date();const [h,m]=at(d,'Asia/Colombo').split(':').map(Number),x=h+m/60,on=x>=S&&x<=E;
all('.track u').forEach(u=>{u.hidden=!on;u.style.left=p(x)});$('nowtxt').textContent=on?'The bright line is the time now. ':''};tick();setInterval(tick,20000)}
clocks();setInterval(clocks,10000);
/* Projects: country filter and picture viewer */
all('.filter .btn').forEach(b=>b.onclick=()=>{all('.filter .btn').forEach(x=>x.setAttribute('aria-pressed',x===b));all('[data-c]').forEach(e=>e.hidden=b.value&&e.dataset.c!==b.value)});
if($('box')){let set=[],at=0;const show=i=>{at=(i+set.length)%set.length;const m=set[at].firstElementChild;$('big').src=m.src;$('big').alt=m.alt;$('bigcap').textContent=set[at].closest('.case').querySelector('h2,h3').textContent};
all('.zoom').forEach(b=>b.onclick=()=>{set=all('.zoom').filter(z=>z.offsetParent);show(set.indexOf(b));$('box').showModal()});
$('prev').onclick=()=>show(at-1);$('next').onclick=()=>show(at+1);$('close').onclick=()=>$('box').close();
$('box').onclick=e=>{if(e.target===$('box'))$('box').close()};$('box').onkeydown=e=>{if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)}}
/* Contact: send.php emails the enquiry. If it cannot, the visitor gets the text ready to email. */
if($('f')){const v=i=>$(i).value.trim(),keys=['name','email','phone','place','need','stage','msg','website'];
const byHand=()=>{const t=[['Name','name'],['Email','email'],['Phone','phone'],['Location','place'],['Service','need'],['Stage','stage']].filter(x=>v(x[1])).map(x=>x[0]+': '+v(x[1])).join('\n')+'\n\n'+v('msg');
$('txt').textContent=t;$('mail').href='mailto:info@janavient.com?subject='+encodeURIComponent('Project enquiry: '+v('need'))+'&body='+encodeURIComponent(t);$('out').hidden=false;$('copy').textContent='Copy text'};
$('f').onsubmit=async e=>{e.preventDefault();const b=$('go');b.disabled=true;b.textContent='Sending';$('out').hidden=$('sent').hidden=true;let ok=false;
try{const r=await fetch('send.php',{method:'POST',body:new URLSearchParams(keys.map(k=>[k,v(k)])),signal:AbortSignal.timeout(20000)});ok=r.ok&&(await r.json()).ok===true}catch{}
b.disabled=false;b.textContent='Send enquiry';if(ok){$('f').reset();$('sent').hidden=false}else byHand()};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('txt').textContent);$('copy').textContent='Copied'}catch{$('copy').textContent='Select the text to copy'}}}
/* Opening on Home, once per visit: a small globe turns, then opens onto the hero. Any key, click or scroll skips it. */
{const box=$('intro');if(box){let seen=false;try{seen=sessionStorage.getItem('janavi-intro')==='1';sessionStorage.setItem('janavi-intro','1')}catch{}
const elsewhere=/^#(services|remote|projects|about|contact)$/.test(location.hash);
if(calm||seen||elsewhere||!self.d3)box.remove();else{const root=document.documentElement,cv=box.querySelector('canvas'),g=cv.getContext('2d'),pr=d3.geoOrthographic().scale(236).translate([280,280]).clipAngle(90),pa=d3.geoPath(pr,g),t0=performance.now();let done=false;root.classList.add('wait');
const open=()=>{if(done)return;done=true;root.classList.remove('wait');box.classList.add('open');setTimeout(()=>box.remove(),1250)};
const spin=t=>{const k=Math.min(1,(t-t0)/1500),e=1-(1-k)**3;pr.rotate([-(-190+257*e),-15]);g.clearRect(0,0,560,560);
let s=g.createRadialGradient(280,280,220,280,280,280);s.addColorStop(0,'rgba(120,184,255,.55)');s.addColorStop(1,'rgba(80,150,235,0)');g.fillStyle=s;g.fillRect(0,0,560,560);
s=g.createRadialGradient(190,170,20,280,280,236);s.addColorStop(0,'#2f7ed0');s.addColorStop(1,'#08214a');g.fillStyle=s;g.beginPath();g.arc(280,280,236,0,7);g.fill();
g.beginPath();pa(LAND);g.fillStyle='#e8f2fc';g.fill();
if(!box.isConnected)return;if(k>=1)open();requestAnimationFrame(spin)};requestAnimationFrame(spin);
for(const n of['pointerdown','keydown','wheel','touchmove'])addEventListener(n,open,{once:true,passive:true})}}}
/* Pointer touches: buttons lean, cards catch the light */
if(!calm&&matchMedia('(hover:hover)').matches){all('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--tx',((e.clientX-r.left)/r.width-.5)*14+'px');b.style.setProperty('--ty',((e.clientY-r.top)/r.height-.5)*12+'px')});b.addEventListener('pointerleave',()=>{b.style.setProperty('--tx','0px');b.style.setProperty('--ty','0px')})});
all('.tile').forEach(b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')}))}
}
