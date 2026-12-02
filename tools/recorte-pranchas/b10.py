from cut import *
im10=load('10');im04=load('04')
S=1672/1400
def sc(b):return tuple(int(round(v*S)) for v in b)
BOX10={}
cols=[('1',170,308),('2',310,446),('3',448,583),('4',585,727)]
rows=[('abobora',166,250),('cenoura',252,336),('girassol',338,428),('milho',430,522),('morango',524,608),('tomate',610,700)]
for rn,y0,y1 in rows:
    for cn,x0,x1 in cols:BOX10[f'{rn}{cn}']=sc((x0+2,y0+2,x1-2,y1-2))
BOX10.update({k:sc(b) for k,b in {'amora':(760,152,870,236),'cogumelo':(880,152,995,236),'concha':(1003,152,1115,236),'flor':(1125,152,1238,236),'ovo':(1248,152,1362,236),
 'poste_on':(762,314,945,414),'poste_off':(962,314,1120,414),'banco':(1135,316,1362,414),'fonte_praca':(762,446,945,562),'fonte_jardim':(962,446,1120,562),'espantalho':(1137,446,1362,562),
 'placa':(762,594,935,696),'lanterna':(952,594,1080,696)}.items()})
BOX04={k:sc(b) for k,b in {'arvore':(80,604,225,708),'canteiro':(290,608,470,708),'girassois':(510,604,690,708),'cogumelos':(735,604,900,708),'cerejeira':(520,452,690,562),'macieira':(300,452,470,562)}.items()}
LARGEST={'amora','cogumelo','concha','flor','ovo','poste_on'}
def run():
    out={}
    for k,b in BOX10.items():out[k]=cut(im10,b,keep='largest' if k in LARGEST else 'all')
    for k,b in BOX04.items():out['g_'+k]=cut(im04,b)
    return out
if __name__=='__main__':
    o=run();sheet(list(o.items()),'cut_10.jpg',cell=150,cols=9)
