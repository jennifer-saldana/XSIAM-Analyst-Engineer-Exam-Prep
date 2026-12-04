"""Builds the landscape side-by-side answer document for the Datasheet practice exam.

Uses the existing Hard landscape document as a template (styles, header/footer, page setup, table layout),
then rebuilds every table from the parsed Datasheet exam (build/ds_parsed.json, made by build/parse_ds.py)
and the per-choice rationales in build/ds_reasons.py.
"""
import copy
import json
import os
import sys
from xml.sax.saxutils import escape

from docx import Document
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls, qn

ROOT = r'c:\Users\JenniferSaldana\.claude\XSIAM Analyst'
sys.path.insert(0, os.path.join(ROOT, 'build'))
from ds_reasons import R, FLAGS, L, BY_OBJ  # noqa: E402

TEMPLATE = os.path.join(ROOT, 'Practice Exam', 'claude_exams', 'XSIAM_Analyst_Hard_Landscape_Side_by_Side.docx')
PARSED = os.path.join(ROOT, 'build', 'ds_parsed.json')
OUT = os.path.join(ROOT, 'Practice Exam', 'claude_exams', 'XSIAM_Analyst_Datasheet_Landscape_Side_by_Side.docx')

NS = nsdecls('w', 'r')
SPACING = '<w:keepLines w:val="0"/><w:spacing w:before="0" w:after="{a}" w:line="254" w:lineRule="auto"/><w:ind w:left="0" w:right="0" w:firstLine="0"/>'
LINK_OVERRIDE = {62: ['empty', 'xql']}
FLAG_COLOR, OK_COLOR, MUTED = 'B45309', '166B41', '5A6875'


def run(text, sz, bold=False, color=None, underline=False):
    rpr = ('<w:b/>' if bold else '') + (f'<w:color w:val="{color}"/>' if color else '') + \
          ('<w:u w:val="single"/>' if underline else '') + f'<w:sz w:val="{sz}"/><w:szCs w:val="{sz}"/>'
    return f'<w:r><w:rPr>{rpr}</w:rPr><w:t xml:space="preserve">{escape(text)}</w:t></w:r>'


def para(style, runs, after=28, extra=''):
    return parse_xml(f'<w:p {NS}><w:pPr><w:pStyle w:val="{style}"/>{extra}'
                     f'{SPACING.format(a=after)}</w:pPr>{"".join(runs)}</w:p>')


def label(text):
    return parse_xml(f'<w:p {NS}><w:pPr><w:pStyle w:val="StudyCellLabel"/></w:pPr>'
                     f'<w:r><w:t xml:space="preserve">{escape(text)}</w:t></w:r></w:p>')


def match_reasons(q):
    """Map each option letter to its rationale; every option must match exactly one unused key."""
    keys = R[q['n']]
    used, out = set(), {}
    # wrong options first so a broad key is not consumed by the correct option; correct ones may fall back to q['why']
    order = sorted(q['opts'], key=lambda x: x in q['ans'])
    for L_ in order:
        tx = q['opts'][L_]
        hits = [k for k in keys if k in tx and k not in used]
        if hits:
            k = max(hits, key=len)
            used.add(k)
            out[L_] = keys[k]
        else:
            assert L_ in q['ans'], f"Q{q['n']} wrong option {L_} '{tx}' has no rationale key"
            out[L_] = q['why']
    return out


