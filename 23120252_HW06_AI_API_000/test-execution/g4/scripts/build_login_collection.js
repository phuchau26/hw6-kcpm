// Generates the committed Newman collection for Login partitions. No secret
// is embedded: valid credentials come from the ignored local environment.
const fs = require('fs');
const path = require('path');
const header = [{key:'Content-Type',value:'application/json'}];
const invariant = [
  "let b={}; try { b=pm.response.json(); } catch(e) {}",
  "pm.test('Authentication invariant: request must not yield usable token',()=>pm.expect(b.token).to.not.be.a('string'));"
];
function item(id, title, body, extra=[]) {
  return { name:`${id} — ${title}`, request:{method:'POST',header,url:'{{base_url}}/api/login',body:{mode:'raw',raw:body}}, event:[{listen:'test',script:{type:'text/javascript',exec:[...invariant,...extra]}}]};
}
const unknown='hw06-login-unknown@example.test';
const items=[
 {name:'L-EPBVA-01 — Valid credentials',request:{method:'POST',header,url:'{{base_url}}/api/login',body:{mode:'raw',raw:'{"email":"{{test_user_email}}","password":"{{test_user_password}}"}'}},event:[{listen:'test',script:{type:'text/javascript',exec:["let b=pm.response.json();","pm.test('FR-02 token is present for successful authentication',()=>pm.expect(b.token).to.be.a('string').and.not.empty);","pm.test('Response contains user information',()=>pm.expect(b.user).to.exist);","pm.environment.set('login_token',b.token);"]}}]},
 item('L-EPBVA-02','Invalid email format',`{"email":"invalid-email","password":"x"}`),
 item('L-EPBVA-03','Email omitted',`{"password":"x"}`),
 item('L-EPBVA-04','Empty email',`{"email":"","password":"x"}`),
 item('L-EPBVA-05','Null email',`{"email":null,"password":"x"}`),
 item('L-EPBVA-06','Numeric email',`{"email":123,"password":"x"}`),
 item('L-EPBVA-07','Password omitted',`{"email":"${unknown}"}`),
 item('L-EPBVA-08','Empty password',`{"email":"${unknown}","password":""}`),
 item('L-EPBVA-09','Null password',`{"email":"${unknown}","password":null}`),
 item('L-EPBVA-10','Numeric password',`{"email":"${unknown}","password":123}`),
 item('L-EPBVA-14','Wrong password',`{"email":"${unknown}","password":"Wrong!1"}`),
 item('L-SEC-01','SQL-injection-shaped email',`{"email":"' OR '1'='1","password":"x"}`),
 item('L-SEC-02','Additional JSON property',`{"email":"${unknown}","password":"x","role":"admin"}`),
 item('L-SEC-08','Credential-like property does not bypass authentication',`{"email":"${unknown}","password":"x","token":"forged"}`),
 {name:'L-SCH-02 — Success response token type',request:{method:'POST',header,url:'{{base_url}}/api/login',body:{mode:'raw',raw:'{"email":"{{test_user_email}}","password":"{{test_user_password}}"}'}},event:[{listen:'test',script:{type:'text/javascript',exec:["let b=pm.response.json();","pm.test('Token is present before type assertion',()=>pm.expect(b).to.have.property('token'));","pm.test('Specified token is a non-empty string',()=>pm.expect(b.token).to.be.a('string').and.not.empty);"]}}]}
];
const collection={info:{name:'HW06 G4 — Login API',schema:'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'},event:[{listen:'prerequest',script:{type:'text/javascript',exec:["pm.request.headers.upsert({key:'X-Student-Id',value:pm.environment.get('student_id')});"]}}],item:[{name:'EP, security invariant and schema',item:items}]};
const out=path.resolve(__dirname,'..','collections','HW06_G4_Login.postman_collection.json');
fs.writeFileSync(out,JSON.stringify(collection,null,2));
console.log(out);
