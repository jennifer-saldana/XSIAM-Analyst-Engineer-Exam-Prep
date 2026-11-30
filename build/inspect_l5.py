import docx, re, sys
from lxml import etree
sys.stdout.reconfigure(encoding='utf-8')


def clean(el):
    return re.sub(r'\s+xmlns:\w+="[^"]+"', '', etree.tostring(el, pretty_print=True).decode())


q = docx.Document("Practice Exam/XSIAM Analyst Exam Practice Exam Questions.docx")
st = q.styles.element
print(clean(st.find('{http://schemas.openxmlformats.org/wordprocessingml/2006/main}docDefaults')))
for s in q.styles:
    if s.name in ('Normal', 'List Paragraph'):
        print(clean(s.element))
print(clean(q.sections[0]._sectPr))

d = docx.Document("Practice Exam/XSIAM_Analyst_Landscape_Side_by_Side.docx")
t = d.tables[6]
print(clean(t._tbl.tblPr))
for s in d.styles:
    if s.name in ('Table Grid', 'Study Q', 'Study Choice', 'Study Key', 'Study Option', 'Study Footnote', 'Study Cell Label', 'Normal'):
        print(clean(s.element))
print(clean(d.styles.element.find('{http://schemas.openxmlformats.org/wordprocessingml/2006/main}docDefaults')))
c = t.rows[0].cells[0]
for p in c.paragraphs:
    print(p.style.name, bool(p._p.xpath('.//w:drawing')))
print(clean(c.paragraphs[2]._p)[:3000])
# also table with no left-image: check first table left cell tcPr borders
print(clean(d.tables[0].rows[0].cells[0]._tc.tcPr))
print(clean(d.tables[0].rows[0].cells[1]._tc.tcPr))