def build():
    data = json.load(open(PARSED, encoding='utf-8'))
    doc = Document(TEMPLATE)
    body = doc.element.body
    proto = copy.deepcopy(doc.tables[0]._tbl)
    spacer = copy.deepcopy(body.findall(qn('w:p'))[6])  # tiny spacer paragraph between tables
    paras = body.findall(qn('w:p'))

    # keep Title (0) and the Heading 1 (5); rewrite the intro lines; drop all tables and spacers
    title, sub, how, review, scope, h1 = paras[:6]
    for el in list(body):
        if el.tag in (qn('w:tbl'),) or (el.tag == qn('w:p') and el not in (title, sub, how, review, scope, h1)):
            body.remove(el)

    def set_text(p, texts):
        runs_ = p.findall(qn('w:r'))
        for r_, t_ in zip(runs_, texts):
            r_.find(qn('w:t')).text = t_

    flagged = len(FLAGS)
    set_text(title, ['Cortex XSIAM Analyst'])
    set_text(sub, ['100 datasheet-aligned practice questions \u2022 Landscape side-by-side answer tables'])
    set_text(how, ['How to use: ', 'Each table pairs a question and its answer choices (left) with the best answer, '
                   'a rationale for every choice, and Palo Alto Networks documentation links (right).'])
    set_text(review, [f'Review assessment: {100 - flagged} supported/inferred \u2022 {flagged} ambiguous/verify \u2022 0 disputed/flawed.'])
    set_text(scope, ['Questions are weighted to the August 2025 XSIAM Analyst datasheet: Alerting and Detection 19, '
                     'Incident Handling 20, Automation and Playbooks 15, XQL 14, Endpoint Security 12, Threat Intel and ASM 20. '
                     'They are study aids, not official exam items. Items flagged AMBIGUOUS depend on wording or tenant '
                     'configuration; confirm them in the documentation.'])
    set_text(h1, ['Datasheet practice exam \u2022 questions and side-by-side answer key'])

    sect = body.find(qn('w:sectPr'))
    rel_cache = {}

    def hyperlink(label_, url):
        if url not in rel_cache:
            rel_cache[url] = doc.part.relate_to(url, RT.HYPERLINK, is_external=True)
        return (f'<w:hyperlink r:id="{rel_cache[url]}"><w:r><w:rPr><w:color w:val="1E5799"/><w:u w:val="single"/>'
                f'<w:sz w:val="16"/><w:szCs w:val="16"/></w:rPr><w:t xml:space="preserve">{escape(label_)}</w:t></w:r></w:hyperlink>')

    for q in data:
        n = q['n']
        why = match_reasons(q)
        letters = [x.upper() for x in q['ans']]
        flag = FLAGS.get(n)
        tbl = copy.deepcopy(proto)
        left, right = tbl.findall('.//' + qn('w:tc'))
        for tc in (left, right):
            for p in tc.findall(qn('w:p')):
                tc.remove(p)

        # ---- left cell: question + choices
        left.append(label(f'Question {n:03d}  \u2022  Domain {q["dom"]}  \u2022  Objective {q["obj"]}'))
        lines = q['text'].split('\n')
        left.append(para('StudyQ', [run(lines[0], 19)], extra='<w:keepNext/>'))
        for extra in lines[1:]:
            left.append(para('StudyChoice', [run(extra, 17)]))
        for L_, tx in q['opts'].items():
            left.append(para('StudyChoice', [run(f'{L_.upper()}.  ', 17, bold=True), run(tx, 17)]))

        # ---- right cell: answer key
        right.append(label(f'Answer key  {n:03d}'))
        best = ', '.join(f'{x.upper()}. {q["opts"][x]}' for x in q['ans'])
        status = ('  |  AMBIGUOUS / VERIFY', FLAG_COLOR) if flag else ('  |  SUPPORTED / INFERRED', OK_COLOR)
        right.append(para('StudyKey', [run('Best answer: ', 17, True), run(best, 17, True),
                                        run(status[0], 17, True, status[1])], after=40))
        right.append(para('StudyKey', [run('Why: ', 17, True), run(q['why'], 17)], after=40))
        for L_ in q['opts']:
            ok = L_ in q['ans']
            right.append(para('StudyOption', [
                run(f'{L_.upper()}.  ', 17, True),
                run('BEST \u2014 ' if ok else 'NOT BEST \u2014 ', 17, True, OK_COLOR if ok else MUTED),
                run(('Correct: ' if ok else '') + why[L_], 17)]))
        if flag:
            right.append(para('StudyFootnote', [run('Verify: ', 16, True, FLAG_COLOR), run(flag, 16)]))
        right.append(para('StudyFootnote', [
            run('Documentation comparison: ', 16, True),
            run('The links point to the relevant Palo Alto Networks documentation area; the choice among scenario '
                'alternatives remains an analyst interpretation where the docs do not reproduce this exact question.', 16)]))
        keys = LINK_OVERRIDE.get(n, BY_OBJ[q['obj']])
        links = [hyperlink(*L[k]) for k in keys]
        sep = run('  \u2022  ', 16)
        right.append(para('StudyFootnote', [run('Official references: ', 16, True), sep.join(links)]))

        sect.addprevious(tbl)
        sect.addprevious(copy.deepcopy(spacer))

    # header / footer text
    for part in (doc.sections[0].header, doc.sections[0].footer):
        for p in part.paragraphs:
            for r_ in p.runs:
                r_.text = r_.text.replace('ANALYST HARD PRACTICE EXAM', 'ANALYST DATASHEET PRACTICE EXAM') \
                                 .replace('HARD PRACTICE EXAM ANSWER KEY', 'DATASHEET PRACTICE EXAM ANSWER KEY')
    doc.save(OUT)
    print('saved', OUT, len(data), 'questions,', len(rel_cache), 'distinct links')


if __name__ == '__main__':
    build()
