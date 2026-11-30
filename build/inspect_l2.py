import docx, re, sys
sys.stdout.reconfigure(encoding='utf-8')
d = docx.Document("Practice Exam/XSIAM_Analyst_Landscape_Side_by_Side.docx")
body = d.element.body
ch = list(body.iterchildren())


def s(el):
    from lxml import etree
    x = etree.tostring(el, pretty_print=True).decode()
    return re.sub(r'\s+xmlns:\w+="[^"]+"', '', x)


for i in (0, 1, 2, 3, 4, 5, 7):
    print("=== child", i)
    print(s(ch[i])[:3500])
print("=== TABLE 6 (Q1)")
print(s(ch[6])[:14000])
