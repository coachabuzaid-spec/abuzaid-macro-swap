const fields=['energyKcal','proteinG','carbsG','fatG'];
function n(v){if(typeof v!=='number'||!Number.isFinite(v)||v<0)throw new RangeError('expected finite nonnegative amount');return v}
function food(f){if(!f||typeof f.name!=='string'||!f.name.trim())throw new TypeError('food name required');for(const k of fields)n(f[k]);return f}
export function portion(f,grams){food(f);n(grams);return Object.fromEntries(fields.map(k=>{const v=f[k]*grams/100;return [k,n(v)]}))}
export function matchNutrient({source,sourceGrams,target,nutrient}){food(source);food(target);if(!fields.includes(nutrient))throw new RangeError('unsupported nutrient');const original=portion(source,sourceGrams);if(target[nutrient]===0)throw new RangeError('target has zero selected nutrient');const targetGrams=n(original[nutrient]/target[nutrient]*100);const replacement=portion(target,targetGrams);return {targetGrams,matchedNutrient:nutrient,original,replacement,delta:Object.fromEntries(fields.map(k=>[k,replacement[k]-original[k]]))}}

// Rank explicitly supplied alternatives by absolute error in each other nutrient.
// No allergy, preference or clinical suitability inference.
export function rankAlternatives({source,sourceGrams,targets,nutrient,maxGrams=1000,weights={}}){
 if(!Array.isArray(targets)||targets.length>100||!weights||Object.getPrototypeOf(weights)!==Object.prototype||Object.keys(weights).some(k=>!fields.includes(k)))throw new TypeError('invalid candidates or weights');
 n(maxGrams);if(maxGrams===0)throw new RangeError('positive maximum required');
 food(source);n(sourceGrams);if(!fields.includes(nutrient))throw new RangeError('unsupported nutrient');
 const w=Object.fromEntries(fields.map(k=>[k,n(weights[k]??1)]));
 const eligible=[],excluded=[];
 for(const target of targets){
  food(target);
  if(target[nutrient]===0){excluded.push({name:target.name,reason:'zero selected nutrient'});continue;}
  const r=matchNutrient({source,sourceGrams,target,nutrient});
  if(r.targetGrams>maxGrams){excluded.push({name:target.name,reason:'portion exceeds limit'});continue;}
  // Dimensionless relative difference; 1-unit floor avoids zero denominator.
  const score=fields.reduce((a,k)=>a+n(Math.abs(r.delta[k])/Math.max(1,r.original[k])*w[k]),0);
  eligible.push({name:target.name,...r,score:n(score)});
 }
 eligible.sort((a,b)=>a.score-b.score);
 return {eligible,excluded,method:'weighted relative nutrient error'};
}
