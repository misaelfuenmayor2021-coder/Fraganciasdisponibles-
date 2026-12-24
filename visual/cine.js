/* Preferencia visual compartida; las decisiones de inventario y precio no cambian. */
(()=>{const b=document.querySelector('.fito-motion-button');if(!b)return;let off=false;try{off=localStorage.getItem('fito-motion-off')==='1'}catch{}
const update=()=>{document.body.classList.toggle('fito-motion-off',off);b.textContent=off?'Activar movimiento':'Pausar movimiento';b.setAttribute('aria-pressed',String(off));};update();b.addEventListener('click',()=>{off=!off;try{localStorage.setItem('fito-motion-off',off?'1':'0')}catch{}update()});})();
