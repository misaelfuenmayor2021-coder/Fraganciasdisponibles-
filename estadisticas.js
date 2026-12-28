(()=>{'use strict';
const script=document.currentScript,app=script?.dataset?.app;
if(!['catalogo','calculadora'].includes(app))return;
if(app==='catalogo'&&document.documentElement.classList.contains('fito-layer-picker'))return;
const API='https://fitocosmetica-visitas.misaelfuenmayor2021.workers.dev';
const params=new URLSearchParams(location.search),adminKey='fito_analytics_admin_v1';let disabled=false;const key='fito_analytics_optout',vkey='fito_analytics_visitor_v1';const store=(k,v)=>{try{if(v!==undefined)localStorage.setItem(k,v);return localStorage.getItem(k)}catch{return null}};
const excluded=()=>disabled||store(adminKey)==='1'||params.get('vista')==='master'||params.get('master')==='1'||store(key)==='1'||navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||document.body.classList.contains('fito-master');
const newId=()=>crypto.randomUUID();
let visitor,id,source,ref;if(store(adminKey)==='1'||params.get('vista')==='master'||params.get('master')==='1')return;
try{let saved;try{saved=JSON.parse(store(vkey)||'null')}catch{} visitor=saved&&saved.expires>Date.now()?saved.id:newId();id=newId();if(!saved||saved.id!==visitor)store(vkey,JSON.stringify({id:visitor,expires:Date.now()+30*86400000}));}catch{return}
try{ref=(params.has('ref')?params.get('ref'):sessionStorage.getItem('fito_ref_v1')||'').toUpperCase()}catch{ref=''}if(!/^FITO-[A-Z0-9]{6,16}$/.test(ref))ref='';
const raw=(params.get('utm_source')||'').toLowerCase();let host='';try{host=new URL(document.referrer).hostname.toLowerCase()}catch{}
const matches=(s)=>raw===s||host===s+'.com'||host.endsWith('.'+s+'.com');
source=matches('whatsapp')||host==='wa.me'?'whatsapp':matches('facebook')||host==='fb.com'?'facebook':matches('instagram')?'instagram':matches('tiktok')?'tiktok':matches('google')?'google':host===location.hostname?'interno':host||raw?'otro':'directo';
let elapsed=0,last=performance.now(),started=false,visible=!document.hidden;
function advance(){const now=performance.now();if(visible&&!excluded())elapsed+=Math.min(65000,Math.max(0,now-last));last=now;}
function send(){if(excluded()||(!started&&document.hidden))return;advance();started=true;fetch(API+'/collect',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({id,visitor,app,source,ref,seconds:Math.floor(elapsed/1000)}),keepalive:true,credentials:'omit',cache:'no-store'}).catch(()=>{});}
function mount(){const p=document.createElement('p');p.style.cssText='font-size:12px;text-align:center;color:inherit;opacity:.78;padding:8px 12px;margin:12px auto;max-width:46rem';p.append('Medimos visitas y tiempo de uso sin registrar nombres, teléfonos ni ubicación precisa; usamos país y región aproximados. ');const b=document.createElement('button');b.type='button';b.style.cssText='background:transparent;color:inherit;border:0;text-decoration:underline;cursor:pointer;font:inherit';const label=()=>b.textContent=store(key)==='1'||disabled?'Permitir estadísticas':'No contar mis visitas';label();b.onclick=()=>{const off=store(key)==='1'||disabled;disabled=!off;store(key,off?'0':'1');if(!off){/* Conserva el identificador para poder excluir el historial desde Máster. */}else{last=performance.now();elapsed=0;id=newId();visitor=newId();store(vkey,JSON.stringify({id:visitor,expires:Date.now()+30*86400000}));send()}label()};p.append(b);document.body.append(p);if(!excluded())send();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
setInterval(()=>{if(!document.hidden)send()},60000);
document.addEventListener('visibilitychange',()=>{advance();visible=!document.hidden;last=performance.now();if(started||visible)send()});window.addEventListener('pagehide',()=>{if(started)send()});window.addEventListener('online',()=>{if(!document.hidden)send()});
})();