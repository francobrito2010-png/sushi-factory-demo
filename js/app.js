(function(){
const D=window.DATA||{};
const PH=window.PHOTOS||{};
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const src=id=>PH[id]?'img/s/'+PH[id]:'';

// portada
const h=D.hero||{};
$('#hEye').textContent=h.eyebrow||'';
$('#hTitulo').innerHTML=esc(h.titulo).replace(/(\S+)$/,'<em>$1</em>');
$('#hSub').textContent=h.subtitulo||'';
$('#cta1').textContent=h.cta1||'Reservar mesa';
$('#navCta').textContent=h.cta1||'Reservar';

// menú lateral
const nav=[['inicio','Inicio','始'],['destacados','Lo más pedido','特'],['carta','La carta','品'],['sake','Sake','酒'],['chef','El chef','匠'],['opiniones','Opiniones','声'],['reservas','Reservas','席'],['contacto','Contacto','連']];
$('#menuNav').innerHTML=nav.map(n=>'<a href="#'+n[0]+'"><small>'+n[2]+'</small>'+n[1]+'</a>').join('');
const dr=$('#drawer'),sc=$('#scrim'),mb=$('#menuBtn');
const setMenu=o=>{dr.classList.toggle('open',o);sc.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);dr.setAttribute('aria-hidden',!o)};
mb.onclick=()=>setMenu(true);$('#menuX').onclick=()=>setMenu(false);sc.onclick=()=>setMenu(false);
dr.onclick=e=>{if(e.target.closest('#menuNav a'))setMenu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

// carrusel único de platos: estrellas + combos + lo mejor de la carta
const seen=new Set(),items=[];
const add=p=>{if(p&&p.foto&&PH[p.foto]&&!seen.has(p.foto)){seen.add(p.foto);items.push(p)}};
(D.destacados||[]).forEach(add);
(D.combos||[]).forEach(c=>add({nombre:c.nombre,jap:c.piezas+' · '+c.para,precio:c.precio,foto:c.foto}));
(D.menu||[]).forEach(c=>(c.platos||[]).slice(0,2).forEach(add));
const card=p=>'<li class="dish-card" data-zoom="'+src(p.foto)+'"><div class="ph"><img alt="'+esc(p.nombre)+'" draggable="false" decoding="async" src="'+src(p.foto)+'"></div><h3>'+esc(p.nombre)+'</h3></li>';
const list=items.slice(0,14);
$('#trackDish').innerHTML=list.map(card).join('')+list.map(card).join('');

// carta con foto, descripción y precio
const menu=D.menu||[];
const mcard=p=>'<article class="mcard"><div class="ph" data-zoom="'+src(p.foto)+'"><img loading="lazy" decoding="async" alt="'+esc(p.nombre)+'" src="'+src(p.foto)+'"></div><div class="mb"><div class="mh"><h3>'+esc(p.nombre)+'</h3><span class="pr">'+esc(p.precio)+' €</span></div><small>'+esc(p.jap)+'</small><p>'+esc(p.desc)+'</p>'+(p.etiquetas||[]).map(t=>'<span class="tag">'+esc(t)+'</span>').join('')+'</div></article>';
$('#carta').innerHTML='<div class="kick"><b>品</b>La carta</div><h2>Elige tu pieza</h2><div class="tabs" role="tablist">'+menu.map((c,i)=>'<button class="tab" role="tab" aria-selected="'+(i==0)+'" data-i="'+i+'"><small>'+esc(c.kanji)+'</small>'+esc(c.categoria)+'</button>').join('')+'</div>'
+menu.map((c,i)=>'<div class="cat'+(i==0?' on':'')+'" data-i="'+i+'"><p class="t">'+esc(c.descripcion)+'</p><div class="menu-grid">'+(c.platos||[]).map(mcard).join('')+'</div><a class="btn btn-big" href="carta.html">Ver carta completa</a></div>').join('');
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.setAttribute('aria-selected',x===b));document.querySelectorAll('.cat').forEach(c=>c.classList.toggle('on',c.dataset.i===b.dataset.i))});

// bodega de sake
const sk=D.sake||{};
$('#sake').innerHTML='<div class="kick"><b>'+esc(sk.kanji)+'</b>'+esc(sk.kicker)+'</div><h2>'+esc(sk.titulo)+'</h2><p class="t">'+esc(sk.texto)+'</p><div class="sake-grid">'+(sk.fotos||[]).map((f,i)=>'<figure class="sk sk'+(i+1)+'"><div class="ph" data-zoom="'+src(f.foto)+'"><img loading="lazy" decoding="async" alt="'+esc(f.pie)+'" src="'+src(f.foto)+'"></div><figcaption>'+esc(f.pie)+'</figcaption></figure>').join('')+'</div>';

