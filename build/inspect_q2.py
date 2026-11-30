import docx, re, sys
from lxml import etree
sys.stdout.reconfigure(encoding='utf-8')
q = docx.Document("Practice Exam/XSIAM Analyst Exam Practice Exam Questions.docx")
ps = q.paragraphs


def s(el):
    x = etree.tostring(el, pretty_print=True).decode()
    x = re.sub(r'\s+xmlns:\w+="[^"]+"', '', x)
    x = re.sub(r'<w:rPr>.*?</w:rPr>', '<rPr/>', x, flags=re.S)
    return x


keys = ('Match each incident', 'Factor', 'A) Correlation', '1. Multi-source', 'SCENARIO', 'A security analyst has been assigned a ticket from the help desk stating that users are experiencing errors when attempting to open files on a specific network share. These errors state that the file format cannot be opened. IT has verified that the file server is online and functioning, but that all files have unusual', 'A security analyst reviews two alerts', 'Alert A was', 'QUESTION STATEMENT', 'Which forensics', '* An unpatched', 'Response:')
seen = 0
for i, p in enumerate(ps):
    if any(p.text.startswith(k) for k in keys) and seen < 14:
        seen += 1
        print("###", i, repr(p.text[:70]))
        pPr = p._p.find('{http://schemas.openxmlformats.org/wordprocessingml/2006/main}pPr')
        print(s(pPr) if pPr is not None else 'no pPr')
# image paragraph
print("### IMAGE PARA 34")
print(s(ps[34]._p)[:3000])
print("### numbering")
num = q.part.numbering_part.element
print(re.sub(r'\s+xmlns:\w+="[^"]+"', '', etree.tostring(num, pretty_print=True).decode())[:6000])
