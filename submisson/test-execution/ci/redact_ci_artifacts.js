const fs = require('fs');
const path = require('path');
const [directory, environmentFile] = process.argv.slice(2);
if (!directory || !environmentFile) throw new Error('Usage: node redact_ci_artifacts.js <directory> <environment>');
const env = JSON.parse(fs.readFileSync(environmentFile, 'utf8')).values || [];
const secrets = env.filter(v => /password|token|email/i.test(v.key) && v.value).map(v => String(v.value));
for (const name of fs.readdirSync(directory)) {
  const file = path.join(directory, name);
  if (!fs.statSync(file).isFile()) continue;
  let content = fs.readFileSync(file, 'utf8');
  for (const secret of secrets) content = content.split(secret).join('[REDACTED SECRET]');
  content = content.replace(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g, '[REDACTED JWT]');
  content = content.replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '[REDACTED EMAIL]');
  fs.writeFileSync(file, content);
}
