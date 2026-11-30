import docx, sys
sys.stdout.reconfigure(encoding='utf-8')
d = docx.Document("Practice Exam/XSIAM_Analyst_Landscape_Side_by_Side.docx")
for r in d.part.rels.values():
    if 'hyperlink' in r.reltype:
        print(r.rId, r.target_ref)
import re
# footer xml
from lxml import etree
f = d.sections[0].footer
print(re.sub(r'\s+xmlns:\w+="[^"]+"', '', etree.tostring(f._element, pretty_print=True).decode()))
h = d.sections[0].header
print(re.sub(r'\s+xmlns:\w+="[^"]+"', '', etree.tostring(h._element, pretty_print=True).decode()))
# the heading para XML for last sections + ref link paragraphs
body = d.element.body
for i, ch in enumerate(list(body.iterchildren())[228:236], 228):
    print(i, re.sub(r'\s+xmlns:\w+="[^"]+"', '', etree.tostring(ch, pretty_print=True).decode())[:1800])
# table-level: check Q table where status color differs
for ti in (6, 4):
    t = d.tables[ti]
    for p in t.rows[0].cells[1].paragraphs[:2]:
        for r in p.runs:
            print(ti, repr(r.text[:40]), r.font.color.rgb if r.font.color and r.font.color.type else None)
