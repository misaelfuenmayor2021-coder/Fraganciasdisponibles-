/* Publicacion de inventario de Fitocosmetica. Sin token embebido ni persistente. */
(function(){
  "use strict";
  const ROOT="https://api.github.com/repos/misaelfuenmayor2021-coder/Fraganciasdisponibles-/contents/";
  const TYPES={fragancias:["nombre","categoria","disponible","salida","corazon","fondo","historia","idealPara","imagen","imagenGrande"],envases:["nombre","ml","disponible","imagen","imagenGrande","fuente","imagenReferencia","referenciaProveedor","fotoOrigen"]};
  let sessionToken="",busy=false;
  const make=(tag,text)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;return e};
  function modal(title,description,options={}){
    return new Promise(resolve=>{
      const overlay=make("div");overlay.style.cssText="position:fixed;inset:0;background:#000b;display:flex;align-items:center;justify-content:center;z-index:999999;padding:14px";
      const panel=make("div");panel.setAttribute("role","dialog");panel.setAttribute("aria-modal","true");panel.style.cssText="width:min(100%,520px);max-height:90vh;overflow:auto;box-sizing:border-box;background:#102332;color:#f9f4e7;border:1px solid #d5b46c;border-radius:18px;padding:18px;font:15px system-ui,sans-serif;box-shadow:0 20px 60px #0008";
      const heading=make("h2",title);heading.style.cssText="margin:0 0 14px;font-size:22px;color:#f6d994";const para=make("p",description);para.style.cssText="line-height:1.55;white-space:pre-line;margin:0 0 12px";panel.append(heading,para);
      let input;
      if(options.token){const link=make("a","Crear autorización limitada en GitHub ↗");link.href="https://github.com/settings/personal-access-tokens/new";link.target="_blank";link.rel="noopener noreferrer";link.style.cssText="display:block;margin:10px 0;color:#f6d994;text-decoration:underline";panel.append(link);input=make("input");input.type="password";input.autocomplete="off";input.spellcheck=false;input.setAttribute("aria-label","Autorización temporal de GitHub");input.placeholder="github_pat_…";input.style.cssText="width:100%;padding:12px;border-radius:8px;border:1px solid #c4ab79;box-sizing:border-box;color:#172634;background:#fff";panel.append(input)}
      if(options.lines){const list=make("pre",options.lines.join("\n"));list.style.cssText="white-space:pre-wrap;overflow:auto;max-height:35vh;background:#203745;padding:12px;border-radius:10px;font:13px system-ui;color:white";panel.append(list)}
      const row=make("div");row.style.cssText="display:flex;flex-wrap:wrap;gap:10px;margin-top:12px";
      const cancel=make("button","Cancelar"),ok=make("button",options.confirmText||"Continuar");for(const btn of [cancel,ok]){btn.type="button";btn.style.cssText="padding:12px 14px;border:0;border-radius:9px;font-weight:700;cursor:pointer"}cancel.style.background="#384b58";cancel.style.color="#fff";ok.style.background="#efd08e";ok.style.color="#172634";row.append(cancel,ok);panel.append(row);overlay.append(panel);document.body.append(overlay);
      const finish=value=>{if(input)input.value="";document.removeEventListener("keydown",escape);overlay.remove();resolve(value)};
      function escape(e){if(e.key==="Escape")finish(null)}document.addEventListener("keydown",escape);cancel.onclick=()=>finish(null);ok.onclick=()=>{if(!input)return finish(true);const token=input.value.trim();if(!token.startsWith("github_pat_")||token.length<30){para.textContent="Usa un token de acceso personal de granularidad fina (github_pat_…). No introduzcas tu contraseña ni una clave clásica.";return}finish(token)};
      if(input)input.focus();else cancel.focus();
    });
  }
  const eq=(a,b)=>JSON.stringify(a??null)===JSON.stringify(b??null);
  const idMap=rows=>new Map(rows.map(row=>[String(row.id),row]));
  function validateRows(type,rows){
    if(!Array.isArray(rows)||!rows.length||rows.some(x=>!x||x.id===undefined||x.id===null||String(x.id).trim()===""||typeof x.nombre!=="string"||!x.nombre.trim()||typeof x.disponible!=="boolean"||(type==="envases"&&(typeof x.id!=="string"||!(x.ml===null||Number.isInteger(x.ml)&&x.ml>=1&&x.ml<=1000)||(x.ml===null&&x.disponible)))))throw Error("El inventario no es válido. Revisa nombres, existencias y capacidades.");
    if(idMap(rows).size!==rows.length)throw Error("Hay identificadores repetidos; no se publicará.");
  }
  function build(type,remote,baseline,draft,normalize=x=>x){
    const keys=TYPES[type];if(!keys)throw Error("Tipo de inventario no permitido.");
    validateRows(type,remote);validateRows(type,baseline);validateRows(type,draft);
    const current=idMap(remote),origin=idMap(baseline),desired=idMap(draft),result=idMap(remote.map(x=>({...x}))),lines=[],conflicts=[];
    for(const [id,d] of desired){
      const b=origin.get(id),r=current.get(id);
      if(!b){
        if(r){if(keys.some(k=>!eq(normalize(r)[k],d[k])))conflicts.push(d.nombre+" (ID ya utilizado en GitHub)");continue}
        const entry={id:d.id};for(const k of keys)if(Object.hasOwn(d,k))entry[k]=d[k];result.set(id,entry);lines.push("+ Nueva referencia: "+d.nombre+(d.disponible?" · Disponible":" · No disponible"));continue
      }
      if(!r){conflicts.push(d.nombre+" (ya no está en GitHub)");continue}
      const n=normalize(r),changed=keys.filter(k=>!eq(b[k],d[k]));
      if(!changed.length)continue;
      const divergent=changed.filter(k=>!eq(n[k],b[k])&&!eq(n[k],d[k]));
      if(divergent.length){conflicts.push(d.nombre+" ("+divergent.join(", ")+")");continue}
      const apply=changed.filter(k=>!eq(n[k],d[k]));if(!apply.length)continue;
      const target=result.get(id);for(const k of apply)target[k]=d[k];
      lines.push((apply.includes("disponible")?(d.disponible?"✓ Disponible: ":"✕ No disponible: "):"Editar: ")+d.nombre+(apply.some(k=>k!=="disponible")?" · "+apply.filter(k=>k!=="disponible").join(", "):""));
    }
    if(conflicts.length)throw Error("GitHub cambió durante la edición. No se publicó nada. Conserva tu borrador y revisa: "+conflicts.join("; "));
    const rows=[...result.values()];validateRows(type,rows);return {rows,lines};
  }
  function bytesTo64(str){const bytes=new TextEncoder().encode(str);let binary="";for(let i=0;i<bytes.length;i+=0x6000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x6000));return btoa(binary)}
  function decodeContent(s){return new TextDecoder("utf-8",{fatal:true}).decode(Uint8Array.from(atob(s.replace(/\s/g,"")),x=>x.charCodeAt(0)))}
  async function request(path,method="GET",body){
    const r=await fetch(ROOT+path,{method,headers:{"Authorization":"Bearer "+sessionToken,"Accept":"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28",...(body?{"Content-Type":"application/json"}:{})},credentials:"omit",redirect:"error",cache:"no-store",...(body?{body:JSON.stringify(body)}:{})});
    if(!r.ok){if(r.status===401||r.status===403){sessionToken="";throw Error("GitHub no autorizó la publicación. Revisa la vigencia del token y sus permisos de escritura.")}if(r.status===409||r.status===422)throw Error("Conflicto de publicación. No vuelvas a enviar sin revisar la versión de GitHub.");throw Error("GitHub respondió "+r.status+". Tu borrador sigue guardado.")}
    return r.json();
  }
  async function publish({type,baseline,draft,normalize,onSuccess,status}){
    if(busy)return;busy=true;let committed=false;try{
      if(!TYPES[type])throw Error("Tipo de inventario no permitido.");validateRows(type,baseline);validateRows(type,draft);
      if(!sessionToken){sessionToken=await modal("Conectar GitHub","Crea una autorización de granularidad fina para SOLO el repositorio Fraganciasdisponibles-. Permisos del repositorio: Contents / Contenido: lectura y escritura. Usa una caducidad corta. GitHub recibirá la autorización directamente; no se guarda en los archivos ni en el almacenamiento de tu teléfono.",{token:true,confirmText:"Conectar GitHub"})||"";if(!sessionToken){status("Publicación cancelada. Tu borrador sigue guardado.");return}}
      status("Consultando el inventario más reciente de GitHub…");
      const path=type+".json";const info=await request(path+"?ref=main");if(!info.sha||typeof info.content!=="string")throw Error("No se pudo obtener el archivo publicado.");
      const remote=JSON.parse(decodeContent(info.content));const patch=build(type,remote[type],baseline,draft,normalize);
      if(!patch.lines.length){onSuccess(remote[type]);status("Sin cambios pendientes. El inventario coincide con GitHub.");return}
      const yes=await modal("Confirmar publicación",patch.lines.length+" cambios. El inventario tendrá "+patch.rows.filter(x=>x.disponible).length+" disponibles de "+patch.rows.length+" referencias. Revisa los modelos y confirma únicamente si coinciden con tus existencias.",{lines:patch.lines,confirmText:"Publicar cambios"});if(!yes){status("Publicación cancelada. Tu borrador sigue guardado.");return}
      status("Guardando en GitHub…");
      const next={...remote,version:remote.version||1,actualizado:new Date().toISOString(),[type]:patch.rows};const source=JSON.stringify(next,null,2)+"\n";
      const saved=await request(path,"PUT",{message:"Actualizar inventario de "+type+" desde Máster",content:bytesTo64(source),sha:info.sha,branch:"main"});
      const commit=saved?.commit?.sha;if(!commit)throw Error("GitHub no devolvió un identificador de publicación. Revisa el repositorio antes de repetir.");
      committed=true;
      const check=await request(path+"?ref="+encodeURIComponent(commit));
      if(decodeContent(check.content)!==source)throw Error("GitHub recibió el cambio, pero no se pudo verificar el archivo. Revisa antes de repetir.");
      onSuccess(patch.rows);status("✓ Publicado y verificado en GitHub. "+patch.rows.filter(x=>x.disponible).length+" disponibles. La página pública puede tardar unos minutos en actualizar.");
    }catch(err){status((committed?"Publicación recibida; verificación pendiente. ":"No se completó la publicación. ")+(err?.message||"Revisa la conexión. Si la respuesta se perdió, comprueba GitHub antes de repetir."))}finally{busy=false}
  }
  window.FitoPublisher={publish,disconnect(){sessionToken=""},hasSession(){return !!sessionToken}};
})();
