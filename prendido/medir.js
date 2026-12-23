// Prendido · medición de uso · 2026-12-22 23:30 ARG
// Encendida. Con u vacío se apaga y no se envía nada. La clave k es la pública de Supabase: solo permite avisar que hay alguien.
window.PRENDIDO={u:'https://vznmqqdxfgqcnncbazvx.supabase.co',k:'sb_publishable_3CsXoJIs8z3tQiRY9pLjZA_ObLsx-3b'};
window.prendidoRPC=(f,b)=>fetch(`${PRENDIDO.u}/rest/v1/rpc/${f}`,{method:'POST',headers:{apikey:PRENDIDO.k,'content-type':'application/json'},body:JSON.stringify(b),signal:AbortSignal.timeout(15000)});
(()=>{if(!window.PRENDIDO.u||!document.getElementById('abajo'))return;let mem;
const sesion=()=>{const d=new Date().toDateString();try{const g=JSON.parse(localStorage.prendidoSesion||'null');if(g?.d===d)return g.s;const s=crypto.randomUUID();localStorage.prendidoSesion=JSON.stringify({d,s});return s}catch(e){return mem??=crypto.randomUUID()}};
const late=()=>{const[t,c]=window.prendidoQue?.()||[null,null];if(document.hidden&&t!=='radio')return;prendidoRPC('prendido_latido',{s:sesion(),t,c}).catch(()=>{})};
setTimeout(late,4000);setInterval(late,60000)})();
