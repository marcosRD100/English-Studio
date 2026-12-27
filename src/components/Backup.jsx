import {useRef,useState} from 'react';
import {makeBackup,restoreBackup,validateBackup} from '../utils/backup.js';
export default function Backup(){
 const file=useRef(null); const [message,setMessage]=useState('');
 function save(){try{
 const blob=new Blob([JSON.stringify(makeBackup(localStorage),null,2)],{type:'application/json'});
 const url=URL.createObjectURL(blob), a=document.createElement('a'); a.href=url;a.download='english-studio-progreso.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setMessage('Copia preparada.');
 }catch{setMessage('No se pudo exportar.');}}
 async function load(e){const f=e.target.files?.[0];e.target.value='';if(!f)return;
 try{if(f.size>2000000)throw Error();const v=JSON.parse(await f.text());validateBackup(v);
 if(!window.confirm('¿Reemplazar los datos de estudio incluidos en esta copia?'))return;
 restoreBackup(localStorage,v);window.location.reload();
 }catch{setMessage('No se pudo importar la copia.');}}
 return <section className="panel lesson"><h2>Transferir progreso</h2><p>Exporta o importa tus datos de estudio. No incluye conversaciones ni claves.</p>
 <div className="action-row"><button className="secondary" onClick={save}>Exportar copia</button><button className="secondary" onClick={()=>file.current?.click()}>Importar copia</button></div>
 <input ref={file} type="file" accept=".json,application/json" hidden onChange={load}/>{message&&<p role="status">{message}</p>}</section>;
}
