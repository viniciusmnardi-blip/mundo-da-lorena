# Junta as gravações em bancos de MP3 e escreve js/falas53.js.
import json,os,subprocess,hashlib,sys,glob
from concurrent.futures import ThreadPoolExecutor
V='/home/claude/voz/';P='/home/claude/proj/Projeto/';L=json.load(open(V+'lista.json'));os.makedirs(V+'mp3',exist_ok=True)
h=lambda t:hashlib.sha1(t.encode()).hexdigest()[:16]
def cod(t):
    w,m=V+f'clipes/{h(t)}.wav',V+f'mp3/{h(t)}.mp3'
    if os.path.exists(w) and (not os.path.exists(m) or os.path.getmtime(m)<os.path.getmtime(w)):
        subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','32k','-id3v2_version','0','-write_id3v1','0','-map_metadata','-1',m],check=True)
    return m if os.path.exists(w) else None
T=list(dict.fromkeys(x['t'] for x in L))
with ThreadPoolExecutor(2) as ex:M=dict(zip(T,ex.map(cod,T)))
L.sort(key=lambda x:x['g'])
b=[];i={};onde={};atual=None;tam=0;f=None;n={}
for a in glob.glob(P+'assets/sons/voz*.mp3'):os.remove(a)
for x in L:
    m=M[x['t']]
    if not m:continue
    if x['t'] in onde:i[x['k']]=onde[x['t']];continue
    d=open(m,'rb').read();assert d[0]==0xff
    if x['g']!=atual or tam+len(d)>420*1024:
        atual=x['g'];n[atual]=n.get(atual,0)+1;b.append(f'voz53-{atual}{n[atual]}');tam=0
        if f:f.close()
        f=open(P+f'assets/sons/{b[-1]}.mp3','wb')
    f.write(d);i[x['k']]=onde[x['t']]=[len(b)-1,tam,len(d)];tam+=len(d)
f.close()
js='// Gerado por scripts/narracao/montar.py. Frase -> [banco, primeiro byte, tamanho].\nconst Falas53=Object.freeze({b:'+json.dumps(b)+',i:{\n'+',\n'.join(json.dumps(k,ensure_ascii=False)+':'+json.dumps(v,separators=(',',':')) for k,v in i.items())+'\n}});\n'
open(P+'js/falas53.js','w',encoding='utf8').write(js)
print(len(i),'frases',len(b),'bancos',round(sum(os.path.getsize(P+f'assets/sons/{q}.mp3') for q in b)/1e6,1),'MB  faltam',sum(1 for t in T if not M[t]))
