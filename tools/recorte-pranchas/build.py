import numpy as np,cv2,os,json
from cut import cut,sheet
from seg import load
import b07,b10
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','assets','v3','')
im07=b07.im;C7={k:cut(im07,b) for k,b in b07.BOX.items()}
C10=b10.run()
# cupcakes juntos
C7['cupcakes']=cut(im07,(1196,678,1386,746))
PX=4 # px por unidade do mundo (64 px por tile)
def fit(rgba,wu=None,scale=None):
    h,w=rgba.shape[:2];k=(wu*PX/w) if scale is None else scale*PX
    nw,nh=max(1,int(round(w*k))),max(1,int(round(h*k)))
    f=rgba.astype(np.float32)/255;f[...,:3]*=f[...,3:4]
    r=cv2.resize(f,(nw,nh),interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC)
    a=np.clip(r[...,3],0,1);rgb=np.where(a[...,None]>1e-3,r[...,:3]/np.maximum(a[...,None],1e-3),0)
    blur=cv2.GaussianBlur(rgb,(0,0),1.0);rgb=np.clip(rgb+(rgb-blur)*.55,0,1)
    out=np.dstack([rgb,(a>.45).astype(np.float32)]);return (out*255).astype(np.uint8)
def pad(fr,fw,fh,dy=0,dx=0):
    c=np.zeros((fh,fw,4),np.uint8);h,w=fr.shape[:2];x=(fw-w)//2+dx;y=fh-2-h+dy
    x0,y0=max(0,x),max(0,y);c[y0:y+h,x0:x+w]=fr[y0-y:,x0-x:][:fh-y0,:fw-x0];return c
def sway(fr,dx):
    h,w=fr.shape[:2];o=np.zeros_like(fr)
    for y in range(h):
        s=int(round(dx*(1-y/h)**1.4));
        if s>0:o[y,s:]=fr[y,:w-s]
        elif s<0:o[y,:w+s]=fr[y,-s:]
        else:o[y]=fr[y]
    return o
def hue(fr,dh,keep_green=True):
    hsv=cv2.cvtColor(fr[...,:3],cv2.COLOR_RGB2HSV).astype(np.int32);H,S=hsv[...,0],hsv[...,1]
    m=(S>60);
    if keep_green:m&=~((H>32)&(H<92))
    H2=np.where(m,(H+dh)%180,H);hsv[...,0]=H2
    return np.dstack([cv2.cvtColor(hsv.astype(np.uint8),cv2.COLOR_HSV2RGB),fr[...,3]])
def water(fr,f):
    r,g,b=[fr[...,i].astype(np.int32) for i in range(3)];m=(b>165)&(r<170)&(g>130)&(b-r>40)&(fr[...,3]>0)
    yy,xx=np.mgrid[0:fr.shape[0],0:fr.shape[1]];pat=((xx*2+yy*3+f*5)%17<4)
    o=fr.copy();o[...,:3]=np.where((m&pat)[...,None],np.clip(fr[...,:3].astype(np.int32)+38,0,255),fr[...,:3]);return o
def flame(fr,f):
    if f==0:return fr
    h=fr.shape[0];top=int(h*.2);o=fr.copy();r,g,b=[fr[:top,:,i].astype(np.int32) for i in range(3)]
    m=(r>215)&(g>150)&(b<170)&(fr[:top,:,3]>0);reg=np.zeros_like(fr[:top]);reg[m]=fr[:top][m]
    sh=np.roll(reg,1 if f==1 else -1,axis=1);o[:top][sh[...,3]>0]=sh[sh[...,3]>0];return o
