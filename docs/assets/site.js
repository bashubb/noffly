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

// a night with Noffly: feed, heads-up, the lock, the shield. Plays while on screen; reduced motion shows the shield.
const scene=document.getElementById('scene');
if(scene){const clock=document.getElementById('clock'),btext=document.getElementById('btext'),beats=[...document.querySelectorAll('.beats li')],target=scene.querySelector('.target'),btn=scene.querySelector('.btn1');
 let timers=[],visible=false;
 const set=(s,t,b)=>{scene.dataset.s=s;if(t)clock.textContent=t;if(b!=null)beats.forEach((e,i)=>e.classList.toggle('on',i===b))};
 const at=(ms,fn)=>timers.push(setTimeout(fn,ms));
 const play=()=>{timers.forEach(clearTimeout);timers=[];btn.classList.remove('press');target.classList.remove('tap');
  set('feed','22:18',-1);
  at(1800,()=>{btext.textContent='10 minutes. Finish the thing, not the feed.';set('n1','22:20',0)});
  at(5600,()=>set('feed'));
  at(6600,()=>{btext.textContent="Time\u2019s up.";set('n2','22:30',1)});
  at(9600,()=>set('home'));
  at(10800,()=>{const a=target.getBoundingClientRect(),s=scene.getBoundingClientRect();scene.querySelector('.l-open').style.setProperty('--ox',((a.left+a.width/2-s.left)/s.width*100)+'%');scene.querySelector('.l-open').style.setProperty('--oy',((a.top+a.height/2-s.top)/s.height*100)+'%');target.classList.add('tap');set('tap')});
  at(11200,()=>set('open'));
  at(11700,()=>set('shield',null,2));
  at(15200,()=>btn.classList.add('press'));
  at(15600,()=>{btn.classList.remove('press');target.classList.remove('tap');set('home')});
  at(18000,()=>{if(visible)play()})};
 if(calm){set('shield','22:31',2)}else{
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)play();else{timers.forEach(clearTimeout)}},{threshold:.4}).observe(scene);
  document.getElementById('replay').addEventListener('click',play)}}
