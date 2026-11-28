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

// menus suspensos: abre ao passar o mouse (CSS) ou ao clicar/teclar; Esc fecha (WCAG 1.4.13)
(()=>{const gs=[...document.querySelectorAll('.nav-group')];if(!gs.length)return;
const mob=matchMedia('(max-width:1100px)');
const sync=()=>gs.forEach(g=>g.querySelector('.nav-trigger').setAttribute('aria-expanded',String(mob.matches)));
const close=(g,focus)=>{const t=g.querySelector('.nav-trigger');t.setAttribute('aria-expanded','false');g.classList.add('is-closed');if(focus)t.focus();};
gs.forEach(g=>{const t=g.querySelector('.nav-trigger');
  t.addEventListener('click',()=>{if(mob.matches)return;const o=t.getAttribute('aria-expanded')==='true';gs.forEach(x=>x!==g&&close(x));g.classList.toggle('is-closed',o);t.setAttribute('aria-expanded',String(!o));});
  g.addEventListener('mouseleave',()=>{if(!mob.matches&&!g.contains(document.activeElement))g.classList.remove('is-closed');});
  g.addEventListener('mouseenter',()=>{if(!mob.matches&&t.getAttribute('aria-expanded')!=='true')g.classList.remove('is-closed');});
  g.addEventListener('focusout',e=>{if(!mob.matches&&!g.contains(e.relatedTarget)){t.setAttribute('aria-expanded','false');g.classList.remove('is-closed');}});
  g.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mob.matches){close(g,true);}});
});
document.addEventListener('click',e=>{if(mob.matches)return;gs.forEach(g=>{if(!g.contains(e.target))g.querySelector('.nav-trigger').setAttribute('aria-expanded','false');});});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mob.matches)gs.forEach(g=>{if(g.matches(':hover'))g.classList.add('is-closed');});});
sync();mob.addEventListener('change',sync);})();

// Trabalhe conosco: valida e monta o e-mail da candidatura (site estático, sem servidor)
(()=>{const f=document.getElementById('form-candidatura');if(!f)return;
const TO='contato@buglab.com.br',box=f.querySelector('.f-errors'),done=f.querySelector('.f-done');
const carta=f.querySelector('#f-carta'),cnt=f.querySelector('.count');
const fmt=n=>n.toLocaleString('pt-BR');
if(carta&&cnt)carta.addEventListener('input',()=>{cnt.textContent=fmt(carta.value.length)+'/1.200';});
const nameOf=el=>{const l=f.querySelector(`label[for="${el.id}"]`);return (l?l.childNodes[0].textContent:el.name).trim();};
const msg=el=>{const v=el.validity;if(v.valueMissing)return el.type==='checkbox'?'Marque para continuar.':'Preencha este campo.';
  if(v.typeMismatch)return el.type==='email'?'Informe um e-mail válido.':'Informe um endereço completo, começando com https://.';
  if(v.patternMismatch)return 'Use o endereço do seu currículo na Plataforma Lattes (lattes.cnpq.br).';
  if(v.tooShort)return `Escreva pelo menos ${el.minLength} caracteres (agora: ${el.value.length}).`;return 'Confira este campo.';};
const setErr=(el,t)=>{let e=document.getElementById(el.id+'-err');
  if(!t){el.removeAttribute('aria-invalid');if(e)e.remove();el.setAttribute('aria-describedby',(el.getAttribute('aria-describedby')||'').replace(el.id+'-err','').trim());return;}
  el.setAttribute('aria-invalid','true');if(!e){e=document.createElement('small');e.className='err';e.id=el.id+'-err';(el.closest('.f')||el.parentNode).appendChild(e);
  el.setAttribute('aria-describedby',((el.getAttribute('aria-describedby')||'')+' '+e.id).trim());}e.textContent=t;};
const fields=[...f.querySelectorAll('input:not([type=checkbox]),select,textarea')];
fields.forEach(el=>el.addEventListener('blur',()=>{if(el.value)setErr(el,el.checkValidity()?'':msg(el));}));
const body=()=>{const L=[];fields.forEach(el=>{if(el.value.trim())L.push(`${el.name}: ${el.value.trim()}`);});
  const areas=[...f.querySelectorAll('input[name="Áreas"]:checked')].map(c=>c.value);
  const i=L.findIndex(x=>x.startsWith('Disponibilidade'));L.splice(i<0?L.length:i,0,'Áreas de interesse: '+areas.join('; '));
  const c=L.findIndex(x=>x.startsWith('Carta de motivação'));if(c>=0){const t=L.splice(c,1)[0].replace('Carta de motivação: ','');L.push('','Carta de motivação:',t);}
  L.push('','Consentimento LGPD: autorizado pelo candidato.','Enviado pelo formulário Trabalhe conosco de www.buglab.com.br.');return L.join('\n');};
const mailto=()=>{const n=f.querySelector('#f-nome').value.trim(),v=f.querySelector('#f-vinculo').value;
  return `mailto:${TO}?subject=${encodeURIComponent(`Candidatura · ${v} · ${n}`)}&body=${encodeURIComponent(body())}`;};
f.addEventListener('submit',e=>{e.preventDefault();const bad=[];
  fields.forEach(el=>{const ok=el.checkValidity();setErr(el,ok?'':msg(el));if(!ok)bad.push([el.id,nameOf(el)]);});
  const g=f.querySelector('.f-checks'),any=f.querySelector('input[name="Áreas"]:checked');g.toggleAttribute('data-invalid',!any);
  if(!any)bad.push([g.querySelector('input').id||'',(g.querySelector('.label').childNodes[0].textContent).trim()]);
  const lg=f.querySelector('#f-lgpd'),cons=f.querySelector('.f-consent');cons.toggleAttribute('data-invalid',!lg.checked);if(!lg.checked)bad.push(['f-lgpd','Autorização de uso dos dados']);
  if(bad.length){box.hidden=false;box.innerHTML='<p>Revise '+(bad.length>1?`${bad.length} campos`:'1 campo')+' antes de enviar:</p><ul>'+bad.map(([id,t])=>`<li>${id?`<a href="#${id}">${t}</a>`:t}</li>`).join('')+'</ul>';
    box.querySelectorAll('a').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();const t=document.getElementById(a.hash.slice(1));t.focus();t.scrollIntoView({block:'center'});}));
    box.focus?.();box.scrollIntoView({block:'center'});return;}
  box.hidden=true;const href=mailto();done.querySelector('[data-mailto]').href=href;done.hidden=false;window.location.href=href;done.focus();});
