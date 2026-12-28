"""Where can readers apply what they're learning? Usage: python3 tools/practice.py [slug...]
Counts prediction cards, quizzes and exercises per chapter, and by h2 section. With slugs, prints each question."""
import re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent / 'docs'
js = (root / 'assets/book.js').read_text()
order = [s for s, p in re.findall(r"\{ slug: '([^']+)', part: (-?\d+)", js) if p != '-1']
KIND = [('P', r'<div class="predict\b'), ('Q', r'<div class="quiz\b'), ('E', r'<div class="py exercise\b|<div class="py[^"]*\bexercise\b'), ('r', r'<div class="py"')]
text = lambda h: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', h)).strip()
slugs = sys.argv[1:] or order
for slug in slugs:
    s = (root / f'chapters/{slug}.html').read_text()
    parts = re.split(r'(?=<h2)', s)
    tot = {k: 0 for k, _ in KIND}; rows = []
    for i, part in enumerate(parts):
        c = {k: len(re.findall(r, part)) for k, r in KIND}
        for k in c: tot[k] += c[k]
        m = re.match(r'<h2[^>]*>(.*?)</h2>', part, re.S)
        rows.append((text(m[1]) if m else '(opener)', c, len(text(part).split())))
    print(f"\n{slug}: {tot['P']} predict, {tot['Q']} quiz, {tot['E']} exercise, {tot['r']} run-only")
    for n, c, w in rows:
        print(f"   {'P'*c['P']+'Q'*c['Q']+'E'*c['E'] or '-':6} {n} ({w} words)")
    if sys.argv[1:]:
        for m in re.finditer(r'<div class="(predict|quiz)\b.*?(?=<div class="(?:reveal|opts)|<button)', s, re.S): print('     ', m[1], text(m[0])[:220])
