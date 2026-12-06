import test from 'node:test';import assert from 'node:assert/strict';import * as m from '../src/index.mjs';
const a={name:'Example A',energyKcal:100,proteinG:20,carbsG:5,fatG:0};const b={name:'Example B',energyKcal:160,proteinG:10,carbsG:30,fatG:0};
test('matches one nutrient without promising calorie equivalence',()=>{const r=m.matchNutrient({source:a,sourceGrams:100,target:b,nutrient:'proteinG'});assert.equal(r.targetGrams,200);assert.equal(r.delta.proteinG,0);assert.notEqual(r.delta.energyKcal,0)});
test('zero portion returns zero nutrients',()=>assert.deepEqual(m.portion(a,0),{energyKcal:0,proteinG:0,carbsG:0,fatG:0}));
test('rejects missing food data and unsupported nutrients',()=>{assert.throws(()=>m.portion({name:'x'},100));assert.throws(()=>m.matchNutrient({source:a,sourceGrams:10,target:b,nutrient:'fiber'}))});
test('rejects non-finite values and overflow',()=>{assert.throws(()=>m.portion(a,Infinity));assert.throws(()=>m.portion(a,Number.MAX_VALUE))});
