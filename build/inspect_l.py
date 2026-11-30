import docx, re, sys
sys.stdout.reconfigure(encoding='utf-8')
d = docx.Document("Practice Exam/XSIAM_Analyst_Landscape_Side_by_Side.docx")


def s(x):
    x = x.xml if hasattr(x, 'xml') else x
    return re.sub(r'xmlns:\w+="[^"]+"\s*', '', x)


sec = d.sections[0]
print(sec.page_width, sec.page_height, sec.orientation, sec.left_margin, sec.right_margin, sec.top_margin, sec.bottom_margin, sec.header_distance, sec.footer_distance)
print(s(sec._sectPr))
print("---- body order")
body = d.element.body
for i, ch in enumerate(body.iterchildren()):
    tag = ch.tag.split('}')[1]
    txt = ''.join(ch.itertext())[:80]
    if i < 14 or i > 125:
        print(i, tag, repr(txt))
print("---- paragraphs 0-6")
for i in range(0, 8):
    print(i, s(d.paragraphs[i])[:1500])
    print()
