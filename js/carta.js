(()=>{
const D=window.DATA,PH=window.PHOTOS,$=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const src=id=>PH[id]?'img/s/'+PH[id]:'';
const menu=D.menu||[];
const card=p=>'<article class="mcard"><div class="ph" data-zoom="'+src(p.foto)+'"><img loading="lazy" decoding="async" alt="'+esc(p.nombre)+'" src="'+src(p.foto)+'"></div><div class="mb"><div class="mh"><h3>'+esc(p.nombre)+'</h3><span class="pr">'+esc(p.precio)+' €</span></div><small>'+esc(p.jap)+'</small><p>'+esc(p.desc)+'</p></div></article>';
$('#cpNav').innerHTML=menu.map((c,i)=>'<a href="#c'+i+'"><small>'+esc(c.kanji)+'</small>'+esc(c.categoria)+'</a>').join('');
$('#cpBody').innerHTML=menu.map((c,i)=>'<section class="sec cp-cat" id="c'+i+'"><div class="kick"><b>'+esc(c.kanji)+'</b>'+esc(c.categoria)+'</div><p class="t">'+esc(c.descripcion)+'</p><div class="menu-grid">'+(c.platos||[]).map(card).join('')+'</div></section>').join('');
const root=document.documentElement;
const tb=document.querySelectorAll('.theme button');
const applyTheme=t=>{if(t==='red')root.setAttribute('data-theme','red');else root.removeAttribute('data-theme');tb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));try{localStorage.setItem('sf-theme',t)}catch(e){}};
tb.forEach(b=>b.onclick=()=>applyTheme(b.dataset.t));
try{applyTheme(localStorage.getItem('sf-theme')==='red'?'red':'blue')}catch(e){}
const art=$('#art');
const move=()=>{const m=root.scrollHeight-innerHeight;const p=m>0?Math.min(1,Math.max(0,scrollY/m)):0;art.style.backgroundPositionY=(p*100)+'%'};
addEventListener('scroll',move,{passive:true});addEventListener('resize',move);move();
const lb=$('#lb');
document.addEventListener('click',e=>{const z=e.target.closest('[data-zoom]');if(z){lb.querySelector('img').src=z.dataset.zoom;lb.hidden=false}else if(e.target.closest('#lb')){lb.hidden=true}});
addEventListener('keydown',e=>{if(e.key==='Escape')lb.hidden=true});
})();
