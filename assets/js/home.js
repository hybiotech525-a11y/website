(()=> {
 'use strict';
 const root=document.documentElement;
 const splash=document.querySelector('.splash-screen');
 const carousel=document.querySelector('.home-carousel');
 const slides=[...document.querySelectorAll('.home-slide')];
 const dots=[...document.querySelectorAll('.home-dot')];
 const play=document.querySelector('.home-play');
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let current=0, timer=0,paused=motion.matches,hover=false,focused=false,splashDone=false;
 function stop(){clearTimeout(timer);timer=0}
 function schedule(){
  stop();
  if(!paused&&!hover&&!focused&&!document.hidden&&splashDone)timer=setTimeout(()=>show((current+1)%slides.length),6000)
 }
 function show(i){
  current=(i+slides.length)%slides.length;
  slides.forEach((s,j)=>{const active=j===current;s.classList.toggle('is-active',active);s.setAttribute('aria-hidden',String(!active));s.querySelector('a').tabIndex=active?0:-1});
  dots.forEach((b,j)=>b.setAttribute('aria-current',String(j===current)));
  schedule();
 }
 function setPlayback(){
  play.textContent=paused?'▶':'Ⅱ';
  play.setAttribute('aria-label',paused?'播放輪播':'暫停輪播');
  play.setAttribute('aria-pressed',String(paused));
  schedule();
 }
 function finishSplash(){
  if(splashDone)return;
  splashDone=true;
  splash.classList.add('is-leaving');
  splash.setAttribute('aria-hidden','true');
  splash.querySelector('button').tabIndex=-1;
  setTimeout(()=>{root.classList.remove('splash-on');splash.hidden=true},motion.matches?0:850);
  schedule();
 }
 if(splash&&root.classList.contains('splash-on')){
  splash.querySelector('button').addEventListener('click',finishSplash);
  splash.addEventListener('click',finishSplash);
  const image=splash.querySelector('img');
  const close=()=>setTimeout(finishSplash,1850);
  if(image.complete)close();else{image.addEventListener('load',close,{once:true});image.addEventListener('error',finishSplash,{once:true})}
  setTimeout(finishSplash,4200);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')finishSplash()});
 } else {splashDone=true;if(splash)splash.hidden=true}
 if(!carousel||slides.length===0)return;
 document.querySelector('.carousel-arrow.prev').addEventListener('click',()=>show(current-1));
 document.querySelector('.carousel-arrow.next').addEventListener('click',()=>show(current+1));
 dots.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
 play.addEventListener('click',()=>{paused=!paused;setPlayback()});
 carousel.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;stop()}});
 carousel.addEventListener('pointerleave',()=>{hover=false;schedule()});
 carousel.addEventListener('focusin',()=>{focused=true;stop()});
 carousel.addEventListener('focusout',e=>{if(!carousel.contains(e.relatedTarget)){focused=false;schedule()}});
 carousel.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(current-1)}else if(e.key==='ArrowRight'){e.preventDefault();show(current+1)}});
 document.addEventListener('visibilitychange',schedule);
 let startX=0,startY=0,touch=false,swiped=false;
 carousel.addEventListener('touchstart',e=>{startX=e.changedTouches[0].screenX;startY=e.changedTouches[0].screenY;touch=true;swiped=false;stop()},{passive:true});
 carousel.addEventListener('touchend',e=>{if(!touch)return;touch=false;let dx=e.changedTouches[0].screenX-startX,dy=e.changedTouches[0].screenY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){swiped=true;show(current+(dx<0?1:-1));setTimeout(()=>{swiped=false},300)}else schedule()},{passive:true});
 carousel.addEventListener('touchcancel',()=>{touch=false;schedule()},{passive:true});
 carousel.addEventListener('click',e=>{if(swiped&&e.target.closest('.home-slide')){e.preventDefault();e.stopPropagation();swiped=false}},true);
 if(motion.addEventListener)motion.addEventListener('change',e=>{paused=e.matches;setPlayback()});
 setPlayback();show(0);
})();