// el chef: foto y reseña sobre el fondo, en el hueco junto al pino
const ch=D.chef||{};
$('#chef').insertAdjacentHTML('beforeend','<figure class="chef-card"><div class="ph chef-ph" data-zoom="'+src('chef')+'"><img loading="lazy" decoding="async" alt="'+esc(ch.firma)+'" src="'+src('chef')+'"></div><figcaption><span class="ck">'+esc(ch.kicker)+'</span><b>'+esc(ch.titulo)+'</b><em>'+esc(ch.resena)+'</em></figcaption></figure>');

// contacto: mapa, WhatsApp y datos de la demo
$('#contacto').innerHTML='<div class="kick"><b>連</b>Dónde estamos</div><h2>Ven a vernos</h2><div class="map"><iframe title="Mapa de Lisboa" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Lisboa,+Portugal&output=embed"></iframe></div><p class="t">Dirección exacta por confirmar · Lisboa</p><div class="ct-btns"><a class="btn btn-big wa" href="https://wa.me/351911185716?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20Sushi%20Factory" target="_blank" rel="noopener">Escribir por WhatsApp</a><a class="btn btn-big ghost" href="tel:+351911185716">Llamar · 911 185 716</a><a class="btn btn-big ghost" href="https://www.instagram.com/franco_abp/" target="_blank" rel="noopener">Instagram · @franco_abp</a></div><p class="demo-by">Demo creada por <b>Franco Brito</b> · 911 185 716 · @franco_abp</p>';

// carrusel de opiniones (corre hacia la derecha)
const rv=D.opiniones||[];
const rcard=r=>'<li class="rev-card"><div class="stars">'+'★'.repeat(r.estrellas||5)+'</div><p>“'+esc(r.texto)+'”</p><cite>'+esc(r.nombre)+'</cite></li>';
$('#trackRev').innerHTML=rv.map(rcard).join('')+rv.map(rcard).join('');

// reservas
const r=D.pedidos||{};
$('#reservas').innerHTML='<div class="kick"><b>席</b>Reservas y pedidos</div><div class="res"><div><h2>'+esc(r.titulo)+'</h2><p class="t">'+esc(r.texto)+'</p></div>'
+'<form id="rf"><label>Nombre<input name="n" required autocomplete="name"></label><label>Fecha<input name="d" type="date" required></label><label>Hora<select name="h"><option>13:00</option><option>13:30</option><option>14:00</option><option>20:00</option><option selected>20:30</option><option>21:00</option><option>21:30</option></select></label><label>Personas<select name="p">'+[1,2,3,4,5,6,7,8].map(n=>'<option'+(n==2?' selected':'')+'>'+n+'</option>').join('')+'</select></label><button class="btn" type="submit">Enviar por WhatsApp</button></form>'
+'<div class="info"><span>🕑 '+esc(r.horario)+'</span><span>📍 '+esc(r.direccion)+'</span></div></div>';
$('#rf').onsubmit=e=>{e.preventDefault();const v=new FormData(e.target);
  const t='Hola, quiero reservar en Sushi Factory: '+v.get('p')+' personas el '+v.get('d')+' a las '+v.get('h')+'. A nombre de '+v.get('n')+'.';
  window.open('https://wa.me/351911185716?text='+encodeURIComponent(t),'_blank','noopener')};
$('#fDir').textContent=r.direccion||'';

// color azul / rojo
const root=document.documentElement,tb=document.querySelectorAll('.theme button'),meta=document.querySelector('meta[name=theme-color]');
const applyTheme=t=>{if(t==='red')root.setAttribute('data-theme','red');else root.removeAttribute('data-theme');tb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));if(meta)meta.content=t==='red'?'#16060a':'#0a1226';try{localStorage.setItem('sf-theme',t)}catch(e){}};
tb.forEach(b=>b.onclick=()=>applyTheme(b.dataset.t));
try{applyTheme(localStorage.getItem('sf-theme')==='red'?'red':'blue')}catch(e){}

// arte lateral: se desplaza con la página y no queda tapado
const art=$('#art'),top=$('#top');
const move=()=>{const m=document.documentElement.scrollHeight-innerHeight;const p=m>0?Math.min(1,Math.max(0,scrollY/m)):0;art.style.backgroundPositionY=(p*100)+'%';top.classList.toggle('solid',scrollY>innerHeight*.6)};
addEventListener('scroll',move,{passive:true});addEventListener('resize',move);move();

// vídeo: si el navegador bloquea el autoplay, se queda el póster
const v=$('#heroVid');if(v){const p=v.play&&v.play();if(p&&p.catch)p.catch(()=>{})}

const lb=$('#lb');
document.addEventListener('click',e=>{const z=e.target.closest('[data-zoom]');if(z){lb.querySelector('img').src=z.dataset.zoom;lb.hidden=false}else if(e.target.closest('#lb')){lb.hidden=true}});
addEventListener('keydown',e=>{if(e.key==='Escape')lb.hidden=true});
})();
