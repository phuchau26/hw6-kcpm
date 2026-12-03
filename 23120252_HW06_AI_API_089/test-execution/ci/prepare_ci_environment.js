const fs = require('fs');

const output = process.argv[2];
if (!output) throw new Error('Usage: node prepare_ci_environment.js <environment-file>');
const baseUrl = 'http://localhost:3000';
const studentId = '23120252';
const stamp = `${Date.now()}${Math.random().toString(36).slice(2)}`;
const email = `hw06.ci.${stamp}@example.test`;
const password = `Ci!${stamp}a9`;
const adminEmail = process.env.HW06_CI_ADMIN_EMAIL;
const adminPassword = process.env.HW06_CI_ADMIN_PASSWORD;

async function request(path, body) {
  const response = await fetch(baseUrl + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Student-Id': studentId },
    body: JSON.stringify(body)
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${path} returned ${response.status}: ${JSON.stringify(json)}`);
  return json;
}

(async () => {
  await request('/api/register', { name: 'HW06 CI Fixture', email, password });
  const login = await request('/api/login', { email, password });
  if (typeof login.token !== 'string' || !login.token) throw new Error('Fixture login did not return a token');
  const cart = await fetch(baseUrl + '/api/cart', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Student-Id': studentId, Authorization: `Bearer ${login.token}` },
    body: JSON.stringify({ id: 1, name: 'HW06 CI Fixture Product', price: 100, quantity: 1 })
  });
  if (!cart.ok) throw new Error(`Fixture cart returned ${cart.status}`);
  const checkout = await fetch(baseUrl + '/api/checkout', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Student-Id': studentId, Authorization: `Bearer ${login.token}` },
    body: JSON.stringify({ total_amount: 100, shipping_address: 'HW06 CI' })
  });
  const checkoutJson = await checkout.json().catch(() => ({}));
  if (!checkout.ok || !checkoutJson.orderId) throw new Error(`Fixture checkout returned ${checkout.status}`);
  const environment = {
    name: 'HW06 CI runtime environment',
    values: [
      ['base_url', baseUrl], ['student_id', studentId],
      ['test_user_email', email], ['test_user_password', password],
      ['admin_email', adminEmail || ''], ['admin_password', adminPassword || ''],
      ['user_token', ''], ['admin_token', ''], ['fixture_order_id', String(checkoutJson.orderId)]
    ].map(([key, value]) => ({ key, value, enabled: true })),
    _postman_variable_scope: 'environment'
  };
  fs.writeFileSync(output, JSON.stringify(environment));
  console.log(JSON.stringify({ fixture_created: true, student_id_header_sent: true }));
})().catch(error => { console.error(error.stack); process.exit(1); });
