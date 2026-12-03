"""Render the main Markdown report and generate its linked table of contents."""
from pathlib import Path
import html,re,json,hashlib,sys
from xml.sax.saxutils import escape
from reportlab.platypus.tableofcontents import TableOfContents
from collections import Counter
from reportlab import rl_config
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,PageBreak,Image,Table,TableStyle
import pymupdf as fitz
import openpyxl
sys.stdout.reconfigure(encoding='utf-8')
rl_config.useA85=False
ROOT=Path(__file__).resolve().parents[2]
SOURCE=ROOT/'report/23120252_HW06_API_Testing_Report.md'
PDF=SOURCE.with_suffix('.pdf')
BUILD=ROOT/'report/latex/complete-build'
BUILD.mkdir(exist_ok=True)
windows_fonts = Path('C:/Windows/Fonts')
if (windows_fonts / 'times.ttf').is_file():
    font_dir = windows_fonts
    serif = ['times.ttf', 'timesbd.ttf', 'timesi.ttf', 'timesbi.ttf']
    mono = 'consola.ttf'
    font_family = 'Times New Roman'
else:
    font_dir = Path('/usr/share/fonts/truetype/liberation')
    serif = [f'LiberationSerif-{style}.ttf' for style in ('Regular', 'Bold', 'Italic', 'BoldItalic')]
    mono = 'LiberationMono-Regular.ttf'
    font_family = 'Liberation Serif'
for name, file in zip(('Times', 'Times-Bold', 'Times-Italic', 'Times-BoldItalic', 'Code'), [*serif, mono]):
    pdfmetrics.registerFont(TTFont(name, str(font_dir / file)))
pdfmetrics.registerFontFamily('Times',normal='Times',bold='Times-Bold',italic='Times-Italic',boldItalic='Times-BoldItalic')
BLUE=HexColor('#0055A5'); DARK=HexColor('#003A70')
BODY=ParagraphStyle('body',fontName='Times',fontSize=12,leading=13.8,spaceAfter=8,splitLongWords=True)
HEAD=ParagraphStyle('chapter',parent=BODY,fontName='Times-Bold',fontSize=18,leading=21,spaceBefore=18,spaceAfter=12,textColor=BLUE,keepWithNext=True)
SUB=ParagraphStyle('section',parent=BODY,fontName='Times-Bold',fontSize=14,leading=17,spaceBefore=6,spaceAfter=8,textColor=DARK,keepWithNext=True)
CELL=ParagraphStyle('cell',parent=BODY,spaceAfter=0)
CAPTION=ParagraphStyle('caption',parent=BODY,fontName='Times-Italic',alignment=1,spaceBefore=5,spaceAfter=10)
CODE=ParagraphStyle('code',parent=BODY,fontName='Code',spaceAfter=0,backColor=HexColor('#f2f5f8'),leftIndent=6,rightIndent=6)
WIDTH=A4[0]-4.4*cm-12
def inline(s):
    s=html.escape(s)
    s=re.sub(r'\[([^\]]+)\]\((https?://[^)]+)\)',lambda m:f'<link href="{m[2]}" color="#0055A5">{m[1]}</link>',s)
    s=re.sub(r'`([^`]+)`',r'\1',s)
    return re.sub(r'\*\*([^*]+)\*\*',r'<b>\1</b>',s)
