"""Convert USER-GUIDE.md to user-guide.html (a standalone page, no outside files).

Handles only the Markdown the guide uses: # headings, paragraphs, - and 1. lists (nested by indent,
with indented continuation paragraphs), | tables, ---, **bold**, *italic*, `code`, [text](#anchor|url).
Anchors follow GitHub's rules, so links like (#whats-new) work the same here and on GitHub.
Stops with an error on a link to a missing heading, so the page is never published with a broken link.

Usage: python3 tools/md2html.py USER-GUIDE.md user-guide.html [dashboard-file]
       dashboard-file is what "Open the dashboard" links to (default world-dashboard.html).
"""
import html, re, sys

src, dst = sys.argv[1], sys.argv[2]
dash = sys.argv[3] if len(sys.argv) > 3 else 'world-dashboard.html'
lines = open(src, encoding='utf-8').read().replace('\r', '').split('\n')

def plain(s):
    s = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', s)
    return s.replace('**', '').replace('`', '').replace('*', '')

slug_count = {}
def slug(text):
    s = re.sub(r'[^\w\- ]', '', plain(text).lower()).strip().replace(' ', '-')
    n = slug_count.get(s, 0); slug_count[s] = n + 1
    return s if n == 0 else f'{s}-{n}'

def inline(s):
    codes = []
    def keep(m):
        codes.append(f'<code>{html.escape(m.group(1))}</code>'); return f'\x00{len(codes) - 1}\x00'
    s = re.sub(r'`([^`]+)`', keep, s)
    s = html.escape(s, quote=False)
    def link(m):
        text, url = m.group(1), m.group(2)
        if url.startswith('#'): links.append(url[1:])
        ext = '' if url.startswith('#') else ' rel="noopener"'
        return f'<a href="{html.escape(url)}"{ext}>{text}</a>'
    s = re.sub(r'\[([^\]]+)\]\(([^)\s]+)\)', link, s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'(?<![*\w])\*(?=\S)(.+?)(?<=\S)\*(?![*\w])', r'<em>\1</em>', s)
    return re.sub(r'\x00(\d+)\x00', lambda m: codes[int(m.group(1))], s)

