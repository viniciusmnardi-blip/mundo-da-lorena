from pathlib import Path
import json,re,mimetypes,base64
mimetypes.add_type("audio/mpeg", ".mp3")
mimetypes.add_type("image/webp", ".webp")
src=Path(__file__).resolve().parent.parent
def asset(p):return 'data:'+mimetypes.guess_type(str(p))[0]+';base64,'+base64.b64encode(p.read_bytes()).decode('ascii')
files={}
for d in ['ui','sons','v2','v3','v4','v5','v6']:
 for f in sorted((src/'assets'/d).rglob('*')):
  if not f.is_file() or (d in ['v2','v3'] and f.relative_to(src/'assets'/d).parts[0] in ['personagens','retratos','dialogo','predios']):continue
  files[f.relative_to(src).as_posix()]=asset(f)
def script(m):
 s=(src/m.group(1)).read_text(encoding='utf-8')
 assert '</script' not in s.lower()
 return '<script>\n'+s+'\n</script>'
def css(m):return '<style>\n'+(src/m.group(1)).read_text(encoding='utf-8').replace('../assets/','assets/')+'\n</style>'
s=(src/'index.html').read_text(encoding='utf-8')
s=re.sub(r'<link [^>]*?(?:fonts.googleapis.com|rel="preload")[^>]*>','',s)
s=re.sub(r'<script src="(js/[^"?]+)(?:\?[^"]+)?"></script>',script,s)
s=re.sub(r'<link rel="stylesheet" href="([^"?]+)(?:\?[^"]+)?">',css,s)
s=re.sub(r'url\((assets/[\w/.-]+)(?:\?[^)]+)?\)',lambda m:'url('+files[m.group(1)]+')',s)
s=re.sub('src="(assets/[\\w/.-]+)"',lambda m:'src="'+files[m.group(1)]+'"',s)
for a,b in [
 ("n=>'assets/ui/'+n+'.webp'", "n=>asset44('assets/ui/'+n+'.webp')"),
 ("fetchFile:src=>fetch(src)", "fetchFile:src=>fetch(asset44(src))"),
 ("src='assets/sons/'+key+'.mp3'","src=asset44('assets/sons/'+key+'.mp3')"),
 ("CAPA.src='assets/ui/capa.webp';","CAPA.src=asset44('assets/ui/capa.webp');"),
 ("icons17.src='assets/v4/acoes.png';","icons17.src=asset44('assets/v4/acoes.png');"),
 ("i.src=V2SRC+src;","i.src=asset44(V2SRC+src);"),
 ("i.src=V3SRC+src;","i.src=asset44(V3SRC+src);"),
 ("i.src=NEWART[k]||(V3K.has(k)?'assets/v3/':V2SRC)+k+'.png';","i.src=asset44(NEWART[k]||(V3K.has(k)?'assets/v3/':V2SRC)+k+'.png');"),
 ("img.src=(extras.has(nome)?'assets/v6/':'assets/v5/')+nome+'.webp';","img.src=asset44((extras.has(nome)?'assets/v6/':'assets/v5/')+nome+'.webp');"),
 ("const caminho=id=>'assets/ui/rosto/'+id+'.webp';","const caminho=id=>asset44('assets/ui/rosto/'+id+'.webp');"),
 ("=>'assets/ui/'+pasta+'/'+id+'.webp';","=>asset44('assets/ui/'+pasta+'/'+id+'.webp');")]:
 assert a in s,a
 s=s.replace(a,b)
# Os dados do próprio jogo ficam disponíveis localmente mesmo sem Wi-Fi.
assets=json.dumps(files,separators=(',',':'))
s=s.replace('</head>', '<script>const asset44=(()=>{const files='+assets+";return p=>files[p]||'data:,'})();</script>\n</head>")
assert not re.search(r'<link |<script src=|src="assets|url\(assets',s)
out=src/'build'/'Jogar-Lorena-5.3.html'
out.parent.mkdir(exist_ok=True)
out.write_text(s,encoding='utf-8')
print(out.name)
