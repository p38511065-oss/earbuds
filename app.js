document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.querySelector('[data-mobile-toggle]');
  const nav=document.querySelector('[data-mobile-nav]');
  if(toggle&&nav){toggle.addEventListener('click',()=>nav.classList.toggle('open'));}
  document.querySelectorAll('[data-qty]').forEach(box=>{
    const span=box.querySelector('span');
    const minus=box.querySelector('[data-minus]');
    const plus=box.querySelector('[data-plus]');
    let value=parseInt(span.textContent||'1',10);
    minus?.addEventListener('click',()=>{value=Math.max(1,value-1);span.textContent=value});
    plus?.addEventListener('click',()=>{value+=1;span.textContent=value});
  });
  document.querySelectorAll('[data-gallery]').forEach(gallery=>{
    const main=gallery.querySelector('[data-main-image]');
    gallery.querySelectorAll('[data-thumb]').forEach(thumb=>{
      thumb.addEventListener('click',()=>{main.src=thumb.src;});
    });
  });
});
