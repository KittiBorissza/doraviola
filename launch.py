"""Generate production SEO controls only after explicit launch approval."""
from pathlib import Path
from urllib.parse import urlparse
import argparse, re
from xml.sax.saxutils import escape

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('domain', help='Approved production URL, e.g. https://doraviola.hu/')
parser.add_argument('--confirm-launch', action='store_true', help='Remove noindex and generate public sitemap.')
args = parser.parse_args()
if not args.confirm_launch:
    parser.error('Preview is protected. Add --confirm-launch only after owner approval.')
root = Path(__file__).resolve().parent
if (root / 'SEO-LAUNCH.md').exists():
    raise SystemExit('Move the internal SEO-LAUNCH.md outside the published root before launch.')
old = 'https://kittiborissza.github.io/doraviola/'
new = args.domain.rstrip('/')+'/'
parsed = urlparse(new)
if parsed.scheme != 'https' or not parsed.netloc or parsed.query or parsed.fragment:
    parser.error('Use a valid HTTPS production base URL.')
pages = sorted(root.glob('*.html'))
canonical = []
updates = {}
for path in pages:
    text=path.read_text()
    text=re.sub(r'<!-- PREVIEW:.*?--><meta name="robots" content="noindex,nofollow">','',text)
    text=text.replace(old,new)
    match=re.search(r'<link rel="canonical" href="([^"]+)">',text)
    if not match or not match[1].startswith(new) or 'noindex' in text:
        raise SystemExit(f'Unresolved SEO controls: {path.name}')
    canonical.append(match[1])
    updates[path]=text
if len(set(canonical))!=len(pages):
    raise SystemExit('Duplicate canonical URLs')
for path,text in updates.items():
    path.write_text(text)
sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
sitemap+=''.join('  <url><loc>'+escape(url)+'</loc></url>\n' for url in canonical)
sitemap+='</urlset>\n'
(root/'sitemap.xml').write_text(sitemap)
(root/'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {new}sitemap.xml\n')
print(f'Launch prepared for {len(pages)} pages at {new}. Review changes before committing.')
