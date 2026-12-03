"""Read-only content/layout checks and page previews for the edited main report."""
from pathlib import Path
import json,re,sys
import pymupdf as fitz
sys.stdout.reconfigure(encoding='utf-8')
root=Path(__file__).resolve().parents[2]
md=(root/'report/23120252_HW06_API_Testing_Report.md').read_text(encoding='utf-8')
pdf=fitz.open(root/'report/23120252_HW06_API_Testing_Report.pdf')
out=root/'report/latex/complete-build'
text='\n'.join(p.get_text() for p in pdf)
outside=[];fonts=set()
for i,page in enumerate(pdf):
    for block in page.get_text('dict')['blocks']:
        for line in block.get('lines',[]):
            x0,y0,x1,y1=line['bbox']
            if x0<40 or x1>page.rect.width-40 or y0<20 or y1>page.rect.height-20:outside.append(i+1)
            for span in line['spans']:fonts.add((span['font'],round(span['size'],1)))
    page.get_pixmap(matrix=fitz.Matrix(1.25,1.25),alpha=False).save(out/f'academic-page-{i+1:02d}.png')
critique=md.split('## 10.1 AI Critique — bản có AI hỗ trợ\n\n')[1].split('\n\n')[0]
caseids=set(re.findall(r'\b[LOC]-(?:EPBVA|ST|SEC|SCH|REM|HUM)-\d{2}\b',md))
ledger=json.loads((root/'test-execution/g4/evidence/unified_execution_ledger.json').read_text(encoding='utf-8-sig'))
known={r['test_case_id'] for r in ledger['records']}
assert caseids<=known,caseids-known
assert all(x in text for x in caseids),caseids-set(text.split())
assert 1 < len(pdf) < 50 and not outside
assert len(pdf.get_toc()) == 12
assert 200 <= len(critique.split()) <= 300
assert len(pdf[1].get_links()) >= 12
assert 'Báo cáo thống nhất toàn văn' not in text
assert 'Nguyễn Phúc Hậu • 23120252' not in pdf[0].get_text()
report={'pages':len(pdf),'text_outside_safe_area':sorted(set(outside)),'replacement_characters':text.count('\ufffd'),'case_ids_referenced':len(caseids),'all_case_ids_exist_in_ledger':True,'critique_whitespace_word_count':len(critique.split()),'fonts_and_sizes':sorted(fonts),'raw_logs_or_base64_embedded':bool('data:image' in md)}
for name in ['login','checkout','admin']:
    p=root/f'test-execution/g5/evidence/remote-ci/46894041552/{name}.json'
    data=json.loads(p.read_text(encoding='utf-8-sig'))
    executions=data['run']['executions']; good=0
    for e in executions:
        headers=e['request'].get('header',[])
        good+=any(h['key'].lower()=='x-student-id' and str(h['value'])=='23120252' for h in headers)
    stats=data['run']['stats']
    report['remote_'+name]={'requests':stats['requests']['total'],'assertions':stats['assertions']['total'],'failed':stats['assertions']['failed'],'header_verified':good,'executions':len(executions)}
local=root/'test-execution/g4/evidence/local-newman-screenshot/20261203-142317/official.json'
data=json.loads(local.read_text(encoding='utf-8-sig'))
report['local_core']={'stats':data['run']['stats'],'timings':data['run'].get('timings',{})}
(out/'academic-content-check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(report,ensure_ascii=False))
