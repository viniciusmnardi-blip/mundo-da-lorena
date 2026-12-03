# v17: interiores das lojas, sala de games, Papai e Mamãe, e fachadas recoloridas
import numpy as np,cv2,os,json,re
from cut import cut,sheet
import b_lojas
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.join(HERE,'..','..');OUT=os.path.join(ROOT,'assets','v3','')
import build as B   # reaproveita fit/pad/sway (reconstrói o lote v15 também; é rápido)
fit,pad,sway=B.fit,B.pad,B.sway
C=b_lojas.run();A={}
def put(key,frames,fw=None,fh=None):
    fw=fw or (max(f.shape[1] for f in frames)+4);fw+=fw%2;fh=fh or (max(f.shape[0] for f in frames)+4);fh+=fh%2
    n=len(frames);S=np.zeros((fh,fw*n,4),np.uint8)
    for i,f in enumerate(frames):S[:,i*fw:(i+1)*fw]=pad(f,fw,fh)
    p=OUT+key+'.png';os.makedirs(os.path.dirname(p),exist_ok=True);cv2.imwrite(p,cv2.cvtColor(S,cv2.COLOR_RGBA2BGRA),[cv2.IMWRITE_PNG_COMPRESSION,9])
    A[key]=[fw*n,fh,fw,fh,fw//2,fh-2,-1,-1];return S
one=lambda key,src,wu:put(key,[fit(src,wu)])
# ---- boutique (prancha 03) ----
one('lojas/balcao_boutique',C['b_balcao'],62);one('lojas/arara_vestidos',C['b_arara'],46)
for k,s in (('manequim','b_man_rosa'),('manequim_azul','b_man_azul'),('manequim_amarelo','b_man_amarelo')):one('lojas/'+k,C[s],17)
m=fit(C['b_man_rosa'],17);put('lojas/manequim_animacao',[m,sway(m,1),m])
one('lojas/provador',C['b_provador'],30);one('lojas/sapatos_chapeus',C['b_sapatos'],31);one('lojas/pilha_caixas',C['b_pilha'],28);one('lojas/sofa_vitrine',C['b_sofa'],42);one('lojas/luminaria_pe',C['b_luminaria'],13)
# ---- confeitaria, floricultura, móveis (prancha 08) ----
one('lojas/balcao_confeitaria',C['c_balcao'],62);one('lojas/forno_padaria',C['c_forno'],30);one('lojas/vitrine_bolos',C['c_vitrine'],47);one('lojas/potes_doces',C['c_potes'],34)
one('lojas/balcao_floricultura',C['f_balcao'],62);one('lojas/prateleira_sementes',C['f_prateleira'],44);one('lojas/vasos_loja',C['f_vasos'],42);one('lojas/regador_decor',C['f_regador'],20)
one('lojas/balcao_moveis',C['m_balcao'],62);one('lojas/poltrona_mesa',C['m_poltrona'],44);one('lojas/armario_banquinho',C['m_armario'],44)
# ---- sala de games (prancha 02) ----
sofa=fit(C['g_sofa'],42);put('lojas/g_sofa',[sofa])
def sem_banco(rgba):   # tira o banquinho de madeira debaixo do personagem sentado
    o=rgba.copy();h=o.shape[0];hsv=cv2.cvtColor(o[...,:3],cv2.COLOR_RGB2HSV).astype(np.int32);H,S_,V=hsv[...,0],hsv[...,1],hsv[...,2]
    m=((H>=6)&(H<=24)&(S_>125)&(V>110))|((H>=4)&(H<=26)&(S_>90)&(V<=110)&(V>30));m[:int(h*.6)]=False;o[m]=0
    # tira pedacinhos soltos que sobraram
    from scipy import ndimage as ndi
    l,n=ndi.label(o[...,3]>0);sz=ndi.sum(o[...,3]>0,l,range(1,n+1));keep=[i+1 for i,v in enumerate(sz) if v>=sz.max()*.05];o[~np.isin(l,keep)]=0
    # contorno escuro do banco que sobra abaixo da linha do pé
    return o
ps=32/C['papai'].shape[0];papai=fit(C['papai'],scale=ps);put('personagens/papai',[papai])
pst=fit(sem_banco(C['papai_sentado']),scale=ps);put('personagens/papai_sentado',[pst])
fw,fh=sofa.shape[1]+8,max(sofa.shape[0],pst.shape[0])+14;cv=np.zeros((fh,fw,4),np.uint8)
def blit(dst,src,x,y):
    h,w=src.shape[:2];a=src[...,3:4]>0;dst[y:y+h,x:x+w]=np.where(a,src,dst[y:y+h,x:x+w])
blit(cv,sofa,4,fh-2-sofa.shape[0]-6);blit(cv,pst,(fw-pst.shape[1])//2+6,fh-2-pst.shape[0])
put('lojas/g_sofa_papai',[cv])
one('lojas/g_pufe',C['g_pufe'],19);one('lojas/g_tv',C['g_tv'],42);one('lojas/g_estante',C['g_estante'],34);one('lojas/g_fliperama',C['g_fliperama'],23);one('lojas/g_led',C['g_led'],18)
one('lojas/g_mesinha',C['g_mesinha'],27);one('lojas/g_posteres',C['g_posteres'],40);one('lojas/g_console',C['g_console'],26);one('lojas/g_tapete',C['g_tapete'],64)
# ---- tapetes de peça única para o chão das lojas (prancha 07) ----
import b07
im07=b07.im
for nome,k in (('rosa','t_rosa'),('azul','t_azul'),('lilas','t_lilas'),('verde','t_verde')):
    fr=fit(cut(im07,b07.BOX[k]),58);fh=fr.shape[0]+(fr.shape[0]%2);cv2.imwrite(OUT+f'tapetes/peca_{nome}.png',cv2.cvtColor(fr[:fh] if fr.shape[0]>=fh else np.vstack([fr,np.zeros((fh-fr.shape[0],fr.shape[1],4),np.uint8)]),cv2.COLOR_RGBA2BGRA))
    A[f'tapetes/peca_{nome}']=[fr.shape[1],fh,fr.shape[1],fh,fr.shape[1]//2,fh-2,-1,-1]
# ---- Mamãe e retratos ----
ms=33.5/C['mamae'].shape[0];put('personagens/mamae',[fit(cut(b_lojas.load('01'),b_lojas.B01['mamae'],keep='largest'),scale=ms)])
for k in ('papai_feliz','papai_surpreso','papai_pensando','mamae_feliz','mamae_surpresa','mamae_pensando'):
    im=C['r_'+k][...,:3];cv2.imwrite(OUT+'retratos/'+k+'.png',cv2.cvtColor(cv2.resize(im,(192,int(192*im.shape[0]/im.shape[1])),interpolation=cv2.INTER_CUBIC),cv2.COLOR_RGB2BGR))
# ---- fachadas: mesma arte das lojas atuais com outra cor de telhado e toldo ----
def recolor(src,dst,hue):
    for suf in ('','_porta_aberta','_janelas'):
        im=cv2.imread(OUT+f'predios/{src}{suf}.png',cv2.IMREAD_UNCHANGED);hsv=cv2.cvtColor(im[...,:3],cv2.COLOR_BGR2HSV).astype(np.int32);H,S_=hsv[...,0],hsv[...,1]
        red=((H>=163)|(H<=8))&(S_>112)
        if suf!='_janelas':hsv[...,0]=np.where(red,hue,H);hsv[...,1]=np.where(red,np.clip(S_*.9,0,255),S_)
        out=np.dstack([cv2.cvtColor(hsv.astype(np.uint8),cv2.COLOR_HSV2BGR),im[...,3]]);cv2.imwrite(OUT+f'predios/{dst}{suf}.png',out)
        A[f'predios/{dst}{suf}']=None
recolor('loja_moveis','fliperama',122);recolor('floricultura','mercado',17)
s=open(os.path.join(ROOT,'index.html'),encoding='utf8').read();A2=json.loads(re.search(r'const A2=(\{.*?\});',s,re.S).group(1))
for suf in ('','_porta_aberta','_janelas'):A['predios/fliperama'+suf]=A2['predios/loja_moveis'+suf];A['predios/mercado'+suf]=A2['predios/floricultura'+suf]
json.dump(A,open(os.path.join(HERE,'A17.json'),'w'));print(len(A),'chaves')
items=[(k.split('/')[1][:20],cv2.cvtColor(cv2.imread(OUT+k+'.png',cv2.IMREAD_UNCHANGED),cv2.COLOR_BGRA2RGBA)) for k in A]
sheet(items,os.path.join(HERE,'conferencia.jpg'),cell=200,cols=9)
