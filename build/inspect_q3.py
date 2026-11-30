import docx, re, sys
from lxml import etree
sys.stdout.reconfigure(encoding='utf-8')
q = docx.Document(r"Practice Exam/XSIAM Analyst Exam Practice Exam Questions.docx")
ps = q.paragraphs


def clean(el):
    return re.sub(r'\s+xmlns:\w+="[^"]+"', '', etree.tostring(el, pretty_print=True).decode())


body = q.element.body
kids = list(body.iterchildren())
print("children:", len(kids), [k.tag.split('}')[1] for k in kids[:5]], kids[-1].tag.split('}')[1])
for i in (0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10):
    print("=== para", i)
    print(clean(ps[i]._p)[:1600])
# any highlighted runs?
hl = 0
for p in ps:
    for r in p.runs:
        if r.font.highlight_color is not None:
            hl += 1
print("highlighted runs:", hl)
# how are multi-line questions (with * bullets) built
for i, p in enumerate(ps):
    if p.text.startswith('* An unpatched'):
        print("=== bullet para", i)
        print(clean(p._p)[:1500])
        break
# empty paragraphs count & where
print("empty paras:", sum(1 for p in ps if not p.text.strip()))
print([i for i, p in enumerate(ps) if not p.text.strip()][:20])
# first 12 text
for i in range(0, 14):
    print(i, repr(ps[i].text[:100]), ps[i].style.name)