done.querySelector('[data-copy]').addEventListener('click',async()=>{const st=done.querySelector('.copied'),t=`Para: ${TO}\n\n`+body();
  try{await navigator.clipboard.writeText(t);st.textContent='Candidatura copiada. Cole no seu e-mail e envie para '+TO+'.';}catch(_){st.textContent='Não foi possível copiar automaticamente. Selecione o texto do formulário e envie para '+TO+'.';}});
})();

// Contato (Início): formulário simples que monta o e-mail para contato@buglab.com.br
(()=>{const f=document.getElementById('form-contato');if(!f)return;
const TO='contato@buglab.com.br',box=f.querySelector('.f-errors'),done=f.querySelector('.f-done');
const fields=[...f.querySelectorAll('input,select,textarea')];
const nameOf=el=>{const l=f.querySelector(`label[for="${el.id}"]`);return (l?l.childNodes[0].textContent:el.name).trim();};
const msg=el=>{const v=el.validity;if(v.valueMissing)return 'Preencha este campo.';if(v.typeMismatch)return 'Informe um e-mail válido.';
  if(v.tooShort)return `Escreva pelo menos ${el.minLength} caracteres.`;return 'Confira este campo.';};
const setErr=(el,t)=>{let e=document.getElementById(el.id+'-err');
  if(!t){el.removeAttribute('aria-invalid');if(e){e.remove();el.removeAttribute('aria-describedby');}return;}
  el.setAttribute('aria-invalid','true');if(!e){e=document.createElement('small');e.className='err';e.id=el.id+'-err';el.closest('.f').appendChild(e);el.setAttribute('aria-describedby',e.id);}e.textContent=t;};
fields.forEach(el=>el.addEventListener('blur',()=>{if(el.value)setErr(el,el.checkValidity()?'':msg(el));}));
f.addEventListener('submit',e=>{e.preventDefault();const bad=[];
  fields.forEach(el=>{const ok=el.checkValidity();setErr(el,ok?'':msg(el));if(!ok)bad.push([el.id,nameOf(el)]);});
  if(bad.length){box.hidden=false;box.innerHTML='<p>Revise antes de enviar:</p><ul>'+bad.map(([id,t])=>`<li><a href="#${id}">${t}</a></li>`).join('')+'</ul>';
    box.querySelectorAll('a').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();document.getElementById(a.hash.slice(1)).focus();}));box.focus();return;}
  box.hidden=true;const g=id=>f.querySelector(id).value.trim();
  const body=fields.filter(el=>el.value.trim()&&el.id!=='c-msg').map(el=>`${el.name}: ${el.value.trim()}`).concat(['','Mensagem:',g('#c-msg'),'','Enviado pelo formulário de contato de www.buglab.com.br.']).join('\n');
  const href=`mailto:${TO}?subject=${encodeURIComponent(`${g('#c-assunto')} · ${g('#c-nome')}`)}&body=${encodeURIComponent(body)}`;
  done.querySelector('[data-mailto]').href=href;done.hidden=false;window.location.href=href;done.focus();});
})();