links, out, toc = [], [], []
LIST_RE = re.compile(r'^(\s*)(- |(\d+)\. )(.*)$')
i, title = 0, None
while i < len(lines):
    l = lines[i]
    if not l.strip(): i += 1; continue
    h = re.match(r'^(#{1,6}) (.*)$', l)
    if h:
        level, text = len(h.group(1)), h.group(2)
        a = slug(text)
        if level == 1 and title is None:
            title = plain(text); out.append(f'<h1 id="{a}">{inline(text)}</h1>')
        else:
            out.append(f'<h{level} id="{a}">{inline(text)}</h{level}>')
            if level == 2: toc.append((a, inline(text)))
        i += 1; continue
    if re.match(r'^---+$', l.strip()):
        out.append('<hr>'); i += 1; continue
    if l.startswith('|'):
        rows = []
        while i < len(lines) and lines[i].startswith('|'):
            cells = [c.strip() for c in lines[i].strip().strip('|').split('|')]
            if not all(re.match(r'^:?-+:?$', c) for c in cells): rows.append(cells)
            i += 1
        head, body = rows[0], rows[1:]
        t = ['<div class="tablewrap"><table>', '<thead><tr>' + ''.join(f'<th>{inline(c)}</th>' for c in head) + '</tr></thead>', '<tbody>']
        t += ['<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in r) + '</tr>' for r in body]
        out.append('\n'.join(t + ['</tbody></table></div>'])); continue
    if LIST_RE.match(l):
        stack = []  # [indent, tag, li_open]
        while i < len(lines):
            x = lines[i]
            if not x.strip():
                nx = lines[i + 1] if i + 1 < len(lines) else ''
                if LIST_RE.match(nx) or (re.match(r'^\s+\S', nx) and not nx.lstrip().startswith('|')): i += 1; continue
                break
            m = LIST_RE.match(x)
            if m:
                ind, tag = len(m.group(1)), 'ol' if m.group(3) else 'ul'
                while stack and stack[-1][0] > ind:
                    out.append('</li>' if stack[-1][2] else ''); out.append(f'</{stack[-1][1]}>'); stack.pop()
                if stack and stack[-1][0] == ind:
                    if stack[-1][2]: out.append('</li>')
                    if stack[-1][1] != tag: out.append(f'</{stack[-1][1]}>'); stack.pop()
                if not stack or stack[-1][0] < ind:
                    start = f' start="{m.group(3)}"' if tag == 'ol' and m.group(3) != '1' else ''
                    out.append(f'<{tag}{start}>'); stack.append([ind, tag, False])
                out.append(f'<li>{inline(m.group(4))}'); stack[-1][2] = True
                i += 1
            elif re.match(r'^\s+\S', x):
                out.append(f'<p>{inline(x.strip())}</p>'); i += 1
            else: break
        while stack:
            if stack[-1][2]: out.append('</li>')
            out.append(f'</{stack[-1][1]}>'); stack.pop()
        continue
    if l.startswith('>') or l.startswith('```') or l.startswith('    '):
        sys.exit(f'Line {i + 1}: Markdown this converter does not handle: {l[:60]!r}')
    parts = [l.strip()]; i += 1
    while i < len(lines) and lines[i].strip() and not re.match(r'^(#|\||---|\s*(- |\d+\. ))', lines[i]):
        parts.append(lines[i].strip()); i += 1
    out.append(f'<p>{inline(" ".join(parts))}</p>')

ids = set(re.findall(r' id="([^"]+)"', '\n'.join(out)))
missing = sorted(set(links) - ids)
if missing: sys.exit('Links to missing headings: ' + ', '.join(missing))

# Contents list goes just before the first horizontal rule (the end of the introduction).
nav = '<nav class="toc" aria-label="Contents"><h2>Contents</h2><ul>' + ''.join(f'<li><a href="#{a}">{t}</a></li>' for a, t in toc) + '</ul></nav>'
body = '\n'.join(out)
body = body.replace('<hr>', nav + '\n<hr>', 1)

page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Dashboard User Guide</title>
<meta name="description" content="How to use the World Country Dashboard: a world map of World Bank country statistics.">
<style>
  /* Colors match world-dashboard.html. */
  :root {{
    --page: #f9f9f9; --surface: #ffffff; --ink: #191919; --ink-2: #666666; --grid: #e7e7e7; --axis: #c2c2c2;
    --accent-ink: #1757ac; --header: #0e3d7e; --header-ink: #ffffff; --header-ink-2: #cce3fd; --code-bg: #f0f2f5; --th-bg: #eaf3fe;
  }}
  @media (prefers-color-scheme: dark) {{
    :root:not([data-theme="light"]) {{
      --page: #0b0b0b; --surface: #191919; --ink: #efefef; --ink-2: #9c9c9c; --grid: #303030; --axis: #474747;
      --accent-ink: #84b9f3; --header: #10233d; --header-ink: #efefef; --header-ink-2: #9dc8f7; --code-bg: #262626; --th-bg: #10233d;
    }}
  }}
  :root[data-theme="dark"] {{
    --page: #0b0b0b; --surface: #191919; --ink: #efefef; --ink-2: #9c9c9c; --grid: #303030; --axis: #474747;
    --accent-ink: #84b9f3; --header: #10233d; --header-ink: #efefef; --header-ink-2: #9dc8f7; --code-bg: #262626; --th-bg: #10233d;
  }}
  * {{ box-sizing: border-box; }}
  html {{ scroll-padding-top: 12px; }}
  body {{ margin: 0; background: var(--page); color: var(--ink); font: 16px/1.6 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }}
  header.appbar {{ background: var(--header); color: var(--header-ink); }}
  header.appbar .inner {{ max-width: 820px; margin: 0 auto; padding: 10px 16px; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; }}
  header.appbar .name {{ font-weight: 700; font-size: 17px; }}
  header.appbar .tag {{ color: var(--header-ink-2); font-size: 13px; }}
  header.appbar a.hbtn {{ margin-left: auto; color: var(--header-ink); text-decoration: none; font-size: 14px; padding: 5px 12px; border-radius: 6px;
                          border: 1px solid color-mix(in srgb, var(--header-ink) 45%, transparent); }}
  header.appbar a.hbtn:hover {{ background: color-mix(in srgb, var(--header-ink) 12%, transparent); }}
  main {{ max-width: 820px; margin: 0 auto; padding: 8px 16px 48px; }}
  h1 {{ font-size: 30px; line-height: 1.25; margin: 24px 0 8px; }}
  h2 {{ font-size: 23px; line-height: 1.3; margin: 40px 0 8px; }}
  h3 {{ font-size: 18px; margin: 28px 0 6px; }}
  p, li {{ max-width: 72ch; }}
  li {{ margin: 4px 0; }}
  li > p {{ margin: 6px 0; }}
  a {{ color: var(--accent-ink); }}
  code {{ font: 0.88em ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; background: var(--code-bg); padding: 1px 5px; border-radius: 4px; overflow-wrap: anywhere; }}
  hr {{ border: 0; border-top: 1px solid var(--grid); margin: 32px 0; }}
  .tablewrap {{ overflow-x: auto; margin: 12px 0 16px; }}
  table {{ border-collapse: collapse; background: var(--surface); font-size: 15px; min-width: 100%; }}
  th, td {{ border: 1px solid var(--axis); padding: 7px 10px; text-align: left; vertical-align: top; }}
  th {{ background: var(--th-bg); }}
  nav.toc {{ background: var(--surface); border: 1px solid var(--grid); border-radius: 8px; padding: 4px 18px 10px; margin: 20px 0; }}
  nav.toc h2 {{ font-size: 16px; margin: 12px 0 4px; }}
  nav.toc ul {{ margin: 0; padding-left: 20px; }}
</style>
</head>
<body>
<header class="appbar">
  <div class="inner">
    <div><div class="name">World Country Dashboard</div><div class="tag">User guide</div></div>
    <a class="hbtn" href="{html.escape(dash)}">Open the dashboard</a>
  </div>
</header>
<main>
{body}
</main>
</body>
</html>
'''
open(dst, 'w', encoding='utf-8').write(page)
print(f'Wrote {dst}: {len(out)} blocks, {len(toc)} contents entries, {len(links)} internal links checked')