def table(rows):
    cells=[[x.strip() for x in row.strip().strip('|').split('|')] for row in rows]
    cells=[cells[0]]+cells[2:]
    n=len(cells[0]);assert all(len(r)==n for r in cells),cells
    widths={2:[.28,.72],3:[.26,.47,.27],5:[.40,.15,.15,.15,.15],6:[.22,.156,.156,.156,.156,.156],7:[.17,.105,.105,.20,.16,.15,.11]}.get(n,[1/n]*n)
    if cells[0][0]=='Nội dung':widths=[.85,.15]
    if cells[0][0]=='Mã':widths=[.09,.91]
    if cells[0][0]=='Test case':widths=[.24,.53,.23]
    if cells[0][0]=='Bug / Issue':widths=[.25,.36,.39]
    if cells[0][0].startswith('Suite'):widths=[.38,.17,.13,.13,.19]
    data=[[Paragraph(('<b>'+inline(x)+'</b>') if i==0 else inline(x),CELL) for x in row] for i,row in enumerate(cells)]
    t=Table(data,colWidths=[WIDTH*w for w in widths],hAlign='LEFT',repeatRows=1)
    t.setStyle(TableStyle([('VALIGN',(0,0),(-1,-1),'TOP'),('BACKGROUND',(0,0),(-1,0),HexColor('#E8EFF7')),('LINEBELOW',(0,0),(-1,0),.8,BLUE),('GRID',(0,0),(-1,-1),.35,HexColor('#AAB7C4')),('LEFTPADDING',(0,0),(-1,-1),5),('RIGHTPADDING',(0,0),(-1,-1),5),('TOPPADDING',(0,0),(-1,-1),4),('BOTTOMPADDING',(0,0),(-1,-1),4)]))
    return [t,Spacer(1,10)]
TOC_TITLE = ParagraphStyle('toc-title', parent=HEAD, spaceAfter=22)
TOC_CHAPTER = ParagraphStyle('toc-chapter', parent=BODY, fontName='Times-Bold',
                             textColor=DARK, spaceBefore=7, spaceAfter=4)

class Report(SimpleDocTemplate):
    def afterFlowable(self, flowable):
        if not isinstance(flowable, Paragraph) or flowable.style is not HEAD:
            return
        title = flowable.getPlainText()
        key = 'ch-' + hashlib.sha256(title.encode()).hexdigest()[:12]
        self.canv.bookmarkHorizontalAbsolute(key, self.frame._y + flowable.height + 12)
        self.canv.addOutlineEntry(title, key, 0, False)
        self.notify('TOCEntry', (0, escape(title), self.page, key))

def furniture(canvas,doc):
    if doc.page==1:return
    canvas.saveState();canvas.setFillColor(DARK);canvas.setFont('Times',10)
    canvas.drawString(2.2*cm,A4[1]-1.3*cm,'HW06 – AI-Assisted API Testing')
    canvas.drawRightString(A4[0]-2.2*cm,A4[1]-1.3*cm,'Nguyễn Phúc Hậu • 23120252')
    canvas.setStrokeColor(BLUE);canvas.line(2.2*cm,A4[1]-1.5*cm,A4[0]-2.2*cm,A4[1]-1.5*cm)
    canvas.drawCentredString(A4[0]/2,1.1*cm,str(doc.page));canvas.restoreState()
def cover(segment):
    story=[Spacer(1,18)]
    center=ParagraphStyle('cover',parent=BODY,alignment=1)
    school=ParagraphStyle('school',parent=center,fontName='Times-Bold',fontSize=15,leading=19,spaceAfter=7)
    title=ParagraphStyle('title',parent=center,fontName='Times-Bold',fontSize=22,leading=28,textColor=BLUE,spaceAfter=16)
    for line in segment.splitlines():
        if not line.strip() or line.startswith('<!--'):continue
        if line.startswith('!['):
            path=re.search(r'\]\((.+)\)',line)[1]
            im=Image(str(SOURCE.parent/path));ow,oh=im.imageWidth,im.imageHeight
            im.drawWidth=6.8*cm;im.drawHeight=oh/ow*im.drawWidth
            story.extend([Spacer(1,14),im,Spacer(1,28)])
        elif line.startswith('# HW06'):story.append(Paragraph(inline(line[2:]),title))
        elif line.startswith('#'):
            body=re.sub(r'^#+ ','',line);story.append(Paragraph(inline(body),school))
            if body=='BÁO CÁO BÀI TẬP CÁ NHÂN':story.append(Spacer(1,32))
        else:
            if line.startswith('TP.'):story.append(Spacer(1,35))
            story.append(Paragraph(inline(line),center))
    return story
