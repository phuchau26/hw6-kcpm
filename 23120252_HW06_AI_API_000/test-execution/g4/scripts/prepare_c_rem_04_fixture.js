/*
 * Creates one isolated, local-only order for the manual C-REM-04 UI review.
 * Credentials are read from an ignored local Postman environment; no token,
 * password, or email is written to stdout or to the evidence manifest.
 */
const fs = require('fs');
const path = require('path');

const [environmentPath, manifestPath] = process.argv.slice(2);
if (!environmentPath || !manifestPath) {
  throw new Error('Usage: node prepare_c_rem_04_fixture.js <environment.json> <redacted-manifest.json>');
}

// Windows PowerShell 5.1 may have written older local environments as UTF-8
// with BOM. Strip it at the input boundary; never log the parsed values.
const environmentText = fs.readFileSync(environmentPath, 'utf8').replace(/^\uFEFF/, '');
const values = Object.fromEntries(
  (JSON.parse(environmentText).values || []).map(({ key, value }) => [key, value]),
);
const baseUrl = String(values.base_url || 'http://localhost:3000').replace(/\/$/, '');
const studentId = '23120252';
const marker = '<b>HW06-REM-04</b>';

async function request(relativePath, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    'X-Student-Id': studentId,
    ...(options.headers || {}),
  };
  const response = await fetch(`${baseUrl}${relativePath}`, { ...options, headers });
  const text = await response.text();
  let body;
  try { body = text ? JSON.parse(text) : {}; } catch { body = {}; }
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${relativePath}`);
  return body;
}

(async () => {
  const login = await request('/api/login', {
    method: 'POST',
    body: JSON.stringify({ email: values.test_user_email, password: values.test_user_password }),
  });
  if (!login.token) throw new Error('Test-user login did not return a token.');
  const authorization = { Authorization: `Bearer ${login.token}` };
  await request('/api/cart', {
    method: 'POST',
    headers: authorization,
    body: JSON.stringify({ id: 'HW06-REM-04', name: 'C-REM-04 isolated fixture', price: 100, quantity: 1 }),
  });
  const checkout = await request('/api/checkout', {
    method: 'POST',
    headers: authorization,
    body: JSON.stringify({ total_amount: 100, shipping_address: marker }),
  });
  if (!checkout.orderId) throw new Error('Checkout response did not expose orderId for the manual fixture.');

  const manifest = {
    purpose: 'C-REM-04 manual safe-rendering review fixture',
    created_at_utc: new Date().toISOString(),
    base_url: baseUrl,
    order_id: checkout.orderId,
    shipping_address_marker: marker,
    all_requests_include_x_student_id: true,
    student_id: studentId,
    credentials_or_tokens_stored: false,
  };
  fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`C-REM-04 fixture created: order #${checkout.orderId}; marker ${marker}`);
})().catch((error) => {
  console.error(`Fixture preparation failed: ${error.message}`);
  process.exitCode = 1;
});
