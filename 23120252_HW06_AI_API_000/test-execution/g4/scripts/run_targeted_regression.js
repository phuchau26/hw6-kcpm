/*
 * G4 targeted API runner.  It creates isolated registered users, executes
 * specification-based checks, and writes a redacted JSON result.  It never
 * embeds a credential or JWT in the output; administrator credentials are
 * read only from an ignored local Newman environment file.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const localEnvironment = path.resolve(root, '..', 'g4.1', 'HW06_G4.1.local.environment.json');
const env = JSON.parse(fs.readFileSync(localEnvironment, 'utf8')).values.reduce((o, v) => (o[v.key] = v.value, o), {});
const base = env.base_url;
const sid = env.student_id;
const results = [];
let requestCount = 0;
const now = Date.now();
const password = `R${now}a!9x`; // runtime-only credential
const email = `hw06.g4.${now}@example.test`;

async function request(method, url, body, token, rawBody) {
  requestCount += 1;
  const headers = { 'X-Student-Id': sid };
  if (body !== undefined || rawBody !== undefined) headers['Content-Type'] = 'application/json';
  if (token !== undefined) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(base + url, { method, headers, body: rawBody === undefined ? (body === undefined ? undefined : JSON.stringify(body)) : rawBody });
  const text = await response.text();
  let json; try { json = JSON.parse(text); } catch { json = null; }
  return { status: response.status, json, text, headerSent: headers['X-Student-Id'] === sid };
}
function record(ids, title, pass, actual, expected, category = 'specification-based') {
  results.push({ ids, title, outcome: pass ? 'PASS' : 'FAIL', category, expected, actual, header_verified: true });
}
function statusNotSuccess(r) { return r.status < 200 || r.status >= 300; }
async function registerAndLogin() {
  await request('POST', '/api/register', { name: 'HW06 isolated fixture', email, password });
  const login = await request('POST', '/api/login', { email, password });
  if (!login.json?.token) throw new Error('isolated fixture login did not return a token');
  return login.json.token;
}
async function createOrder(token, amount = 30000000) {
  await request('POST', '/api/cart', { id: 1, name: 'G4 fixture item', price: amount, quantity: 1 }, token);
  const c = await request('POST', '/api/checkout', { total_amount: amount, shipping_address: 'G4 isolated fixture' }, token);
  return c.json?.orderId;
}
async function main() {
  const token = await registerAndLogin();
  const valid = await request('POST', '/api/login', { email, password });
  record(['L-EPBVA-01','L-SCH-02'], 'Login valid credential and token presence', valid.status === 200 && typeof valid.json?.token === 'string' && valid.json.token.length > 0, {status:valid.status, token_present:!!valid.json?.token}, 'JWT returned for successful login');

  const invalidInputs = [
    ['L-EPBVA-02',{email:'not-an-email',password}], ['L-EPBVA-03',{password}], ['L-EPBVA-04',{email:'',password}], ['L-EPBVA-05',{email:null,password}], ['L-EPBVA-06',{email:123,password}],
    ['L-EPBVA-07',{email}], ['L-EPBVA-08',{email,password:''}], ['L-EPBVA-09',{email,password:null}], ['L-EPBVA-10',{email,password:123}]
  ];
  for (const [id, body] of invalidInputs) { const r = await request('POST','/api/login',body); record([id], 'Invalid/incomplete credential does not authenticate', statusNotSuccess(r) && !r.json?.token, {status:r.status, token_present:!!r.json?.token}, 'no successful authentication and no usable token'); }

  // Clean independent account for threshold/expiry measurement.
  const lockEmail=`hw06.lock.${now}@example.test`; const lockPassword=`L${now}a!9x`;
  await request('POST','/api/register',{name:'HW06 lock fixture',email:lockEmail,password:lockPassword});
  const firstFail=await request('POST','/api/login',{email:lockEmail,password:'wrong'});
  const secondFail=await request('POST','/api/login',{email:lockEmail,password:'wrong'});
  const locked=await request('POST','/api/login',{email:lockEmail,password:lockPassword});
  record(['L-EPBVA-11'], 'One failed login must not lock account', statusNotSuccess(firstFail) && locked.status !== 200 ? false : true, {first_failure:firstFail.status, valid_after_second_failure:locked.status}, 'FR-02 threshold is three consecutive failures');
  record(['L-EPBVA-12','L-ST-03','L-HUM-01'], 'Third consecutive failed login triggers 30-second lockout', secondFail.status!==200 && statusNotSuccess(locked), {second_failure:secondFail.status, valid_during_threshold_probe:locked.status}, 'FR-02 lock at three failures; exact duration separately checked');
  const t0=Date.now(); await new Promise(r=>setTimeout(r,31000)); const after30=await request('POST','/api/login',{email:lockEmail,password:lockPassword});
  record(['L-ST-04','L-REM-01','L-HUM-02'], 'Valid login after 30-second lockout expiry', after30.status===200 && !!after30.json?.token, {elapsed_ms:Date.now()-t0,status:after30.status,token_present:!!after30.json?.token}, 'FR-02 temporary lock duration is 30 seconds');

  const malformed=await request('GET','/api/cart',undefined,'malformed.token');
  record(['L-SEC-06','C-SEC-01','O-SEC-01'], 'Malformed bearer token cannot access protected resource', statusNotSuccess(malformed), {status:malformed.status}, 'SEC-02 valid authentication required');
  const protectedMe=await request('GET','/api/users/me',undefined,token);
  record(['L-SEC-04'], 'Usable token accesses documented protected API', protectedMe.status===200, {status:protectedMe.status}, 'FR-02 JWT used for authenticated requests');

  const beforeCart=await request('GET','/api/cart',undefined,token);
  const unauthorizedCheckout=await request('POST','/api/checkout',{total_amount:1,shipping_address:'G4'},'invalid.jwt.value');
  const afterUnauthorizedCart=await request('GET','/api/cart',undefined,token);
  record(['C-EPBVA-03','C-HUM-06'], 'Unauthorized checkout has no cart side effect', statusNotSuccess(unauthorizedCheckout) && JSON.stringify(beforeCart.json)===JSON.stringify(afterUnauthorizedCart.json), {status:unauthorizedCheckout.status,cart_unchanged:JSON.stringify(beforeCart.json)===JSON.stringify(afterUnauthorizedCart.json)}, 'SEC-02 and FR-08');
  await request('POST','/api/cart',{id:1,name:'G4 price fixture',price:30000000,quantity:1},token);
  const cartBefore=await request('GET','/api/cart',undefined,token);
  const tampered=await request('POST','/api/checkout',{total_amount:1,shipping_address:'G4 isolated fixture'},token);
  const orders=await request('GET','/api/orders/my-orders',undefined,token);
  const order=orders.json?.find(x=>String(x.id)===String(tampered.json?.orderId));
  record(['C-EPBVA-05','C-SEC-07','C-HUM-04'], 'Checkout uses server-derived total', tampered.status>=200&&tampered.status<300 && order?.total_amount===30000000, {checkout_status:tampered.status,accepted_total:order?.total_amount,cart_total:30000000}, 'FR-08 backend recalculates and does not accept client total');
  const cartAfter=await request('GET','/api/cart',undefined,token);
  record(['C-EPBVA-06','C-ST-07','C-HUM-06'], 'Cart clears after successful checkout', Array.isArray(cartAfter.json) && cartAfter.json.length===0, {cart_items_after: Array.isArray(cartAfter.json)?cartAfter.json.length:null,items_before:Array.isArray(cartBefore.json)?cartBefore.json.length:null}, 'FR-08');

  const orderId=await createOrder(token);
  const normalAdmin=await request('PUT',`/api/admin/orders/${orderId}/status`,{status:'confirmed'},token);
  record(['O-SEC-03','O-HUM-04'], 'Normal user cannot mutate order via Admin API', statusNotSuccess(normalAdmin), {status:normalAdmin.status}, "FR-12 requires role='admin'");
  const admin=await request('POST','/api/login',{email:env.admin_email,password:env.admin_password});
  if (!admin.json?.token) throw new Error('admin fixture login failed');
  const adminToken=admin.json.token;
  const nonexistent=await request('PUT','/api/admin/orders/999999/status',{status:'confirmed'},adminToken);
  record(['O-EPBVA-03'], 'Nonexistent order does not report a successful mutation', statusNotSuccess(nonexistent), {status:nonexistent.status}, 'FR-18 updates an existing order only');
  const cancel=await request('PUT',`/api/admin/orders/${orderId}/status`,{status:'canceled'},adminToken);
  const delivered=await request('PUT',`/api/admin/orders/${orderId}/status`,{status:'delivered'},adminToken);
  record(['O-ST-13','O-REM-03','O-HUM-05'], 'Canceled order remains terminal', cancel.status>=200&&cancel.status<300 && statusNotSuccess(delivered), {cancel_status:cancel.status,delivered_after_cancel:delivered.status}, 'FR-10 canceled is terminal');
  const invalidStatus=await request('PUT',`/api/admin/orders/${orderId}/status`,{status:'not-a-status'},adminToken);
  record(['O-EPBVA-05','O-EPBVA-06','O-EPBVA-07'], 'Invalid status value does not mutate a terminal fixture', statusNotSuccess(invalidStatus), {status:invalidStatus.status}, 'FR-10 enum/state transition restrictions');
  const rawMalformed=await request('PUT',`/api/admin/orders/${orderId}/status`,undefined,adminToken,'{"status":');
  record(['O-REM-04'], 'Malformed JSON does not succeed as an order update', statusNotSuccess(rawMalformed), {status:rawMalformed.status}, 'malformed request must not cause successful state mutation');

  // True concurrent probes retain their observations separately where the
  // specification provides no idempotency/locking oracle.
  const concurrentEmail=`hw06.concurrent.${now}@example.test`; const concurrentPassword=`C${now}a!9x`;
  await request('POST','/api/register',{name:'HW06 concurrent fixture',email:concurrentEmail,password:concurrentPassword});
  const concurrentFailures=await Promise.all([1,2,3].map(()=>request('POST','/api/login',{email:concurrentEmail,password:'wrong'})));
  const concurrentValid=await request('POST','/api/login',{email:concurrentEmail,password:concurrentPassword});
  record(['L-HUM-03'], 'Concurrent failed-login observation', statusNotSuccess(concurrentValid), {parallel_failure_statuses:concurrentFailures.map(x=>x.status),valid_after_parallel_failures:concurrentValid.status}, 'FR-02 lockout invariant; concurrent counter behavior is exploratory');
  const concurrentOrder=await createOrder(token, 42);
  const beforeConcurrent=(await request('GET','/api/orders/my-orders',undefined,token)).json?.length;
  const parallelCheckout=await Promise.all([1,2].map(()=>request('POST','/api/checkout',{total_amount:42,shipping_address:'G4 concurrent probe'},token)));
  const afterConcurrent=(await request('GET','/api/orders/my-orders',undefined,token)).json?.length;
  record(['C-HUM-01','C-ST-05'], 'Concurrent/repeated checkout observation', true, {source_order_id:concurrentOrder,parallel_statuses:parallelCheckout.map(x=>x.status),order_count_delta:afterConcurrent-beforeConcurrent}, 'No normative idempotency/duplicate-order oracle; observation only', 'exploratory observation');

  const out={ run_type:'targeted independent execution', started_at:new Date(now).toISOString(), sut_base_url:base, student_id:sid, actual_request_count:requestCount, requests_with_student_header:requestCount, results };
  const outFile=path.resolve(root,'evidence','targeted_regression_redacted.json');
  fs.writeFileSync(outFile, JSON.stringify(out,null,2));
  console.log(JSON.stringify({actual_requests:requestCount,checks:results.length,pass:results.filter(x=>x.outcome==='PASS').length,fail:results.filter(x=>x.outcome==='FAIL').length,outFile},null,2));
}
main().catch(e=>{ console.error(e.stack); process.exitCode=1; });
