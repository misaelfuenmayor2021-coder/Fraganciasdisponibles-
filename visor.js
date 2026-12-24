/* Visor compartido por catálogo y calculadora. Carga la foto grande solo al abrir. */
(() => {
  'use strict';
  let activeTrigger=null, scale=1;
  function safe(url) {
    try{const u=new URL(url,location.href);
      return u.protocol==='https:'||((u.protocol==='http:'||u.protocol==='blob:')&&u.origin===location.origin)?u.href:null;
    }catch{return null}
  }
  const dialog=document.createElement('dialog');
  dialog.className='fito-photo-viewer';
  dialog.setAttribute('aria-label','Fotografía ampliada');
  dialog.innerHTML='<div class="fito-viewer-header"><h2 id="fitoPhotoName"></h2><button type="button" data-close aria-label="Cerrar imagen">✕</button></div><div class="fito-viewer-stage"><img alt="" id="fitoPhotoImage"></div><div class="fito-viewer-controls"><button type="button" data-minus aria-label="Reducir ampliación">−</button><output aria-live="polite">100 %</output><button type="button" data-plus aria-label="Aumentar ampliación">+</button><button type="button" data-reset>Restablecer</button></div><p class="fito-viewer-caption">Imagen referencial · desliza para explorar cuando esté ampliada.</p>';
  document.body.append(dialog);
  const image=dialog.querySelector('img'),stage=dialog.querySelector('.fito-viewer-stage'),out=dialog.querySelector('output');
  function setScale(v){scale=Math.min(3,Math.max(1,v));image.style.width=(scale*100)+'%';image.style.height=scale===1?'100%':'auto';out.textContent=Math.round(scale*100)+' %';dialog.querySelector('[data-minus]').disabled=scale<=1;dialog.querySelector('[data-plus]').disabled=scale>=3;if(scale===1){stage.scrollLeft=0;stage.scrollTop=0}}
  function close(){if(typeof dialog.close==='function'&&dialog.open)dialog.close();else{dialog.removeAttribute('open');cleanup()}}
  function cleanup(){image.removeAttribute('src');if(activeTrigger?.isConnected)activeTrigger.focus();activeTrigger=null}
  dialog.querySelector('[data-close]').onclick=close;
  dialog.querySelector('[data-plus]').onclick=()=>setScale(scale+.5);
  dialog.querySelector('[data-minus]').onclick=()=>setScale(scale-.5);
  dialog.querySelector('[data-reset]').onclick=()=>setScale(1);
  dialog.addEventListener('close',cleanup);
  dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
  dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close()}});
  image.addEventListener('error',()=>{dialog.querySelector('.fito-viewer-caption').textContent='No se pudo cargar la fotografía ampliada.'});
  window.fitoOpenPhoto=(url,name,trigger)=>{
    const valid=safe(url);if(!valid)return;
    activeTrigger=trigger||document.activeElement;dialog.querySelector('h2').textContent=name||'Fotografía referencial';image.alt=name||'Fotografía referencial';dialog.querySelector('.fito-viewer-caption').textContent='Imagen referencial · desliza para explorar cuando esté ampliada.';setScale(1);
    if(typeof dialog.showModal==='function'){if(!dialog.open)dialog.showModal()}else dialog.setAttribute('open','');
    image.src=valid;dialog.querySelector('[data-close]').focus();
  };
  document.addEventListener('click',e=>{const btn=e.target.closest?.('[data-fito-zoom]');if(!btn)return;e.preventDefault();e.stopPropagation();window.fitoOpenPhoto(btn.dataset.fitoZoom,btn.dataset.fitoName,btn)});
})();
