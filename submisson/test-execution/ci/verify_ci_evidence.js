const fs = require('fs');
const report = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const executions = report.run?.executions || [];
if (!executions.length) throw new Error('Newman report has no executions');
const missing = executions.filter(x => !x.request?.header?.some(h => h.key.toLowerCase() === 'x-student-id' && h.value === '23120252'));
if (missing.length) throw new Error(`Student-ID header missing in ${missing.length} request(s)`);
console.log(JSON.stringify({ execution_count: executions.length, student_id_header_verified: true }));
