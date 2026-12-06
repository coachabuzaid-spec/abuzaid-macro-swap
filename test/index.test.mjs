import test from 'node:test';import assert from 'node:assert/strict';
import {portion,matchNutrient} from '../src/index.mjs';
const a={name:'synthetic A',energyKcal:100,proteinG:10,carbsG:10,fatG:2};const b={name:'synthetic B',energyKcal:200,proteinG:20,carbsG:5,fatG:10};
test('portion scaling',()=>assert.equal(portion(a,150).proteinG,15));
test('protein equivalent shows energy delta',()=>{const r=matchNutrient({source:a,sourceGrams:100,target:b,nutrient:'proteinG'});assert.equal(r.targetGrams,50);assert.equal(r.delta.proteinG,0);assert.equal(r.delta.fatG,3)});
test('zero target impossible',()=>assert.throws(()=>matchNutrient({source:a,sourceGrams:100,target:{...b,proteinG:0},nutrient:'proteinG'})));
test('reject negative, missing and unknown',()=>{assert.throws(()=>portion(a,-1));assert.throws(()=>portion({name:'bad'},100));assert.throws(()=>matchNutrient({source:a,sourceGrams:100,target:b,nutrient:'sugar'}))});
