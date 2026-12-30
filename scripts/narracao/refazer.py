# Reouve sozinha cada gravação duvidosa e regrava até a transcrição bater.
import json,glob,re,sys,time,os,numpy as np,soundfile as sf,librosa,unicodedata,difflib
KS=sys.argv[2] if len(sys.argv)>2 else '0/1';SEG=sys.argv[1];sys.argv=[sys.argv[0],'0/1','99999']
from gravar import *
from medir import asr
L=json.load(open('lista.json'));R={}
for f in ('conf_0.json','conf_1.json'):R.update(json.load(open(f)))
K,NK=map(int,KS.split('/'));RF=f'refeitas_{K}.json';TW=f'tenta{K}.wav';F=json.load(open(RF)) if os.path.exists(RF) else {}
nm=lambda x:re.sub(' +',' ',re.sub('[^a-z0-9 ]',' ',unicodedata.normalize('NFD',x.lower()).encode('ascii','ignore').decode())).strip()
N={'um':'1','uma':'1','dois':'2','duas':'2','tres':'3','quatro':'4','cinco':'5','seis':'6','sete':'7','oito':'8','nove':'9','dez':'10','zero':'0','djou':'joe','juh':'ju','mequis':'max','kurt':'curti','curt':'curti','curte':'curti','luk':'look','xorti':'short','retchi':'hatch','teslinha':'teslinha'}
can=lambda t:' '.join(N.get(w,w) for w in nm(t).split())
def nota(arq,t):
    x,_=sf.read(arq,dtype='float32');y=librosa.resample(x,orig_sr=24000,target_sr=16000)
    o=asr(np.concatenate([np.zeros(4000,'float32'),y,np.zeros(6000,'float32')]));return difflib.SequenceMatcher(None,can(t).replace(' ',''),can(o).replace(' ','')).ratio(),o
fim=time.time()+float(SEG);T=[t for t in dict.fromkeys(x['t'] for x in L) if (t not in R or R[t][0]<.8) ]
T=[t for t in T[K::NK] if t not in F]
print('duvidosas',len(T),flush=True)
for t in T:
    if time.time()>fim:break
    m,o=nota(nome(t),t);ini=m;tent=0
    if m<.8:
        for vel,tx in ((.85,t),(1.0,t),(.93,re.sub(r'[.!]$','!' if t[-1]=='.' else '.',t)),(.8,t)):
            tent+=1;grava(tx,vel,TW);q,oo=nota(TW,t)
            if q>m+.05:m,o=q,oo;os.replace(TW,nome(t))
            if m>=.86:break
    F[t]=[round(ini,2),round(m,2),o,tent];json.dump(F,open(RF,'w'),ensure_ascii=False)
print('vistas',len(F),'ainda ruins',sum(1 for v in F.values() if v[1]<.7))
