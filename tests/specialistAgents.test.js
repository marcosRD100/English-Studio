import test from 'node:test';
import assert from 'node:assert/strict';
import { specialistAgents, routeSpecialistAgents, buildSpecialistInstructions } from '../src/data/specialistAgents.js';
test('registry has more than 60 unique specialist profiles',()=>{assert.ok(specialistAgents.length>60);assert.equal(new Set(specialistAgents.map(a=>a.id)).size,specialistAgents.length)});
test('gaming questions route to relevant specialists',()=>{assert.ok(routeSpecialistAgents('Fortnite gaming callouts for voice chat').some(a=>a.group==='Gaming y tecnología'))});
test('translation and grammar questions route appropriately',()=>{assert.ok(routeSpecialistAgents('Translate this into Spanish').some(a=>a.name==='Traductor contextual'));assert.ok(routeSpecialistAgents('Explain present perfect tense').some(a=>a.name==='Tiempos verbales'))});
test('unknown and generic messages use a general tutor fallback',()=>{assert.equal(routeSpecialistAgents('Can you help?')[0].id,'general-coach');assert.equal(routeSpecialistAgents('qzxv blorp')[0].id,'general-coach')});
test('prompt builder includes level and at most three profiles',()=>{const p=buildSpecialistInstructions('Help with pronunciation and speaking','B1');assert.ok(p.agents.length<=3);assert.match(p.prompt,/Learner level: B1/) });
