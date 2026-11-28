/* BugLab · site institucional · menu, cabeçalho e animações (respeita prefers-reduced-motion) */
(function(){
  const b=document.querySelector('.menu-btn'),m=document.getElementById('menu');
  if(b&&m){
    b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Fechar':'Menu';});
    m.addEventListener('click',e=>{if(e.target.closest('a')&&m.classList.contains('open')){m.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='Menu';}});
  }
  // tema claro/escuro: escolha salva no navegador; sem escolha, segue o sistema
  const d=document.documentElement,tb=document.querySelector('.theme-btn');
  const saved=()=>{try{return localStorage.getItem('buglab-tema')}catch(e){return null}};
  const apply=t=>{d.setAttribute('data-theme',t);if(tb)tb.setAttribute('aria-pressed',String(t==='dark'));};
  apply(d.getAttribute('data-theme')||'light');
  if(tb)tb.addEventListener('click',()=>{const t=d.getAttribute('data-theme')==='dark'?'light':'dark';apply(t);try{localStorage.setItem('buglab-tema',t)}catch(e){}});
  const mq=matchMedia('(prefers-color-scheme: dark)');
  if(mq.addEventListener)mq.addEventListener('change',e=>{if(!saved())apply(e.matches?'dark':'light');});
  const top=document.querySelector('.top');
  if(top){const f=()=>top.classList.toggle('scrolled',scrollY>8);f();addEventListener('scroll',f,{passive:true});}

  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els=document.querySelectorAll('.reveal');
  const count=root=>root.querySelectorAll('[data-count]').forEach(c=>{
    const t=+c.dataset.count;if(calm){c.textContent=t;return;}
    const t0=performance.now();const step=n=>{const p=Math.min(1,(n-t0)/1400);c.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step);};requestAnimationFrame(step);
  });
  if(calm||!('IntersectionObserver' in window)){els.forEach(e=>{e.classList.add('in');count(e);});return;}
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;en.target.classList.add('in');count(en.target);io.unobserve(en.target);}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  els.forEach(e=>io.observe(e));
})();
