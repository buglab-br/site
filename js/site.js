/* BugLab · site institucional · menu, cabeçalho e animações (respeita prefers-reduced-motion) */
(function(){
  const b=document.querySelector('.menu-btn'),m=document.getElementById('menu');
  if(b&&m){
    b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Fechar':'Menu';});
    m.addEventListener('click',e=>{if(e.target.closest('a')&&m.classList.contains('open')){m.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='Menu';}});
  }
  // tema: sempre abre no claro; a escolha do visitante vale durante a visita (sessionStorage)
  const d=document.documentElement,tb=document.querySelector('.theme-btn');
    const apply=t=>{d.setAttribute('data-theme',t);if(tb)tb.setAttribute('aria-pressed',String(t==='dark'));};
  apply(d.getAttribute('data-theme')||'light');
  if(tb)tb.addEventListener('click',()=>{const t=d.getAttribute('data-theme')==='dark'?'light':'dark';apply(t);try{sessionStorage.setItem('buglab-tema',t)}catch(e){}});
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
  // o topo aparece sempre ao carregar, sem depender do observador
  setTimeout(()=>document.querySelectorAll('.hero .reveal').forEach(e=>{e.classList.add('in');io.unobserve(e);}),60);
  els.forEach(e=>io.observe(e));
})();

// vídeo de fundo do topo: só toca sem "reduzir movimento"; botão de pausa (WCAG 2.2.2)
(()=>{const v=document.querySelector('.hero-vid'),b=document.querySelector('.hero-vid-btn');if(!v)return;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const set=p=>{if(b){b.setAttribute('aria-pressed',String(p));b.setAttribute('aria-label',p?'Reproduzir vídeo de fundo':'Pausar vídeo de fundo');}};
if(calm){v.removeAttribute('autoplay');set(true);}else{v.preload='auto';const pr=v.play();if(pr)pr.catch(()=>set(true));}
if(b)b.addEventListener('click',()=>{if(v.paused){v.play();set(false);}else{v.pause();set(true);}});})();
