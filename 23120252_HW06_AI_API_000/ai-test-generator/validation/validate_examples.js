const fs=require('fs');
function generate(input){
 const cases=[];
 for(const parameter of input.parameters){
  cases.push({id:`GEN-${parameter.name}-VALID`,technique:'EP',requirements:input.requirements,oracle:'PARTIAL',reason:'valid partition'});
  cases.push({id:`GEN-${parameter.name}-MISSING`,technique:'EP',requirements:input.requirements,oracle:'PARTIAL',reason:'requiredness'});
  if(parameter.constraints.some(x=>x==='format defined')) cases.push({id:`GEN-${parameter.name}-FORMAT`,technique:'EP',requirements:input.requirements,oracle:'PARTIAL',reason:'explicit format constraint'});
 }
 for(const edge of input.edges) cases.push({id:`GEN-STATE-${cases.length+1}`,technique:'State Transition',requirements:input.requirements,oracle:'PARTIAL',reason:edge});
 cases.push({id:'GEN-AUTH-01',technique:'Security',requirements:input.requirements,oracle:'PARTIAL',reason:'unauthorized action invariant'});
 for(const ambiguity of input.ambiguities) cases.push({id:`GEN-AMB-${cases.length+1}`,technique:'Exploratory',requirements:input.requirements,oracle:'EXPLORATORY',reason:ambiguity});
 return {api:input.api,cases,duplicate_ids:[],human_audit:'PENDING STUDENT REVIEW'};
}
const [source,target]=process.argv.slice(2); const output=generate(JSON.parse(fs.readFileSync(source,'utf8')));
if(new Set(output.cases.map(c=>c.id)).size!==output.cases.length) throw Error('duplicate generated ID');
if(output.cases.some(c=>!c.requirements.length||!c.oracle)) throw Error('missing traceability/oracle');
fs.writeFileSync(target,JSON.stringify(output,null,2));
console.log(JSON.stringify({api:output.api,cases:output.cases.length,exploratory:output.cases.filter(c=>c.oracle==='EXPLORATORY').length}));
