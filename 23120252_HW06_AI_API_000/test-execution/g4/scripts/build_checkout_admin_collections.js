const fs=require('fs'),path=require('path');
const h=[{key:'Content-Type',value:'application/json'}];
const req=(name,method,url,body,tests,headers=h)=>({name,request:{method,header:headers,url,body:body===undefined?undefined:{mode:'raw',raw:body}},event:[{listen:'test',script:{type:'text/javascript',exec:tests}}]});
const top=(name,item)=>({info:{name,schema:'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'},event:[{listen:'prerequest',script:{type:'text/javascript',exec:["pm.request.headers.upsert({key:'X-Student-Id',value:pm.environment.get('student_id')});"]}}],item});
const auth=[{key:'Authorization',value:'Bearer {{user_token}}'},{key:'Content-Type',value:'application/json'}],admin=[{key:'Authorization',value:'Bearer {{admin_token}}'},{key:'Content-Type',value:'application/json'}];
const checkout=top('HW06 G4 — Checkout API',[
req('Setup Login','POST','{{base_url}}/api/login','{"email":"{{test_user_email}}","password":"{{test_user_password}}"}',["pm.environment.set('user_token',pm.response.json().token);","pm.test('fixture login',()=>pm.expect(pm.response.json().token).to.be.a('string'))"]),
req('Setup Cart','POST','{{base_url}}/api/cart','{"id":1,"name":"fixture","price":30000000,"quantity":1}',["pm.test('cart setup',()=>pm.response.to.have.status(200))"],auth),
req('C-EPBVA-03 — Invalid token','POST','{{base_url}}/api/checkout','{"total_amount":1,"shipping_address":"fixture"}',["pm.test('invalid token cannot checkout',()=>pm.expect(pm.response.code).to.not.eql(200))"],[{key:'Authorization',value:'Bearer malformed.token'},{key:'Content-Type',value:'application/json'}]),
req('C-EPBVA-05 — Client total integrity','POST','{{base_url}}/api/checkout','{"total_amount":1,"shipping_address":"fixture"}',["pm.environment.set('checkout_order',pm.response.json().orderId);","pm.test('checkout request accepted for postcondition observation',()=>pm.response.to.have.status(200))"],auth),
req('C-EPBVA-05 — Verify total','GET','{{base_url}}/api/orders/my-orders',undefined,["let o=pm.response.json().find(x=>String(x.id)===String(pm.environment.get('checkout_order')));","pm.test('FR-08 server total',()=>pm.expect(o.total_amount).to.eql(30000000))"],[{key:'Authorization',value:'Bearer {{user_token}}'}]),
req('C-EPBVA-06 — Verify cart clear','GET','{{base_url}}/api/cart',undefined,["pm.test('FR-08 cart clear',()=>pm.expect(pm.response.json()).to.have.length(0))"],[{key:'Authorization',value:'Bearer {{user_token}}'}])]);
const adm=top('HW06 G4 — Admin Status API',[
req('Setup User Login','POST','{{base_url}}/api/login','{"email":"{{test_user_email}}","password":"{{test_user_password}}"}',["pm.environment.set('user_token',pm.response.json().token)"]),
req('Setup Admin Login','POST','{{base_url}}/api/login','{"email":"{{admin_email}}","password":"{{admin_password}}"}',["pm.environment.set('admin_token',pm.response.json().token)"]),
req('O-SEC-03 — Normal user prohibited','PUT','{{base_url}}/api/admin/orders/{{fixture_order_id}}/status','{"status":"confirmed"}',["pm.test('FR-12 normal user prohibited',()=>pm.expect(pm.response.code).to.not.eql(200))"],[{key:'Authorization',value:'Bearer {{user_token}}'},{key:'Content-Type',value:'application/json'}]),
req('O-EPBVA-03 — Nonexistent ID','PUT','{{base_url}}/api/admin/orders/999999/status','{"status":"confirmed"}',["pm.test('nonexistent order not mutation',()=>pm.expect(pm.response.code).to.not.eql(200))"],admin)
]);
const dir=path.resolve(__dirname,'..','collections');fs.writeFileSync(path.join(dir,'HW06_G4_Checkout.postman_collection.json'),JSON.stringify(checkout,null,2));fs.writeFileSync(path.join(dir,'HW06_G4_Admin.postman_collection.json'),JSON.stringify(adm,null,2));
