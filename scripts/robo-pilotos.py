# Robô de dois polegares: alavanca com o esquerdo, pedais com o direito, toques reais (CDP).
# uso: RAIZ=<pasta> PORTA=<porta> python3 robo-pilotos.py 844 390 pista,voo 1,2,3,4,5 [bom|crianca] [pasta de fotos]
import os,sys,math,json
os.environ.setdefault('RAIZ',os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.environ.setdefault('PORTA','8221')
sys.path.insert(0,os.environ.get('LAB','/home/claude/lab')) # h.py: abre o jogo com window.__t
from h import *
w,h=int(sys.argv[1]),int(sys.argv[2]);ids=sys.argv[3].split(',');lv=[int(x) for x in sys.argv[4].split(',')]
modo=sys.argv[5] if len(sys.argv)>5 else 'crianca';fotos=sys.argv[6] if len(sys.argv)>6 else None
ESTADO='''()=>{const g=G,t=__t.G2;if(!t||t.finished||t.round>0)return {fim:1};const m=g.mission44,c=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width/2]};
 const cv=document.querySelector('.touch29'),o={t:g.t,fase:g.fase,n:g.n,dica:g.dica,x:g.x,y:g.y,a:g.angle,f:g.f||0,off:g.off,won:g.won,alav:c('.alavanca52'),acel:c('.acel52'),re:c('.re52')};
 if(g.fase==='preparo'){const q=Pilotos.gesto(g);if(Array.isArray(q)&&cv)o.gesto=q.map(p=>Guia47.naTela({el:cv},p));return o}
 if(g.fase==='entrega')o.dx=m.stage==='flight'?m.targetX-m.wind-m.x:null;
 else if(g.fase!=='festa')o.r=Pilotos.rumo(g).a;
 return o}'''
class Dedos:
    def __init__(s,cdp): s.c=cdp;s.p={}
    def muda(s,i,pt):
        if pt is None:
            if i in s.p:
                del s.p[i];s.c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':s.l()})
            return
        novo=i not in s.p
        if not novo and math.dist(s.p[i],pt)<1.5: return
        s.p[i]=pt;s.c.send('Input.dispatchTouchEvent',{'type':'touchStart' if novo else 'touchMove','touchPoints':s.l()})
    def l(s): return [{'x':x,'y':y,'id':i} for i,(x,y) in s.p.items()]
def volta(a): return math.atan2(math.sin(a),math.cos(a))
def jogar(pg,cdp,id,limite=100):
    d=Dedos(cdp);t0=time.time();re_ate=0;fora=0;foto=set();n=0;prep=None
    while time.time()-t0<limite:
        s=pg.evaluate(ESTADO);n+=1
        if s.get('fim') or s['won']:
            for i in (1,2): d.muda(i,None)
            return 'ok',time.time()-t0,prep,fora,n
        if fotos and (s['fase'],s['n']) not in foto and (s['fase']!='corrida' or s['n'] in (2,)):
            foto.add((s['fase'],s['n']));pg.screenshot(path=f"{fotos}/{id}_{pg.evaluate('G.level')}_{s['fase']}{s['n']}_{w}.png")
        if s['fase']=='preparo':
            for i in (1,2): d.muda(i,None)
            q=s.get('gesto')
            if not q: pg.wait_for_timeout(60);continue
            d.muda(1,q[0])
            for a,b in zip(q,q[1:]):
                k=max(1,int(math.dist(a,b)/22))
                for j in range(1,k+1): d.muda(1,[a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k])
            pg.wait_for_timeout(30);d.muda(1,None);pg.wait_for_timeout(120);continue
        if prep is None: prep=time.time()-t0
        X,Y,R=s['alav'];fora+=s['off']
        def alav(a,f=.6): d.muda(1,None if a is None else [X+R*f*math.cos(a),Y+R*f*math.sin(a)])
        def pe(q): 
            alvo=None if q is None else s[q][:2]
            if alvo and 2 in d.p and math.dist(d.p[2],alvo)>20 and modo=='bom': d.muda(2,None)
            d.muda(2,alvo)
        if s['fase']=='festa': alav(None);pe(None)
        elif s['fase']=='entrega':
            if s['dx'] is None: alav(None);pe(None)
            elif abs(s['dx'])>40: pe(None);alav(0 if s['dx']>0 else math.pi)
            else: alav(None);pe('re')
        else:
            r=s['r'];e=volta(r-s['a'])
            # A criança treme, demora e corrige: o rumo balança e a reação atrasa.
            if modo=='crianca': r+=.55*math.sin(s['t']*2.1)+.25*math.sin(s['t']*5.3)
            if id=='voo': alav(r);pe('acel' if modo=='bom' and int(s['t'])%5==0 else None)
            elif s['dica']=='re' or s['t']<re_ate:
                if s['t']>=re_ate: re_ate=s['t']+.8
                alav(None);pe('re')
            elif s['fase']=='vaga':
                e=volta(s['r']-s['a']);tras=abs(e)>math.pi/2;alav((s['r']+math.pi) if tras else s['r']);pe('re' if tras else 'acel')
            else: alav(r);pe('acel' if abs(e)<(1.3 if modo=='bom' else .8) else None)
        pg.wait_for_timeout(30 if modo=='bom' else 130)
    pg.screenshot(path=f'parou_{id}.png');return 'parou',time.time()-t0,s,fora,n
with sync_playwright() as p:
    b,pg,errs=ctx(p,w,h,1);start(pg)
    pg.evaluate("document.querySelector('#modal .cbtn')?.click();__t.S.voice=false;__t.S.music=false;for(const k in __t.GAMES)__t.S.levels={...__t.S.levels,[k]:5}")
    pg.evaluate("(()=>{const o=Pilotos.create;Pilotos.create=(...a)=>window.G=o(...a)})()")
    cdp=pg.context.new_cdp_session(pg)
    for id in ids:
        for l in lv:
            pg.evaluate(f"__t.openGame('{id}',{l})");pg.wait_for_timeout(300);e0=len(errs)
            r,t,prep,fora,n=jogar(pg,cdp,id)
            print(f'{id:6} {l} {r:6} total {t:5.1f}s preparo {prep if not isinstance(prep,float) else round(prep,1)} fora {fora}/{n}',errs[e0:] or '',flush=True)
            if r=='ok': pg.wait_for_timeout(300)
    b.close()
