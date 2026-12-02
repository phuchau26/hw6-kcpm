const fs = require('fs');
const ledgerPath = process.argv[2];
const root = process.argv[3];
const ledger = JSON.parse(fs.readFileSync(ledgerPath, 'utf8'));
const exploratory = ledger.records.filter(r => r.final_execution_status === 'EXPLORATORY OBSERVATION');
const unsupported = exploratory.filter(r => !r.evidence || !fs.existsSync(require('path').join(root, r.evidence)) || !/oracle|observation|unspecified|exploratory/i.test(r.remaining_limitations || ''));
if (exploratory.length !== 46) throw new Error(`Expected 46 exploratory records, found ${exploratory.length}`);
if (unsupported.length) throw new Error(`Unsupported exploratory records: ${unsupported.map(r => r.test_case_id).join(', ')}`);
console.log(JSON.stringify({ exploratory_records: exploratory.length, all_have_execution_evidence: true, all_have_documented_limitation: true }));
