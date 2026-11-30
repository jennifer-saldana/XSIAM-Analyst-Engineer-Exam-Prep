import docx, re, sys
sys.stdout.reconfigure(encoding='utf-8')
d = docx.Document("Practice Exam/XSIAM_Analyst_Landscape_Side_by_Side.docx")
for ti in (4, 6, 101, 108):
    t = d.tables[ti]
    print("=== table", ti + 1)
    c = t.rows[0].cells
    for p in c[0].paragraphs:
        print("L|", p.style.name, "|", p.text[:300])
    for p in c[1].paragraphs:
        print("R|", p.style.name, "|", p.text[:400])
print("=== header/footer")
s = d.sections[0]
for p in s.header.paragraphs: print("H|", p.text)
for p in s.footer.paragraphs: print("F|", p.text)
print("=== tail paragraphs")
for p in d.paragraphs[-22:]:
    print(p.style.name, "|", p.text[:600])
print("=== styles")
for st in d.styles:
    if st.name.startswith('Study') or st.name in ('Title', 'Heading 1', 'Heading 2', 'Normal'):
        print(st.name, st.font.name, st.font.size, st.font.color.rgb if st.font.color and st.font.color.type else None)