def render(segment):
    story=[];lines=segment.strip().splitlines();i=0;code=False;paragraph=[]
    def flush():
        if paragraph:story.append(Paragraph(inline(' '.join(paragraph)),BODY));paragraph.clear()
    while i<len(lines):
        line=lines[i];i+=1
        if line.startswith('```'):
            flush();code=not code
            if not code:story.append(Spacer(1,10))
            continue
        if code:story.append(Paragraph(html.escape(line).replace(' ','&#160;'),CODE));continue
        if not line.strip():flush();continue
        if line.startswith('<!--'):continue
        if line.startswith('|'):
            flush();rows=[line]
            while i<len(lines) and lines[i].startswith('|'):rows.append(lines[i]);i+=1
            story.extend(table(rows));continue
        if line.startswith('#'):
            flush();level=len(line)-len(line.lstrip('#'));story.append(Paragraph(inline(line[level:].strip()),HEAD if level==1 else SUB));continue
        m=re.match(r'!\[(.*?)\]\((.*?)\)',line)
        if m:
            flush();p=(SOURCE.parent/m[2]).resolve();assert p.is_file(),p
            im=Image(str(p));ow,oh=im.imageWidth,im.imageHeight
            im.drawWidth = min(WIDTH, 335 * ow / oh); im.drawHeight = oh / ow * im.drawWidth
            story.extend([im,Paragraph(inline(m[1]),CAPTION)]);continue
        paragraph.append(line)
    flush();return story
text = SOURCE.read_text(encoding='utf-8')
cover_text, rest = text.split('<!-- AUTO TOC -->', 1)
intro, *chapters = re.split(r'(?m)(?=^# (?:Chương \d+|Phụ lục|Tài liệu tham khảo))', rest)
toc = TableOfContents()
toc.levelStyles = [TOC_CHAPTER]
toc.dotsMinLevel = 0
story = cover(cover_text) + [PageBreak(), Paragraph('Mục lục', TOC_TITLE), toc, Spacer(1, 24)]
story.extend(render(intro))
story.append(PageBreak())
for chapter in chapters:
    story.extend(render(chapter))
doc=Report(str(PDF),pagesize=A4,leftMargin=2.2*cm,rightMargin=2.2*cm,topMargin=2*cm,bottomMargin=2*cm,title='HW06 – AI-ASSISTED API TESTING',author='Nguyễn Phúc Hậu – 23120252')
doc.multiBuild(story, onFirstPage=furniture, onLaterPages=furniture)
pdf=fitz.open(PDF)
ledger=json.loads((ROOT/'test-execution/g4/evidence/unified_execution_ledger.json').read_text(encoding='utf-8-sig'))
counts=dict(Counter(r['final_execution_status'] for r in ledger['records']))
assert counts=={'PASS':57,'FAIL':16,'EXPLORATORY OBSERVATION':45,'DUPLICATE/CROSS-MAPPED':2,'BLOCKED':1}
wb=openpyxl.load_workbook(ROOT/'test-cases/23120252_HW06_Test_Case_Consolidation.xlsx',read_only=True,data_only=True)
ws={str(r[0]):r[1] for r in wb['G4 Final Execution'].values if r[0]}
for k,v in counts.items():assert int(ws[k])==v,(k,ws[k],v)
wb.close()
check={'pages':len(pdf),'toc_entries':len(pdf.get_toc()),'font':font_family,'body_size_pt':12,'leading_pt':13.8,'ledger_counts':counts,'workbook_matches':True,'md_sha256':hashlib.sha256(SOURCE.read_bytes()).hexdigest(),'pdf_sha256':hashlib.sha256(PDF.read_bytes()).hexdigest()}
(BUILD/'academic-validation.json').write_text(json.dumps(check,indent=2),encoding='utf-8')
print(json.dumps(check,ensure_ascii=False))
assert len(pdf) < 50, 'Report must stay under 50 pages.'
assert len(pdf.get_toc()) == len(chapters), 'Missing chapter link in the PDF outline.'
