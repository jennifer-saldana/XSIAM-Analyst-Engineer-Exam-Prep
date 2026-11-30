import docx,re
q=docx.Document("Practice Exam/XSIAM Analyst Exam Practice Exam Questions.docx")
ps=q.paragraphs
def s(p):
    x=p._p.xml
    x=re.sub(r'xmlns:\w+="[^"]+"\s*','',x)
    return x
for i in (183,184,185,186,190,191):
    print(i, repr(ps[i].text)); print(re.sub(r'<w:rPr>.*?</w:rPr>','',s(ps[i]),flags=re.S)[:700]); print()
for i,p in enumerate(ps):
    if p.text.startswith('36. SCENARIO') or p.text.startswith('SCENARIO'):
        print(i,p.text)
j=[i for i,p in enumerate(ps) if p.text.startswith('SCENARIO')]
print(j)
for i in j[:1]:
    for k in range(i-1,i+3): print(k,repr(ps[k].text[:50]), re.sub(r'<w:rPr>.*?</w:rPr>','',s(ps[k]),flags=re.S)[:500])
