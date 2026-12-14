document.documentElement.classList.add('js');
const tt=/[?&]tiktok\b/.test(location.search),film=tt||/[?&]film\b/.test(location.search);if(film){document.documentElement.classList.add('film');document.documentElement.style.setProperty('--k',tt?1340/693.33:innerWidth/320)}if(tt)document.documentElement.classList.add('tiktok');const ugc=tt&&/[?&]ugc\b/.test(location.search);if(ugc)document.documentElement.classList.add('ugc');
const once=(els,margin,step=0)=>{const io=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{setTimeout(()=>e.target.classList.add('on'),i*step);io.unobserve(e.target)}),{rootMargin:margin});els.forEach(el=>io.observe(el))};
once(document.querySelectorAll('.reveal'),'0px 0px -8% 0px');
const line=document.querySelector('.tagline p');
if(line){line.innerHTML=line.textContent.trim().split(/\s+/).map(w=>'<span>'+w+'</span>').join(' ');once(line.querySelectorAll('span'),'0px 0px -35% 0px',90)}

const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Noffly's pupils follow the mouse (desktop only)
if(!calm&&matchMedia('(pointer: fine)').matches){
 let x=0,y=0,waiting=false;
 const eyes=[...document.querySelectorAll('.noffly:not(.asleep)')];
 addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;if(waiting)return;waiting=true;requestAnimationFrame(()=>{waiting=false;
  eyes.forEach(n=>{const r=n.getBoundingClientRect();const dx=Math.max(-1,Math.min(1,(x-r.left-r.width/2)/320)),dy=Math.max(0,Math.min(1,(y-r.top-r.height/2)/320));
   n.style.setProperty('--px',(dx*10-8)+'px');n.style.setProperty('--py',(dy*3)+'px')})})},{passive:true});
}
// the faces from the app, one after another while he is on screen; a tap shows the next one
const watcher=document.querySelector('.watcher');
if(watcher){const faces=[...watcher.querySelectorAll('.face')];let i=0,timer;
 const next=()=>{faces[i].classList.remove('on');i=(i+1)%faces.length;faces[i].classList.add('on')};
 const run=on=>{clearInterval(timer);if(on&&!calm)timer=setInterval(next,2200)};
 new IntersectionObserver(([e])=>run(e.isIntersecting)).observe(watcher);
 watcher.addEventListener('click',()=>{next();run(true)})}
const sleeper=document.querySelector('.sleeper');
if(sleeper){let t;const wake=on=>{sleeper.classList.toggle('awake',on);sleeper.setAttribute('aria-pressed',on)};
 sleeper.addEventListener('click',()=>{clearTimeout(t);wake(true);t=setTimeout(()=>wake(false),3500)});
 sleeper.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(t);wake(true)}});
 sleeper.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')wake(false)})}

