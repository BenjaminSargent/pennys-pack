#!/bin/zsh
# tools/publish.sh "what changed": stamps a new version (so a device never mixes old and new files), commits and pushes.
set -e
cd "${0:A:h}/.."
[ -n "$1" ] || { echo 'Say what changed: tools/publish.sh "message"'; exit 1; }
for f in js/*.js autoplay.js; do node --check $f; done
python3 - <<'P'
import re, glob, json
s = open('index.html').read(); n = int(re.search(r'id="version">v(\d+)', s)[1]) + 1
m = json.dumps({'imports': {'./' + f: f'./{f}?v={n}' for f in sorted(glob.glob('js/*.js'))}})
s = re.sub(r'<!-- versions.*?/versions -->', f'<!-- versions: written by tools/publish.sh --><link rel="stylesheet" href="style.css?v={n}"><script type="importmap">{m}</script><!-- /versions -->', s, flags=re.S)
s = re.sub(r'<script type="module".*?</script>', "<script type=\"module\">import './js/main.js';</script>", s); s = re.sub(r'id="version">v\d+', f'id="version">v{n}', s)
open('index.html', 'w').write(s); print('version', n)
P
git add -A; git commit -q -m "$1" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; git push -q; echo pushed
