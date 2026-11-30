import docx, re, sys
sys.stdout.reconfigure(encoding='utf-8')
q = docx.Document("Practice Exam/XSIAM Analyst Exam Practice Exam Questions.docx")
ps = q.paragraphs


def s(p):
    x = p._p.xml
    x = re.sub(r'xmlns:\w+="[^"]+"\s*', '', x)
    return x


for i in (0, 1, 2, 3, 4, 5, 6, 7, 15, 16, 183):
    print(i, repr(ps[i].text[:60]))
    print(s(ps[i])[:1800])
    print()
sec = q.sections[0]
print(sec.page_width, sec.page_height, sec.orientation, sec.left_margin, sec.top_margin, sec.right_margin, sec.bottom_margin)
print([st.name for st in q.styles if st.type == 1][:30])
print(q.styles['Normal'].font.name, q.styles['Normal'].font.size)
for i, p in enumerate(ps):
    if p._p.xpath('.//w:drawing'):
        print("DRAWING at", i, repr(p.text[:60]))
print(len(ps))
for i, p in enumerate(ps[520:700], 520):
    print(i, repr(p.text[:130]))
