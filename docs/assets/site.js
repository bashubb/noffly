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

// a night with Noffly: the feed stops (a like, a comment), a heads-up, the lock, the shield, the greyed icon.
const scene=document.getElementById('scene');
if(scene){const $=id=>document.getElementById(id),clock=$('clock'),btext=$('btext'),track=$('track'),sheet=$('sheet'),typed=$('typed'),mine=$('mine'),post=scene.querySelector('.inp u'),
  beats=[...document.querySelectorAll('.beats li')],target=$('tgt'),btn=scene.querySelector('.btn1'),op=scene.querySelector('.l-open'),like=scene.querySelector('.like'),heart=scene.querySelector('.bigheart'),likes=scene.querySelector('.likes');
 let timers=[],visible=false;
 const at=(ms,fn)=>timers.push(setTimeout(fn,ms));
 const set=(s,t,b)=>{scene.dataset.s=s;if(t)clock.textContent=t;if(b!=null)beats.forEach((e,i)=>e.classList.toggle('on',i===b))};
 const home=on=>scene.classList.toggle('home',on);
 const reset=()=>{timers.forEach(clearTimeout);timers=[];home(false);target.classList.remove('tap','locked');btn.classList.remove('press');sheet.classList.remove('up');mine.classList.remove('on');post.classList.remove('go');typed.textContent='';like.classList.remove('on');heart.classList.remove('pop');likes.textContent='1,204 likes';track.style.transition='none';track.style.setProperty('--y','0px');void track.offsetWidth;track.style.transition='';set('feed','22:18',-1)};
 const type=(txt,from)=>{[...txt].forEach((c,i)=>at(from+i*140,()=>{typed.textContent=txt.slice(0,i+1);post.classList.add('go')}))};
 const play=()=>{reset();
  at(900,()=>{like.classList.add('on');heart.classList.remove('pop');void heart.getBoundingClientRect();heart.classList.add('pop');likes.textContent='1,205 likes'});
  at(2300,()=>track.style.setProperty('--y','-452px'));
  at(3800,()=>sheet.classList.add('up'));
  at(4300,()=>{btext.textContent='10 minutes. Finish the thing, not the feed.';set('n1','22:20',0)});
  type('same lol',4700);
  at(6200,()=>{mine.classList.add('on');typed.textContent='';post.classList.remove('go')});
  at(7000,()=>{sheet.classList.remove('up');set('feed')});
  at(7800,()=>track.style.setProperty('--y','-904px'));
  at(9000,()=>{btext.textContent='Time’s up.';set('n2','22:30',1)});
  at(11400,()=>{home(true);set('home')});
  at(12200,()=>target.classList.add('locked'));
  at(13800,()=>{const a=target.getBoundingClientRect(),s=scene.getBoundingClientRect();op.style.setProperty('--ox',((a.left+a.width/2-s.left)/s.width*100)+'%');op.style.setProperty('--oy',((a.top+a.height/2-s.top)/s.height*100)+'%');target.classList.add('tap')});
  at(14200,()=>{target.classList.remove('tap');set('open')});
  at(14700,()=>set('shield',null,2));
  at(18400,()=>btn.classList.add('press'));
  at(18800,()=>{btn.classList.remove('press');set('back')});
  at(23000,()=>{if(visible)play()})};
 if(calm){reset();home(true);target.classList.add('locked');set('home','22:31',2)}else{
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)play();else timers.forEach(clearTimeout)},{threshold:.4}).observe(scene);
  document.getElementById('replay').addEventListener('click',play)}}
