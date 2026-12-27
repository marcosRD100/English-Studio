import test from 'node:test';
import assert from 'node:assert/strict';
import { routeSpecialistAgents, buildSpecialistInstructions } from './specialistAgents.js';

test('does not match a keyword inside another word', () => {
  assert.equal(routeSpecialistAgents('password')[0].id, 'general-coach');
});
test('routes a grammar question to relevant specialists', () => {
  assert.ok(routeSpecialistAgents('Explain grammar and tense').some(a => a.group === 'Gramática'));
});
test('keeps specialist context bounded and level-aware', () => {
  const plan = buildSpecialistInstructions('grammar tense pronunciation slang', 'C2');
  assert.ok(plan.agents.length <= 3);
  assert.match(plan.prompt, /C2/);
  assert.match(plan.prompt, /one coordinated model response/);
});
test('unknown level falls back safely', () => {
  assert.match(buildSpecialistInstructions('', 'unknown').prompt, /Learner level: A1/);
});