// a night with Noffly: the apps that steal it (a feed, short videos, a live stream chat, a messenger), then the heads-up, the lock, the shield.
const scene=document.getElementById('scene');
if(scene){const $=id=>document.getElementById(id),clock=$('clock'),btext=$('btext'),track=$('track'),floaties=$('floaties'),chat=$('chat'),dbl=$('dbl'),
  beats=[...document.querySelectorAll('.beats li')],target=$('tgt'),btn=scene.querySelector('.btn1'),op=scene.querySelector('.l-shield'),hbar=$('hbar'),msgs=$('msgs'),cin=$('cin'),send=scene.querySelector('.ch-in u'),
  locks=[...scene.querySelectorAll('.target')],layers=[...scene.querySelectorAll('.layer')],likes=[...scene.querySelectorAll('.likes')],base=likes.map(l=>parseInt(l.textContent.replace(',',''),10)),
  tgt2=$('tgt2'),tgt3=$('tgt3'),tgt4=$('tgt4'),shieldP=op.querySelector('p'),clstack=$('clstack'),cldbl=$('cldbl'),clheart=$('clheart'),clk=$('clk'),clwho=$('clwho'),clcap=$('clcap'),tbchat=$('tbchat');
 const HEART='<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.6-8 11-8 11Z"/></svg>';
 const COMMENTS=[['mia.walks','so good'],['oli_k','where is this??'],['tomas','need to go back']];
 const TUBE=[['Alex','this is so chill'],['mina','who else is up at 2am'],['K.','first time here, loving it'],['dan_99','LET\u2019S GOO'],['ola','hi from poland'],['sam','can\u2019t sleep again lol'],['juno','one more video then bed'],['pat','the vibe'],['rin','playing this on repeat'],['lu','it\u2019s so late']];
 const COL=['#6A7AC9','#E8A598','#9CC4B0','#D9B3E0','#EBC18A','#8FB8D9'];
 let timers=[],ticker,tubeTick,clipTick,visible=false,tick=0,ti=0;
 const T=tt?(/[?&]ugc\b/.test(location.search)?1:.65):1,at=(ms,fn)=>timers.push(setTimeout(fn,ms*T));
 const set=(s,t,b)=>{scene.dataset.s=s;if(t)clock.textContent=t;if(b!=null)beats.forEach((e,i)=>e.classList.toggle('on',i===b))};
 const home=on=>scene.classList.toggle('home',on);
 const show=id=>$(id).classList.add('on');
 const fly=()=>{const f=document.createElement('i');f.className='fl';f.innerHTML=HEART;f.style.right=(10+Math.random()*34)+'px';f.style.setProperty('--dx',(Math.random()*60-30)+'px');f.style.setProperty('--c',['#FF3B5C','#FF6B8B','#fff','#F2A38A'][Math.random()*4|0]);f.style.width=f.style.height=(18+Math.random()*14)+'px';floaties.appendChild(f);setTimeout(()=>f.remove(),2700)};
 const say=(who,text)=>{const p=document.createElement('p');p.className='typing';p.innerHTML='<b>'+who+'</b><span></span>';[...chat.children].forEach((c,i,a)=>{if(i<a.length-1)c.classList.add('old')});while(chat.children.length>3)chat.firstChild.remove();chat.appendChild(p);const s=p.querySelector('span');[...text].forEach((c,i)=>setTimeout(()=>{if(p.isConnected)s.textContent=text.slice(0,i+1)},i*85));setTimeout(()=>p.classList.remove('typing'),text.length*85+200)};
 const bub=(cls,text)=>{const m=document.createElement('div');m.className='m '+cls;m.textContent=text;msgs.appendChild(m);return m};
 const dots=()=>{const d=document.createElement('div');d.className='dots';d.innerHTML='<i></i><i></i><i></i>';msgs.appendChild(d);return d};
 const tubeMsg=()=>{const [n,t]=TUBE[ti%TUBE.length],c=COL[ti%COL.length];const p=document.createElement('p');if(ti===6){p.className='sc';p.innerHTML='<b>'+n+' \u00b7 $5.00</b>good night everyone';}else{p.style.setProperty('--c',c);p.innerHTML='<i></i><span><b>'+n+'</b>'+t+'</span>'}ti++;tbchat.appendChild(p);while(tbchat.children.length>14)tbchat.firstChild.remove()};
 const pop=el=>{el.classList.remove('pop');void el.getBoundingClientRect();el.classList.add('pop')};
 const reset=()=>{scene.classList.add('nt');setTimeout(()=>scene.classList.remove('nt'),80);timers.forEach(clearTimeout);timers=[];scene.classList.remove('after');scene.style.removeProperty('--ox');scene.style.removeProperty('--oy');[ticker,tubeTick,clipTick].forEach(clearInterval);home(false);locks.forEach(l=>l.classList.remove('tap','locked'));layers.forEach(l=>l.classList.remove('on'));btn.classList.remove('press');hbar.classList.remove('swipe');
  floaties.textContent='';chat.textContent='';msgs.textContent='';tbchat.textContent='';cin.textContent='';send.classList.remove('go');dbl.classList.remove('pop');cldbl.classList.remove('pop');clheart.classList.remove('liked');clstack.classList.remove('next');clwho.textContent='@mia.walks';clcap.textContent='night drive, windows down';clk.textContent='482K';
  likes.forEach((l,i)=>l.textContent=base[i].toLocaleString('en-US')+' likes');tick=0;ti=0;track.classList.remove('rolling');track.style.transition='none';void track.offsetWidth;track.style.transition='';set('feed','22:18',-1)};
 const iconPos=el=>{const a=el.getBoundingClientRect(),s=scene.getBoundingClientRect();return [((a.left+a.width/2-s.left)/s.width*100)+'%',((a.top+a.height/2-s.top)/s.height*100)+'%']};
 const drop=name=>{hbar.classList.remove('swipe');op.style.transition='none';op.style.transform='scale(.97)';op.style.borderRadius='44px';void op.offsetWidth;op.style.transition='';op.style.transform='';op.style.borderRadius='';op.style.setProperty('--ox','50%');op.style.setProperty('--oy','50%');shieldP.textContent=name+' is blocked until 7:00.';set('shield',null,2)};
 const goHome=(el,t,ms)=>{at(ms,()=>hbar.classList.add('swipe'));at(ms+300,()=>{const p=iconPos(el);op.style.setProperty('--ox',p[0]);op.style.setProperty('--oy',p[1]);scene.classList.add('after');layers.forEach(l=>l.classList.remove('on'));home(true);set('back',t)});at(ms+900,()=>el.classList.add('locked'))};
 const openApp=(el,id,t,ms)=>{at(ms,()=>el.classList.add('tap'));at(ms+250,()=>{el.classList.remove('tap');const p=iconPos(el);scene.style.setProperty('--ox',p[0]);scene.style.setProperty('--oy',p[1]);home(false);set('feed',t,-1);show(id)})};
 const play=()=>{reset();
  track.classList.add('rolling');
  // every app gets the same three beats: heads-up, time's up, shield, then it folds into its icon
  const night=(A,name,el,t1,t2,cleanup)=>{
   if(ugc&&A===0){at(2200,()=>{btext.textContent='Time\u2019s up.';set('n2',t2,1)});at(4400,()=>{cleanup&&cleanup();drop(name)});return}
   at(A+2200,()=>{btext.textContent='10 minutes. Finish the thing, not the feed.';set('n1',t1,0)});
   at(A+4000,()=>set('feed'));
   at(A+4300,()=>{btext.textContent='Time\u2019s up.';set('n2',t2,1)});
   at(A+5600,()=>{cleanup&&cleanup();drop(name)});
   goHome(el,t2,A+7800)};
  // 1 · Scroll (a feed)
  ticker=setInterval(()=>{tick++;if(tick%3===0||Math.random()<.5)fly();if(tick%2===0)likes.forEach((l,i)=>{l.textContent=(base[i]+tick*(i+2)).toLocaleString('en-US')+' likes'})},330);
  [900,3000].forEach(ms=>at(ms,()=>pop(dbl)));
  COMMENTS.forEach((c,i)=>at(700+i*1300,()=>say(c[0],c[1])));
  night(0,'Scroll',tgt,'22:20','22:30',()=>clearInterval(ticker));
  // 2 · Tube (a live stream chat)
  openApp(tgt4,'ltube','22:40',10200);
  at(10900,()=>{tubeMsg();tubeTick=setInterval(tubeMsg,520)});
  night(10200,'Tube',tgt4,'22:40','22:50',()=>clearInterval(tubeTick));
  // 3 · Chat (a messenger)
  openApp(tgt2,'lchat','23:00',20400);
  at(21100,()=>bub('in','are you still up?'));
  at(21900,()=>{window._d=dots()});
  at(22700,()=>{window._d&&window._d.remove();bub('in','you have to see this')});
  [...'omg send it'].forEach((c,i)=>at(23000+i*90,()=>{cin.textContent='omg send it'.slice(0,i+1);send.classList.add('go')}));
  at(24200,()=>{cin.textContent='';send.classList.remove('go');bub('out','omg send it')});
  at(24700,()=>{window._d=dots()});
  at(25300,()=>{window._d&&window._d.remove();const p=document.createElement('div');p.className='pic2';msgs.appendChild(p)});
  night(20400,'Chat',tgt2,'23:00','23:10');
  // 4 · Clips (short videos)
  openApp(tgt3,'lclips','23:30',30600);
  at(31300,()=>{let n=482;clipTick=setInterval(()=>{n+=1+Math.random()*2|0;clk.textContent=n+'K'},420)});
  at(32100,()=>{pop(cldbl);clheart.classList.add('liked')});
  at(33400,()=>{clstack.classList.add('next');clwho.textContent='@tomas';clcap.textContent='the sea at 1am';clheart.classList.remove('liked')});
  at(34500,()=>pop(cldbl));
  night(30600,'Clips',tgt3,'23:30','23:40',()=>clearInterval(clipTick));
  if(tt){const cap=$('tcap'),end=$('tend');
   (ugc?[[0,'POV: \u201Cone more video\u201D<br>3 hours ago'],[2200,'so I built an app<br>that locks me out']]:[[0,'POV: it\u2019s 1am.<br>\u201COne more video.\u201D'],[2200,'Noffly warns you first'],[4300,'Then it\u2019s bedtime'],[5600,'Open a blocked app<br>and meet the shield'],[8000,'Swipe it away.<br>It stays locked.'],[10400,'Live streams too'],[15800,'Same shield'],[20400,'Chats too'],[26000,'Same shield'],[30600,'Short videos too'],[36200,'Same shield'],[38800,'Locked until morning.']]).forEach(c=>at(c[0],()=>{cap.innerHTML=c[1]}));
   at(ugc?6200:40700,()=>{cap.innerHTML='';if(ugc)end.querySelector('em').textContent='Check it on the App Store';end.classList.add('on')})}
  else at(41900,()=>{if(visible)play()})};
 if(calm){reset();home(true);locks.forEach(l=>l.classList.add('locked'));set('home','22:31',2)}else{
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)play();else{timers.forEach(clearTimeout);[ticker,tubeTick,clipTick].forEach(clearInterval)}},{threshold:.4}).observe(scene);
  document.getElementById('replay').addEventListener('click',play)}}
// phones: the recorded loop plays while it is on screen
const clip=document.getElementById('film');
if(clip){const phone=matchMedia('(max-width:720px),(pointer:coarse) and (max-height:540px)').matches;
 if(phone){
  // iOS blocks autoplay in Low Power Mode and with Reduce Motion: always give a play button
  const wrap=document.createElement('div');wrap.className='film-wrap';clip.parentNode.insertBefore(wrap,clip);wrap.appendChild(clip);
  const btn=document.createElement('button');btn.type='button';btn.className='film-play';btn.setAttribute('aria-label','Play the video');btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';wrap.appendChild(btn);
  let userPaused=false;
  const sync=()=>btn.classList.toggle('on',clip.paused);
  const go=()=>{userPaused=false;return clip.play().then(sync,sync)};
  btn.addEventListener('click',go);
  clip.addEventListener('click',()=>{if(clip.paused)go();else{userPaused=true;clip.pause()}});
  ['play','pause','ended'].forEach(ev=>clip.addEventListener(ev,sync));
  new IntersectionObserver(([e])=>{if(e.isIntersecting){if(!calm&&!userPaused)clip.play().then(sync,sync)}else clip.pause()},{threshold:.4}).observe(clip);
  sync()}}
