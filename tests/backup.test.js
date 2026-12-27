import test from 'node:test';
import assert from 'node:assert/strict';
import {makeBackup,restoreBackup,validateBackup} from '../src/utils/backup.js';
const storage=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
test('backup excludes history and restores progress',()=>{const a=storage(),b=storage();a.setItem('english-studio-progress-v1','{"streak":3}');a.setItem('english-studio-tutor-history-v1','{"secret":1}');const v=makeBackup(a);assert.equal(Object.keys(v.data).length,1);restoreBackup(b,v);assert.equal(JSON.parse(b.getItem('english-studio-progress-v1')).streak,3);assert.equal(b.getItem('english-studio-tutor-history-v1'),null);});
test('reject unknown keys',()=>{assert.throws(()=>restoreBackup(storage(),{format:'english-studio-learning',version:1,data:{bad:{}}}));assert.throws(()=>validateBackup(null));});
