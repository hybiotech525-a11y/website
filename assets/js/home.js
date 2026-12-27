(()=> {
 'use strict';
 function init(){
  const root=document.documentElement;
  const splash=document.querySelector('.splash-screen');
  const carousel=document.querySelector('.home-carousel');
  const slides=[...document.querySelectorAll('.home-slide')];
  const dots=[...document.querySelectorAll('.home-dot')];
  const play=document.querySelector('.home-play');
  const prev=document.querySelector('.carousel-arrow.prev'),next=document.querySelector('.carousel-arrow.next');
  if(!splash||!carousel||slides.length!==5||!play||!prev||!next)return; // CSS fallback remains available.
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  root.classList.add('home-js');
  let current=0,timer=0,paused=false,splashDone=false,holdTimer=0,safetyTimer=0;
  function stop(){clearTimeout(timer);timer=0}
  function schedule(){stop();if(!paused&&splashDone)timer=setTimeout(()=>show(current+1),5000)}
  function show(i){
   current=(i+slides.length)%slides.length;
   slides.forEach((s,j)=>{const active=j===current;s.classList.toggle('is-active',active);s.setAttribute('aria-hidden',String(!active));const a=s.querySelector('a');if(a)a.tabIndex=active?0:-1});
   dots.forEach((b,j)=>b.setAttribute('aria-current',String(j===current)));
   schedule()
  }
  function syncPlay(){play.textContent=paused?'▶':'Ⅱ';play.setAttribute('aria-label',paused?'播放輪播':'暫停輪播');play.setAttribute('aria-pressed',String(paused));schedule()}
  function finishSplash(){
   if(splashDone)return;
   splashDone=true;clearTimeout(holdTimer);clearTimeout(safetyTimer);
   splash.classList.add('is-leaving');splash.setAttribute('aria-hidden','true');
   const skip=splash.querySelector('button');if(skip)skip.tabIndex=-1;
   setTimeout(()=>{splash.hidden=true},motion.matches?0:900);
   schedule()
  }
  function hold(){if(splashDone)return;clearTimeout(holdTimer);holdTimer=setTimeout(finishSplash,2700)}
  const image=splash.querySelector('img');
  splash.addEventListener('click',finishSplash);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!splashDone)finishSplash()});
  if(image.complete&&image.naturalWidth>0)hold();
  else{image.addEventListener('load',hold,{once:true});image.addEventListener('error',finishSplash,{once:true})}
  safetyTimer=setTimeout(finishSplash,6500);
  prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));
  dots.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
  play.addEventListener('click',()=>{paused=!paused;syncPlay()});
  carousel.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(current-1)}else if(e.key==='ArrowRight'){e.preventDefault();show(current+1)}});
  // Keep automatic rotation running even while the pointer is over the artwork.
  let startX=0,startY=0,touch=false,swiped=false;
  carousel.addEventListener('touchstart',e=>{startX=e.changedTouches[0].screenX;startY=e.changedTouches[0].screenY;touch=true;swiped=false},{passive:true});
  carousel.addEventListener('touchend',e=>{if(!touch)return;touch=false;let dx=e.changedTouches[0].screenX-startX,dy=e.changedTouches[0].screenY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){swiped=true;show(current+(dx<0?1:-1));setTimeout(()=>{swiped=false},300)}},{passive:true});
  carousel.addEventListener('touchcancel',()=>{touch=false},{passive:true});
  carousel.addEventListener('click',e=>{if(swiped&&e.target.closest('.home-slide')){e.preventDefault();e.stopPropagation();swiped=false}},true);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule()});
  syncPlay();show(0)
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init()
})();
