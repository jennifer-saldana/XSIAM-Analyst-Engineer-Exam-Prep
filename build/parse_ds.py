"""Parse the datasheet practice exam .docx into structured JSON (questions, options, key)."""
import json
import re
import sys
from docx import Document

SRC = r'c:\Users\JenniferSaldana\.claude\XSIAM Analyst\Practice Exam\claude_exams\XSIAM Analyst Datasheet Practice Exam Questions.docx'
OUT = r'c:\Users\JenniferSaldana\.claude\XSIAM Analyst\build\ds_parsed.json'

paras = [p.text for p in Document(SRC).paragraphs]
split = next(i for i, t in enumerate(paras) if t.strip() == 'Answer Key')
qpart, kpart = paras[:split], paras[split + 1:]

qs = {}
cur = None
for t in qpart:
    m = re.match(r'^(\d+)\. (.*)$', t)
    o = re.match(r'^\s+([a-h])\. (.*)$', t)
    if o and cur:
        qs[cur]['opts'][o.group(1)] = o.group(2)
    elif m and int(m.group(1)) == (cur or 0) + 1:
        cur = int(m.group(1))
        qs[cur] = {'n': cur, 'text': m.group(2), 'opts': {}}
    elif cur and t.strip() and not qs[cur]['opts']:
        qs[cur]['text'] += '\n' + t

for t in kpart:
    m = re.match(r'^(\d+)\. ([a-h](?:, [a-h])*)\s+\[Domain (\d) \| ([\d.]+)\]\s+(.*)$', t)
    if m:
        n = int(m.group(1))
        qs[n].update(ans=m.group(2).split(', '), dom=int(m.group(3)), obj=m.group(4), why=m.group(5))

data = [qs[k] for k in sorted(qs)]
assert len(data) == 100 and all('ans' in q for q in data), (len(data), [q['n'] for q in data if 'ans' not in q])
json.dump(data, open(OUT, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)

# compact text dump for review
with open(OUT.replace('.json', '.txt'), 'w', encoding='utf-8') as f:
    for q in data:
        f.write(f"#{q['n']} D{q['dom']} {q['obj']} ANS={','.join(q['ans'])}\n{q['text']}\n")
        for L, tx in q['opts'].items():
            f.write(f"  {L}{'*' if L in q['ans'] else ' '} {tx}\n")
        f.write(f"  WHY: {q['why']}\n")
print(len(data), 'questions parsed')
