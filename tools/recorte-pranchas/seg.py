import sys,numpy as np,cv2
from scipy import ndimage as ndi
import os
B=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','docs','sprites','')
def load(name):
    import glob
    f=glob.glob(B+name+'*.png')[0];im=cv2.imread(f);return im
def fgmask(im):
    lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(np.int32)
    L,a,b=lab[...,0],lab[...,1]-128,lab[...,2]-128
    # fundo creme e sombras bege: L alto, croma baixa, matiz quente
    chroma=np.sqrt(a*a+b*b)
    bg=(L>205)&(chroma<26)&(a>-4)&(a<16)&(b>0)
    return ~bg
def comps(im,minw=26,minh=26,open_k=5,dil=9):
    fg=fgmask(im).astype(np.uint8)
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(open_k,open_k))
    op=cv2.morphologyEx(fg,cv2.MORPH_OPEN,k)
    dl=cv2.dilate(op,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(dil,dil)))
    lab,n=ndi.label(dl)
    out=[]
    for i,sl in enumerate(ndi.find_objects(lab)):
        y0,y1,x0,x1=sl[0].start,sl[0].stop,sl[1].start,sl[1].stop
        w,h=x1-x0,y1-y0
        if w<minw or h<minh:continue
        if w>im.shape[1]*.6 or h>im.shape[0]*.6:continue
        out.append((x0,y0,x1,y1))
    out.sort(key=lambda r:(round(r[1]/60),r[0]))
    return out
if __name__=='__main__':
    name=sys.argv[1];im=load(name);cs=comps(im)
    vis=im.copy()
    for i,(x0,y0,x1,y1) in enumerate(cs):
        cv2.rectangle(vis,(x0,y0),(x1,y1),(255,0,0),1)
        cv2.putText(vis,str(i),(x0+2,y0+16),cv2.FONT_HERSHEY_SIMPLEX,.55,(255,255,255),4);cv2.putText(vis,str(i),(x0+2,y0+16),cv2.FONT_HERSHEY_SIMPLEX,.55,(200,0,0),2)
    cv2.imwrite(f'seg_{name}.jpg',vis,[cv2.IMWRITE_JPEG_QUALITY,82])
    import json;json.dump(cs,open(f'seg_{name}.json','w'));print(len(cs))
