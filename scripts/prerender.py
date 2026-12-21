#!/usr/bin/env python3
"""Copy the JS-built lists into the HTML so the pages have content without JavaScript.

Run from the repo root after editing the guide list in index.html or the
program list in software/index.html:   python3 scripts/prerender.py
Uses headless Chrome to run each page's own code, so the output always matches.
"""
import html, json, os, re, subprocess, tempfile
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
PAGES = {'index.html': ['stats', 'top', 'mini', 'gt', 'gc', 'grid'],
         'software/index.html': ['cats', 'plats', 'count', 'list']}
# Swap drawings for placeholders; art.js fills [data-art] boxes on load.
STUB = "<script>window.HOM_ART=new Proxy({},{get:(_,n)=>bg=>`@@${n}|${bg||''}@@`})</script>"

def art(m):
    return f'<div class="art" data-art="{m[1]}"' + (f' data-bg="{m[2]}"' if m[2] else '') + '></div>'

for page, ids in PAGES.items():
    src = open(page, encoding='utf-8').read()
    dump = ("<script>{const o={};for(const i of %s)o[i]=document.getElementById(i).innerHTML;"
            "document.documentElement.innerHTML='<body><pre id=out></pre>';"
            "document.getElementById('out').textContent=JSON.stringify(o)}</script></body>") % json.dumps(ids)
    t = re.sub(r'<script src="[^"]*art\.js[^"]*"></script>', lambda m: STUB, src).replace('</body>', dump)
    tmp = os.path.join(os.path.dirname(page), '_prerender.html')
    try:
        open(tmp, 'w', encoding='utf-8').write(t)
        with tempfile.TemporaryDirectory() as prof:
            dom = subprocess.run([CHROME, '--headless=new', '--disable-gpu', f'--user-data-dir={prof}', '--dump-dom',
                                  'file://' + os.path.abspath(tmp).replace(' ', '%20')],
                                 capture_output=True, text=True, timeout=60).stdout
    finally:
        os.remove(tmp)
    out = json.loads(html.unescape(re.search(r'<pre id="out">(.*?)</pre>', dom, re.S)[1]))
    for i in ids:
        h = re.sub(r'<div class="art">@@(\w+)\|([^@]*)@@</div>', art, out[i])
        h = re.sub(r'\s*(?=<(?:a class="card"|article|section)\b)', '\n', h).strip()
        # Replace the element's contents, whatever is nested inside it.
        m = re.search(rf'<(\w+)\b[^>]*\bid="{i}"[^>]*>', src)
        depth, end = 1, None
        for x in re.finditer(rf'<(/?){m[1]}\b[^>]*>', src[m.end():]):
            depth += -1 if x[1] else 1
            if not depth:
                end = m.end() + x.start(); break
        src = src[:m.end()] + h + src[end:]
    open(page, 'w', encoding='utf-8').write(src)
    print(page, 'updated')
