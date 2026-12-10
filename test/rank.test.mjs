import test from 'node:test';import assert from 'node:assert/strict';import {rankAlternatives} from '../src/index.mjs';
const source={name:'source',energyKcal:200,proteinG:20,carbsG:20,fatG:4};
const run=(targets,extra={})=>rankAlternatives({source,sourceGrams:100,targets,nutrient:'proteinG',...extra});
test('exact candidate ranks first',()=>{const r=run([{...source,name:'different',energyKcal:300},{...source,name:'same'}]);assert.equal(r.eligible[0].name,'same');assert.equal(r.eligible[0].score,0);});
test('zero nutrient and excessive portion excluded',()=>{const r=run([{...source,proteinG:0},{...source,proteinG:1}]);assert.equal(r.excluded.length,2);assert.equal(r.eligible.length,0);});
test('malformed candidate and weights rejected',()=>{assert.throws(()=>run(Array(1)),TypeError);assert.throws(()=>run([source],{weights:{proteinG:-1}}),RangeError);});