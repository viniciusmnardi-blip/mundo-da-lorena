# Palavra solta sai fraca sozinha: grava dentro de uma frase e recorta o final.
import sys;S=float(sys.argv[1]);sys.argv=['x','0/1','99999']
import json,os,re,time,numpy as np,librosa,soundfile as sf
import importlib.util
src=open('refazer.py').read().split("fim=time.time()+float(SEG)")[0].replace("KS=sys.argv[2] if len(sys.argv)>2 else '0/1';SEG=sys.argv[1];","KS='0/1';SEG='1';")
exec(src)
F={}
for q in (0,1):F.update(json.load(open(f"refeitas_{q}.json")))
C=json.load(open('curtas.json')) if os.path.exists('curtas.json') else {}
def corta(t,frase,vel):
    a,s=k.create(fones(frase)+' '+fones(t),voice=st,speed=vel,is_phonemes=True);a=librosa.effects.trim(a,top_db=38)[0]
    q=[i for i in librosa.effects.split(a,top_db=34,frame_length=512,hop_length=128)]
    # emenda pedaços separados por menos de 110 ms: são sons da mesma palavra
    J=[list(q[0])]
    for x,y in q[1:]:
        if x-J[-1][1]<.11*24000:J[-1][1]=y
        else:J.append([x,y])
    if len(J)<2:return None
    y=a[max(0,J[-1][0]-360):];y=np.concatenate([np.zeros(300),y,np.zeros(1200)]);m=200;y[300:300+m]*=np.linspace(0,1,m)
    v=y[np.abs(y)>.01];y=y*(10**(-19.2/20)/np.sqrt((v**2).mean()));p=np.abs(y).max();y=y*min(1,.92/p);sf.write('curta.wav',y.astype('float32'),24000);return len(y)/24000
fim=time.time()+S
T=[t for t in dict.fromkeys(x['t'] for x in L) if t in F and F[t][1]<.86 and len(t.split())<=3 and t not in C];print('curtas',len(T),flush=True)
for t in T:
    if time.time()>fim:break
    m,o=F[t][1:3];usou=''
    for fr,vel in (('Olha só, Lorena.',.9),('Veja que bonito.',.85),('Vamos brincar agora.',.95)):
        if not corta(t,fr,vel):continue
        n,oo=nota('curta.wav',t)
        if n>m+.03 or (not usou and n>=m):m,o,usou=max(m,n),oo,fr;os.replace('curta.wav',nome(t))
        if m>=.9:break
    C[t]=[F[t][1],round(m,2),o,usou];json.dump(C,open('curtas.json','w'),ensure_ascii=False)
print('melhoradas',sum(1 for v in C.values() if v[1]>v[0]+.02),'ruins',sum(1 for v in C.values() if v[1]<.7))