A={};
def put(key,frames,seat=None,fw=None,fh=None,cols=None):
    fw=fw or (max(f.shape[1] for f in frames)+4);fw+=fw%2;fh=fh or (max(f.shape[0] for f in frames)+4);fh+=fh%2
    n=len(frames);S=np.zeros((fh,fw*n,4),np.uint8)
    for i,f in enumerate(frames):S[:,i*fw:(i+1)*fw]=pad(f,fw,fh)
    p=OUT+key+'.png';os.makedirs(os.path.dirname(p),exist_ok=True);cv2.imwrite(p,cv2.cvtColor(S,cv2.COLOR_RGBA2BGRA),[cv2.IMWRITE_PNG_COMPRESSION,9])
    sx,sy=(-1,-1) if seat is None else (fw//2,fh-2-int(round(seat*PX)))
    A[key]=[fw*n,fh,fw,fh,fw//2,fh-2,sx,sy];return S
def one(key,src,wu,seat=None,scale=None):return put(key,[fit(src,wu,scale)],seat)
# ---- móveis ----
one('moveis/trono',C7['trono'],30,seat=12)
bed=fit(C7['cama'],34);put('moveis/cama_princesa',[bed])
cov=bed.copy();hh=bed.shape[0];cut_y=int(hh*.50);cov[:cut_y,int(bed.shape[1]*.2):int(bed.shape[1]*.8)]=0  # cobertor e pé da cama (cortinas laterais ficam)
put('moveis/cama_princesa_cobertor',[cov],fw=A['moveis/cama_princesa'][2],fh=A['moveis/cama_princesa'][3])
put('moveis/cama_princesa_frente',[np.zeros((4,4,4),np.uint8)],fw=A['moveis/cama_princesa'][2],fh=A['moveis/cama_princesa'][3])
gs=30/C7['guarda'].shape[1];g0,g1=fit(C7['guarda'],scale=gs),fit(C7['guarda_aberto'],scale=gs)
put('moveis/guarda_roupa',[g0]);put('moveis/guarda_roupa_aberto',[g1]);put('moveis/guarda_roupa_animacao',[g0,g1])
bs=20/C7['bau'].shape[1];b0,b1=fit(C7['bau'],scale=bs),fit(C7['bau_aberto'],scale=bs)
put('moveis/bau_brinquedos',[b0]);put('moveis/bau_brinquedos_aberto',[b1]);put('moveis/bau_brinquedos_animacao',[b0,b1])
one('moveis/espelho_pe',C7['espelho'],20);one('moveis/estante_livros',C7['estante'],30);one('moveis/mesa_cha',C7['mesa'],30)
cs=13.5/C7['cad_f'].shape[1];put('moveis/cadeira',[fit(C7[k],scale=cs) for k in ('cad_f','cad_c','cad_d','cad_e')],seat=7.5)
one('moveis/piano',C7['piano'],32,seat=6);one('moveis/sofa',C7['sofa'],34,seat=9);one('moveis/tenda',C7['tenda'],34)
# ---- decoração ----
one('decor/arcoiris_luminaria',C7['arcoiris'],17);one('decor/bolo_andares',C7['bolo'],16);one('decor/castelinho_brinquedo',C7['castelinho'],22)
one('decor/cupcakes_prato',C7['cupcakes'],19);one('decor/planta_vaso',C7['vaso'],17);one('decor/unicornio_pelucia',C7['unicornio'],19);one('decor/ursinho_pelucia',C7['ursinho'],15)
bl=fit(C7['baloes'],15);put('decor/baloes',[sway(bl,d) for d in (0,1,2,1,0,-1)],fh=bl.shape[0]+8)
put('decor/presente_decor',[fit(C7['pres1'],13),fit(C7['pres2'],12)])
v=fit(C7['vela'],10);put('decor/vela',[flame(v,f) for f in range(3)])
c1=fit(C7['castical_on'],10.5);put('interior/castical_alto_animacao',[flame(c1,f) for f in range(3)]);one('interior/castical_alto',C7['castical_off'],10.5)
# ---- tapetes de peça única (desenhados pelo canto de cima) ----
def rug(key,src,wu,fwu):
    fr=fit(src,wu);fw=int(fwu*PX);fh=fr.shape[0]+(fr.shape[0]%2);c=np.zeros((fh,fw,4),np.uint8);x=(fw-fr.shape[1])//2;c[:fr.shape[0],x:x+fr.shape[1]]=fr
    p=OUT+key+'.png';os.makedirs(os.path.dirname(p),exist_ok=True);cv2.imwrite(p,cv2.cvtColor(c,cv2.COLOR_RGBA2BGRA));A[key]=[fw,fh,fw,fh,fw//2,fh-2,-1,-1]
rug('tapetes/tapete_coracao',C7['t_coracao'],32,32);rug('tapetes/tapete_nuvem',C7['t_nuvem'],46,48);rug('tapetes/tapete_urso',C7['t_urso'],42,48);rug('tapetes/tapete_redondo_rosa',C7['t_redondo'],40,48)
# ---- plantas: 6 quadros (fases usam 0,2,3,5) ----
for cr in ('abobora','cenoura','girassol','milho','morango','tomate'):
    ps=17/C10[cr+'1'].shape[1];f=[fit(C10[cr+str(i)],scale=ps) for i in (1,2,3,4)]
    put('plantas/'+cr,[f[0],f[0],f[1],f[2],f[2],f[3]])
# ---- coletáveis ----
for k,wu in (('amora',11),('cogumelo',11),('concha',12),('flor',12),('ovo',8)):
    f=fit(C10[k],wu);put('mundo/coletar_'+k,[f]);put('mundo/coletar_'+k+'_animacao',[pad(f,f.shape[1]+4,f.shape[0]+8),pad(f,f.shape[1]+4,f.shape[0]+8,dy=-3)])
# ---- rua ----
p0,p1=fit(C10['poste_off'],12.5),fit(C10['poste_on'],12.5*C10['poste_on'].shape[1]/C10['poste_off'].shape[1])
put('rua/poste_luz',[p0]);put('rua/poste_luz_acesa',[p1]);put('rua/poste_luz_animacao',[p0,p1])
one('rua/banco_jardim',C10['banco'],40,seat=6.5)
fp=fit(C10['fonte_praca'],50);put('rua/fonte_praca',[fp]);put('rua/fonte_praca_animacao',[water(fp,f) for f in range(4)])
fj=fit(C10['fonte_jardim'],32);put('rua/fonte_jardim',[fj]);put('rua/fonte_jardim_animacao',[water(fj,f) for f in range(4)])
es=fit(C10['espantalho'],22);put('rua/espantalho',[es]);put('rua/espantalho_animacao',[es,sway(es,2)])
one('rua/placa_madeira',C10['placa'],20);one('rua/lanterna_jardim',C10['lanterna'],10)
# ---- jardim ----
ar=fit(C10['g_arvore'],27);put('jardim/arvore_pequena',[ar]);put('jardim/arvore_pequena_animacao',[ar,sway(ar,2)])
ce=fit(C10['g_cerejeira'],30);put('jardim/cerejeira_pequena',[ce]);put('jardim/cerejeira_pequena_animacao',[ce,sway(ce,2)])
ct=fit(C10['g_canteiro'],21);put('jardim/canteiro_flores',[ct,hue(ct,18),hue(ct,-22)])
gi=fit(C10['g_girassois'],24);put('jardim/girassois',[gi]);put('jardim/girassois_animacao',[gi,sway(gi,2)])
cg=fit(C10['g_cogumelos'],17);put('jardim/cogumelos',[cg,cg[:,::-1].copy(),hue(cg,-28,False)])
HERE=os.path.dirname(os.path.abspath(__file__));json.dump(A,open(os.path.join(HERE,'A15.json'),'w'))
print(len(A),'chaves');tot=sum(os.path.getsize(OUT+k+'.png') for k in A);print('bytes',tot)
# folha de conferência em tamanho real x2
items=[(k.split('/')[1][:18],cv2.cvtColor(cv2.imread(OUT+k+'.png',cv2.IMREAD_UNCHANGED),cv2.COLOR_BGRA2RGBA)) for k in A]
sheet(items,os.path.join(HERE,'conferencia.jpg'),cell=200,cols=8)
