# Regrava o que nenhum dos dois ouvintes entendeu: outras velocidades e recorte de dentro de uma frase.
import sys;S0=float(sys.argv[1]);sys.argv=['x','0','0/1']
exec(open('validar.py').read().split("if __name__=='__main__':")[0])
from fones import fones
V={};[V.update(json.load(open(f'val_{i}.json'))) for i in (0,1)]
C=json.load(open('melhor.json')) if os.path.exists('melhor.json') else {}
def sinal(y):
    v=y[np.abs(y)>.01];y=y*(10**(-19.2/20)/np.sqrt((v**2).mean()));p=np.abs(y).max();return y*min(1,.92/p)
def corta(t,frase,vel,arq):
    a,_=k.create(fones(frase)+' '+fones(t),voice=st,speed=vel,is_phonemes=True);a=librosa.effects.trim(a,top_db=38)[0]
    q=librosa.effects.split(a,top_db=34,frame_length=512,hop_length=128);J=[list(q[0])]
    for x,y in q[1:]:
        if x-J[-1][1]<.11*24000:J[-1][1]=y
        else:J.append([x,y])
    if len(J)<2:return False
    y=a[max(0,J[-1][0]-360):];y=np.concatenate([np.zeros(300),y,np.zeros(1200)]);y[300:500]*=np.linspace(0,1,200);sf.write(arq,sinal(y).astype('float32'),24000);return True
def julga(arq,t,bom):
    y=onda(arq);a=asr(y);q=dif(t,a)
    if q<.9:b=turbo(y);q=max(q,dif(t,b));a+=' // '+b
    return q,a
T=sorted([t for t in dict.fromkeys(x['t'] for x in L) if t in V and V[t][0]<.86 and t not in C],key=lambda t:V[t][0]);fim=time.time()+S0;print('para melhorar',len(T),flush=True)
for t in T:
    if time.time()>fim:break
    m,o,usou=V[t][0],V[t][1],'';ops=[('v',.85),('v',1.0),('v',.78)]
    if len(t.split())<=3:ops=[('Olha só, Lorena.',.9),('v',.85),('Veja que bonito.',.85),('Vamos brincar agora.',.95),('v',1.0)]
    for f,vel in ops:
        if f=='v':grava(t,vel,'m.wav')
        elif not corta(t,f,vel,'m.wav'):continue
        q,oo=julga('m.wav',t,m)
        if q>m+.03:m,o,usou=q,oo,f'{f}{vel}';os.replace('m.wav',nome(t))
        if m>=.92:break
    C[t]=[V[t][0],round(m,2),o,usou];json.dump(C,open('melhor.json','w'),ensure_ascii=False)
print('feitas',len(C),'melhoraram',sum(1 for v in C.values() if v[3]),'ainda <.8',sum(1 for v in C.values() if v[1]<.8),flush=True)
