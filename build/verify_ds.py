import json
import sys
sys.path.insert(0, r'c:\Users\JenniferSaldana\.claude\XSIAM Analyst\build')
from ds_reasons import R, FLAGS, L, BY_OBJ
from docx import Document

data = json.load(open(r'c:\Users\JenniferSaldana\.claude\XSIAM Analyst\build\ds_parsed.json', encoding='utf-8'))
problems = 0
for q in data:
    keys = R[q['n']]
    # each key should hit exactly one option
    for k in keys:
        hits = [L_ for L_, t in q['opts'].items() if k in t]
        if len(hits) != 1:
            problems += 1
            print(f"Q{q['n']} key {k!r} hits {hits}")
    # each wrong option must have a key
    for L_, t in q['opts'].items():
        if L_ not in q['ans'] and not any(k in t for k in keys):
            problems += 1
            print(f"Q{q['n']} wrong option {L_} has no key")
    if q['obj'] not in BY_OBJ:
        problems += 1
        print('no links for', q['obj'])
    # answer-count sanity: "Choose two" must have 2 answers
    two = 'Choose two' in q['text']
    if two != (len(q['ans']) == 2):
        problems += 1
        print(f"Q{q['n']} choose-two mismatch", q['ans'])
print('problems:', problems)

out = r'c:\Users\JenniferSaldana\.claude\XSIAM Analyst\Practice Exam\claude_exams\XSIAM_Analyst_Datasheet_Landscape_Side_by_Side.docx'
d = Document(out)
print('tables', len(d.tables), 'orientation', d.sections[0].orientation)
for ti in (0, 65, 86, 99):
    t = d.tables[ti]
    print('=' * 30, 'table', ti)
    for c in t.rows[0].cells:
        for p in c.paragraphs:
            print(' ', p.text[:230])
print('header:', d.sections[0].header.paragraphs[0].text)
print('footer:', d.sections[0].footer.paragraphs[0].text)
for p in d.paragraphs[:6]:
    print('P:', p.text[:200])
