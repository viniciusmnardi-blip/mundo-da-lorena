# Validação geral: ouve cada gravação sozinha e confere texto, duração e volume.
# Primeiro o ouvinte rápido. O que ele estranha passa por um ouvinte mais preciso.
import sys;FINO=len(sys.argv)>3;KS=sys.argv[2];LIM=float(sys.argv[1]);sys.argv=['x','0/1','99999']
src=open('refazer.py').read().split("fim=time.time()+float(SEG)")[0].replace("KS=sys.argv[2] if len(sys.argv)>2 else '0/1';SEG=sys.argv[1];","SEG='1';")
exec(src)
import sherpa_onnx as so
N.update({'mais':'+','mekis':'max','meckis':'max','quei':'k','tia':'tia'});W='sherpa-onnx-whisper-turbo/turbo-';_T=None
can=lambda t:' '.join(N.get(w,w) for w in nm(t.replace('+',' mais ')).split())
def dif(a,b):return difflib.SequenceMatcher(None,can(a).replace(' ',''),can(b).replace(' ','')).ratio()
def onda(arq):
    x,_=sf.read(arq,dtype='float32');y=librosa.resample(x,orig_sr=24000,target_sr=16000);return np.concatenate([np.zeros(4000,'float32'),y,np.zeros(6000,'float32')])
def turbo(y):
    global _T
    if _T is None:_T=so.OfflineRecognizer.from_whisper(encoder=W+'encoder.int8.onnx',decoder=W+'decoder.int8.onnx',tokens=W+'tokens.txt',language='pt',num_threads=1)
    s=_T.create_stream();s.set_option('max_tokens_per_second','25');s.accept_waveform(16000,y);_T.decode_stream(s);return s.result.text.strip()
def nota2(arq,t):
    y=onda(arq);a=asr(y);return dif(t,a),a,None
def nota3(arq,t,q,a):
    b=turbo(onda(arq));return max(q,dif(t,b)),a,b
if __name__=='__main__':
    ARQ=f'val_{K}.json';V=json.load(open(ARQ)) if os.path.exists(ARQ) else {}
    T=sorted(dict.fromkeys(x['t'] for x in L),key=nome)[K::NK];fim=time.time()+LIM;n=0
    for t in T:
        if time.time()>fim:break
        a=nome(t)
        if not os.path.exists(a):continue
        mt=os.path.getmtime(a)
        novo=t not in V or V[t][5]!=mt or len(V[t])<7
        if FINO:
            if novo or V[t][0]>=.9 or V[t][6] is not None:continue
            q,o,o2=nota3(a,t,V[t][0],V[t][1])
        else:
            if not novo:continue
            q,o,o2=nota2(a,t);x,_=sf.read(a,dtype='float32');v=x[np.abs(x)>.01]
        x,_=sf.read(a,dtype='float32');v=x[np.abs(x)>.01]
        V[t]=[round(q,2),o,round(len(x)/24000,2),round(float(20*np.log10(np.sqrt((v**2).mean())+1e-9)),1),round(float(np.abs(x).max()),2),mt,o2];n+=1
        if n%40==0:json.dump(V,open(ARQ,'w'),ensure_ascii=False)
    json.dump(V,open(ARQ,'w'),ensure_ascii=False)
    print('ouvidas',len([t for t in T if t in V]),'de',len(T),'abaixo de .8:',sum(1 for t in T if t in V and V[t][0]<.8))
