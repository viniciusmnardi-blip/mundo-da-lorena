# caixas de recorte das pranchas 01 (família), 02 (sala de games), 03 (boutique) e 08 (interiores das lojas)
from cut import *
S=1672/1400
def sc(b):return tuple(int(round(v*S)) for v in b)
B03={k:sc(b) for k,b in {'balcao':(690,125,845,205),'arara':(860,125,1015,205),'man_rosa':(1045,125,1165,205),'man_azul':(1205,125,1325,205),'man_amarelo':(700,250,830,335),
 'provador':(880,245,990,337),'espelho':(1060,245,1150,337),'sapatos':(1220,245,1345,337),'pilha':(700,370,825,457),'sofa':(865,370,1010,457),'luminaria':(1060,370,1140,460)}.items()}
B08={k:sc(b) for k,b in {'c_balcao':(35,482,250,585),'c_forno':(300,480,440,590),'c_vitrine':(40,628,250,722),'c_potes':(275,632,455,722),
 'f_balcao':(500,482,700,590),'f_prateleira':(735,480,880,590),'f_vasos':(500,628,705,722),'f_regador':(745,632,870,714),
 'm_balcao':(940,482,1140,590),'m_poltrona':(1165,487,1355,590),'m_armario':(950,625,1140,722),'m_luminaria':(1225,625,1305,722)}.items()}
B02={k:sc(b) for k,b in {'sofa':(775,157,970,264),'pufe':(1010,167,1120,257),'tv':(1190,154,1350,264),'console':(790,310,960,412),'estante':(1010,302,1150,420),'fliperama':(1225,302,1335,422),
 'tapete':(780,460,960,554),'led':(1020,467,1140,554),'posteres':(1190,462,1350,554),'mesinha':(810,600,950,702),'controle':(1020,614,1130,692),'papai_sofa':(40,330,296,615)}.items()}
B01={k:sc(b) for k,b in {'papai':(200,364,285,520),'papai_sentado':(815,380,900,520),'mamae':(205,537,285,692),'mamae_sentada':(812,547,898,692)}.items()}
R01={k:sc(b) for k,b in {'papai_feliz':(933,380,1058,512),'papai_surpreso':(1080,380,1205,512),'papai_pensando':(1228,380,1353,512),'mamae_feliz':(933,553,1058,686),'mamae_surpresa':(1080,553,1205,686),'mamae_pensando':(1228,553,1353,686)}.items()}
def run():
    o={}
    for name,B,pre in (('03',B03,'b_'),('08',B08,''),('02',B02,'g_'),('01',B01,'')):
        im=load(name)
        for k,b in B.items():o[pre+k]=cut(im,b)
    im=load('01')
    for k,b in R01.items():x0,y0,x1,y1=b;sub=im[y0:y1,x0:x1,::-1];o['r_'+k]=np.dstack([sub,np.full(sub.shape[:2],255,np.uint8)])
    return o
if __name__=='__main__':
    o=run();sheet(list(o.items()),'conferencia.jpg',cell=180,cols=10)
