document.addEventListener('DOMContentLoaded',()=>{
 const nav=document.querySelector('#main-nav'), drawer=document.querySelector('#site-menu'), summary=drawer?.querySelector('summary');
 function closeDrawer(){if(drawer)drawer.open=false}
 function closeGroups(except){document.querySelectorAll('#main-nav .nav-group.open').forEach(g=>{if(g!==except){g.classList.remove('open');g.querySelector('button')?.setAttribute('aria-expanded','false')}})}
 document.querySelectorAll('#main-nav .nav-group>button').forEach(b=>b.addEventListener('click',()=>{const g=b.parentElement;const open=!g.classList.contains('open');closeGroups(g);g.classList.toggle('open',open);b.setAttribute('aria-expanded',String(open));}));
 drawer?.querySelector('.drawer-backdrop')?.addEventListener('click',closeDrawer);
 document.querySelectorAll('#drawer-nav a,#main-nav a').forEach(a=>a.addEventListener('click',()=>{closeDrawer();closeGroups();}));
 document.addEventListener('click',e=>{if(!e.target.closest('#main-nav'))closeGroups();if(drawer?.open&&!e.target.closest('#site-menu'))closeDrawer()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const was=drawer?.open;closeDrawer();closeGroups();if(was)summary?.focus()}});
 const input=document.querySelector('#faq-search'), result=document.querySelector('#faq-result'), items=[...document.querySelectorAll('.faq-item')], filters=[...document.querySelectorAll('.filter-btn[data-filter]')];let cat='all';
 function filterFaq(){if(!input)return;const q=input.value.trim().toLowerCase();let n=0;items.forEach(x=>{const show=(cat==='all'||x.dataset.category===cat)&&x.textContent.toLowerCase().includes(q);x.hidden=!show;if(show)n++});result.textContent=n?'共 '+n+' 筆相關問題':'找不到相關問題，請改用其他關鍵字，或聯絡客服。';}
 if(input){input.addEventListener('input',filterFaq);filters.forEach(b=>b.addEventListener('click',()=>{cat=b.dataset.filter;filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filterFaq()}));document.querySelector('#faq-clear')?.addEventListener('click',()=>{input.value='';cat='all';filters.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filter==='all')));filterFaq();input.focus()});filterFaq()}
 document.querySelectorAll('[data-gallery]').forEach(g=>{const main=g.querySelector('.detail-media>img');const buttons=[...g.querySelectorAll('[data-src]')];buttons.forEach(b=>b.addEventListener('click',()=>{main.src=b.dataset.src;main.alt=b.dataset.alt;g.querySelector('.detail-media').classList.toggle('dark',b.dataset.dark==='true');buttons.forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))})}))});
});
