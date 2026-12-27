import http from 'node:http';
import {readFile} from 'node:fs/promises';
const base='http://127.0.0.1:4096';
const headers={'Content-Type':'application/json'};
if(process.env.OPENCODE_SERVER_PASSWORD) headers.Authorization='Basic '+Buffer.from((process.env.OPENCODE_SERVER_USERNAME||'opencode')+':'+process.env.OPENCODE_SERVER_PASSWORD).toString('base64');
let session=null;
async function api(path,body){
 const r=await fetch(base+path,{method:body?'POST':'GET',headers,body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(180000)});
 if(!r.ok) throw Error('OpenCode: '+r.status);
 return r.json();
}
const server=http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('X-Frame-Options','DENY');
 try{
 if(req.headers.host!=='127.0.0.1:8080' && req.headers.host!=='localhost:8080'){res.writeHead(403).end();return;}
 if(req.headers.origin && !['http://127.0.0.1:8080','http://localhost:8080'].includes(req.headers.origin)){res.writeHead(403).end();return;}
 if(req.method==='GET' && req.url==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');res.end(await readFile(new URL('./index.html',import.meta.url)));return;}
 if(req.method==='POST' && req.url==='/api/chat'){
 if(!req.headers['content-type']?.startsWith('application/json')){res.writeHead(415).end();return;}
 let raw='';for await(const c of req){raw+=c;if(raw.length>16000)throw Error('Mensaje demasiado largo');}
 const {message}=JSON.parse(raw);if(typeof message!=='string'||!message.trim())throw Error('Mensaje vacío');
 if(!session)session=(await api('/session',{title:'AI Dev Studio'})).id;
 const result=await api('/session/'+encodeURIComponent(session)+'/message',{parts:[{type:'text',text:message}]});
 res.setHeader('Content-Type','application/json');res.end(JSON.stringify({text:(result.parts||[]).filter(p=>p.type==='text').map(p=>p.text).join('\n')||'Sin respuesta de texto.'}));return;
 }
 res.writeHead(404).end();
 }catch(e){res.writeHead(502,{'Content-Type':'application/json'});res.end(JSON.stringify({error:e.message}));}
});
server.listen(8080,'127.0.0.1',()=>console.log('AI Dev Studio: http://127.0.0.1:8080'));
