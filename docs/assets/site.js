document.documentElement.classList.add('js');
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

// a night with Noffly: a feed that never stops (hearts fly, videos play, comments type), a heads-up, the lock, the shield, the greyed icon.
const scene=document.getElementById('scene');
if(scene){const $=id=>document.getElementById(id),clock=$('clock'),btext=$('btext'),track=$('track'),floaties=$('floaties'),chat=$('chat'),dbl=$('dbl'),
  beats=[...document.querySelectorAll('.beats li')],target=$('tgt'),btn=scene.querySelector('.btn1'),op=scene.querySelector('.l-open'),likes=[...scene.querySelectorAll('.likes')],base=likes.map(l=>parseInt(l.textContent.replace(',',''),10));
 const HEART='<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.6-8 11-8 11Z"/></svg>';
 const COMMENTS=[['mia.walks','so good'],['oli_k','where is this??'],['tomas','need to go back'],['nina','lol same'],['jo','saving this']];
 let timers=[],ticker,visible=false,tick=0;
 const at=(ms,fn)=>timers.push(setTimeout(fn,ms));
 const set=(s,t,b)=>{scene.dataset.s=s;if(t)clock.textContent=t;if(b!=null)beats.forEach((e,i)=>e.classList.toggle('on',i===b))};
 const home=on=>scene.classList.toggle('home',on);
 const fly=()=>{const f=document.createElement('i');f.className='fl';f.innerHTML=HEART;f.style.right=(10+Math.random()*34)+'px';f.style.setProperty('--dx',(Math.random()*60-30)+'px');f.style.setProperty('--c',['#FF3B5C','#FF6B8B','#fff','#F2A38A'][Math.random()*4|0]);f.style.width=f.style.height=(18+Math.random()*14)+'px';floaties.appendChild(f);setTimeout(()=>f.remove(),2700)};
 const say=(who,text)=>{const p=document.createElement('p');p.className='typing';p.innerHTML='<b>'+who+'</b><span></span>';[...chat.children].forEach((c,i,a)=>{if(i<a.length-1)c.classList.add('old')});while(chat.children.length>3)chat.firstChild.remove();chat.appendChild(p);const s=p.querySelector('span');[...text].forEach((c,i)=>setTimeout(()=>{if(p.isConnected)s.textContent=text.slice(0,i+1)},i*85));setTimeout(()=>p.classList.remove('typing'),text.length*85+200)};
 const reset=()=>{timers.forEach(clearTimeout);timers=[];clearInterval(ticker);home(false);target.classList.remove('tap','locked');btn.classList.remove('press');floaties.textContent='';chat.textContent='';dbl.classList.remove('pop');likes.forEach((l,i)=>l.textContent=base[i].toLocaleString('en-US')+' likes');tick=0;track.classList.remove('rolling');track.style.transition='none';void track.offsetWidth;track.style.transition='';set('feed','22:18',-1)};
 const play=()=>{reset();
  track.classList.add('rolling');
  ticker=setInterval(()=>{tick++;if(tick%3===0||Math.random()<.5)fly();if(tick%2===0)likes.forEach((l,i)=>{l.textContent=(base[i]+tick*(i+2)).toLocaleString('en-US')+' likes'})},330);
  [900,3900,7000].forEach(ms=>at(ms,()=>{dbl.classList.remove('pop');void dbl.getBoundingClientRect();dbl.classList.add('pop')}));
  COMMENTS.forEach((c,i)=>at(700+i*2100,()=>say(c[0],c[1])));
  at(4800,()=>{btext.textContent='10 minutes. Finish the thing, not the feed.';set('n1','22:20',0)});
  at(7800,()=>set('feed'));
  at(9400,()=>{btext.textContent='Time\u2019s up.';set('n2','22:30',1)});
  at(11800,()=>{clearInterval(ticker);home(true);set('home')});
  at(12600,()=>target.classList.add('locked'));
  at(14200,()=>{const a=target.getBoundingClientRect(),s=scene.getBoundingClientRect();op.style.setProperty('--ox',((a.left+a.width/2-s.left)/s.width*100)+'%');op.style.setProperty('--oy',((a.top+a.height/2-s.top)/s.height*100)+'%');target.classList.add('tap')});
  at(14600,()=>{target.classList.remove('tap');set('open')});
  at(15100,()=>set('shield',null,2));
  at(18800,()=>btn.classList.add('press'));
  at(19200,()=>{btn.classList.remove('press');set('back')});
  at(23400,()=>{if(visible)play()})};
 if(calm){reset();home(true);target.classList.add('locked');set('home','22:31',2)}else{
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)play();else{timers.forEach(clearTimeout);clearInterval(ticker)}},{threshold:.4}).observe(scene);
  document.getElementById('replay').addEventListener('click',play)}}
