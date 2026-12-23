const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('nav');if(toggle&&nav){toggle.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}const box=document.querySelector('#lightbox');if(box){const img=box.querySelector('img'),close=()=>{box.classList.remove('open');img.src='';document.body.style.overflow=''};document.querySelectorAll('[data-image]').forEach(b=>b.addEventListener('click',()=>{const im=b.querySelector('img');if(!im||!im.complete||im.naturalWidth===0)return;img.src=b.dataset.image;box.classList.add('open');document.body.style.overflow='hidden'}));box.addEventListener('click',e=>{if(e.target===box||e.target===img||e.target.tagName==='BUTTON')close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})}

/* Los espacios extra de galería solo aparecen cuando el archivo correspondiente existe. */
document.querySelectorAll('.gallery-extra').forEach(slot=>{
  const source=slot.querySelector('img');
  if(!source)return;
  const probe=new Image();
  probe.onload=()=>{slot.hidden=false;};
  probe.onerror=()=>{slot.hidden=true;};
  probe.src=source.src;
});
/* Evita dejar botones visibles si una imagen fue retirada o su ruta no existe. */
document.querySelectorAll('.gallery-grid img,.prototype-gallery img,.floorplan img').forEach(image=>{
  image.addEventListener('error',()=>{const holder=image.closest('button');if(holder)holder.hidden=true;});
});
