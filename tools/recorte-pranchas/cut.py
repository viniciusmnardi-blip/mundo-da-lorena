import numpy as np,cv2,os,json
from scipy import ndimage as ndi
from seg import load
def bglike(im,Lmin=178,cmax=30):
    lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(np.int32)
    L,a,b=lab[...,0],lab[...,1]-128,lab[...,2]-128
    ch=np.sqrt(a*a+b*b)
    return (L>Lmin)&(ch<cmax)&(a>-5)&(a<17)&(b>-2)
def cut(im,box,Lmin=178,cmax=30,keep='all',erode=1,pad=3,minfrac=.02,shadow=.2,shc=26):
    x0,y0,x1,y1=box;sub=im[y0:y1,x0:x1]
    bg=bglike(sub,Lmin,cmax)
    # fundo = regiões bg-like ligadas à borda do recorte
    lab,n=ndi.label(bg)
    border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    isbg=np.isin(lab,list(border))
    if shadow:
        # sombra no chão: bege/rosado apagado encostado no fundo, só na faixa de baixo do recorte
        labc=cv2.cvtColor(sub,cv2.COLOR_BGR2LAB).astype(np.int32);L,a,b=labc[...,0],labc[...,1]-128,labc[...,2]-128;ch=np.sqrt(a*a+b*b)
        sh=(L>150)&(L<232)&(ch<shc)&(a>-3)&(a<20)&(b>-4)&(b<22)
        fy=np.where((~isbg).any(1))[0]
        if len(fy):
            lim=int(fy.max()-(fy.max()-fy.min())*shadow);band=np.zeros_like(sh);band[lim:]=True
            cand=(sh&band)|isbg;l3,_=ndi.label(cand);bl=set(np.unique(l3[isbg]))-{0};isbg=np.isin(l3,list(bl))
    fg=~isbg
    # tira restos pequenos soltos (brilhos, sombras) — mantém componentes grandes
    l2,n2=ndi.label(fg,structure=np.ones((3,3)))
    if n2==0:return None
    sizes=ndi.sum(fg,l2,range(1,n2+1));big=sizes.max()
    if keep=='largest':ok=[int(np.argmax(sizes))+1]
    else:ok=[i+1 for i,s in enumerate(sizes) if s>=big*minfrac]
    fg=np.isin(l2,ok)
    fg=ndi.binary_fill_holes(fg)&~(isbg&~ndi.binary_fill_holes(fg)) if False else fg
    if erode:fg=ndi.binary_erosion(fg,iterations=erode)
    ys,xs=np.where(fg)
    if len(xs)==0:return None
    a0,a1,b0,b1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    rgba=np.dstack([sub[...,::-1],(fg*255).astype(np.uint8)])[a0:a1,b0:b1]
    # suaviza a borda do alfa
    al=cv2.GaussianBlur(rgba[...,3],(0,0),.6);rgba[...,3]=np.where(rgba[...,3]>0,np.maximum(al,150),al*0).astype(np.uint8)
    return rgba
def sheet(items,out,cell=170,cols=8,bg=(60,90,110)):
    from PIL import Image,ImageDraw
    rows=(len(items)+cols-1)//cols;S=Image.new('RGB',(cols*cell,rows*(cell+14)),bg);d=ImageDraw.Draw(S)
    for i,(name,rgba) in enumerate(items):
        x,y=(i%cols)*cell,(i//cols)*(cell+14)
        if rgba is None:d.text((x+4,y+4),name+' VAZIO',fill=(255,80,80));continue
        im=Image.fromarray(rgba,'RGBA');k=min((cell-8)/im.width,(cell-8)/im.height,1.6);im2=im.resize((max(1,int(im.width*k)),max(1,int(im.height*k))),Image.LANCZOS)
        S.paste(im2,(x+(cell-im2.width)//2,y+(cell-im2.height)//2),im2);d.text((x+3,y+cell),f'{name} {im.width}x{im.height}',fill=(255,255,255))
    S.save(out,quality=88)
