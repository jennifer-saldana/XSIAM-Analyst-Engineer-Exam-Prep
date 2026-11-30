import docx,re
d=docx.Document("Practice Exam/XSIAM_Analyst_Landscape_Side_by_Side.docx")
for ti in (34,6,14):
    t=d.tables[ti]
    c=t.rows[0].cells
    print("=== table",ti+1)
    for p in c[0].paragraphs: print("L|",p.style.name,"|",p.text[:200], "| DRAWING" if p._p.xpath('.//w:drawing') else "")
    for p in c[1].paragraphs: print("R|",p.style.name,"|",p.text[:260])
print(d.tables[6].rows[0].cells[0]._tc.xml[:3000])
q=docx.Document("Practice Exam/XSIAM Analyst Exam Practice Exam Questions.docx")
ps=q.paragraphs
for i,p in enumerate(ps):
    if p.text.startswith(('35. ','Match each incident','Factor','A) Correlation','1. Multi-source','36. SCENARIO','7. Based','Mechanism')) or p._p.xpath('.//w:drawing'):
        print(i,repr(p.text[:60]),p.style.name,p._p.xpath('./w:pPr')[0].xml[:900] if p._p.xpath('./w:pPr') else '', 'DRAW' if p._p.xpath('.//w:drawing') else '')
