# Grava cada frase com a Voz A. Pode parar e continuar: o que já existe fica.
import json,sys,os,time,hashlib,numpy as np,librosa,soundfile as sf
from grade import B
from cmae import estilo,k
from fones import fones
i,n=map(int,sys.argv[1].split('/'));fim=time.time()+float(sys.argv[2])
st=estilo(B['c3']);os.makedirs('clipes',exist_ok=True);L=json.load(open('lista.json'))
nome=lambda t:'clipes/'+hashlib.sha1(t.encode()).hexdigest()[:16]+'.wav'
def grava(t,vel=.93,arq=None):
    a,s=k.create(fones(t),voice=st,speed=vel,is_phonemes=True)
    y,_=librosa.effects.trim(a,top_db=38);y=np.concatenate([np.zeros(480),y,np.zeros(1200)])
    m=min(240,len(y));y[:m]*=np.linspace(0,1,m);y[-m:]*=np.linspace(1,0,m)
    v=y[np.abs(y)>.01];y=y*(10**(-19.2/20)/np.sqrt((v**2).mean()));p=np.abs(y).max();y=y*min(1,.92/p)
    sf.write(arq or nome(t),y.astype('float32'),24000);return len(y)/24000
if __name__=='__main__':
    F=[x['t'] for x in L if not os.path.exists(nome(x['t']))][i::n];t0=time.time();q=s=0
    for t in F:
        if time.time()>fim:break
        if os.path.exists(nome(t)):continue
        try:s+=grava(t);q+=1
        except Exception as e:print('ERRO',t,str(e)[:100],flush=True)
    print('gravadas',q,'de',len(F),round(s),'s de voz em',round(time.time()-t0),flush=True)
