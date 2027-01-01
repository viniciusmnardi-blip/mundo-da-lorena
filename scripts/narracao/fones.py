# Do texto aos sons, com a pronúncia do Brasil. O conversor erra em algumas
# palavras (pêra, torre, rolo, piloto...) e deixa o "l" de "sol" com som de L.
import re
from kokoro_onnx.tokenizer import Tokenizer
T=Tokenizer()
# palavra escrita -> (som que sai, som certo)
CERTO={
 'pera':('pˈɛɾæ','pˈeɾæ'),'peras':('pˈɛɾæ','pˈeɾæ'),'torre':('tˈɔxy','tˈoxy'),'topo':('tˈɔpʊ','tˈopʊ'),'rolo':('xˈɔlʊ','xˈolʊ'),
 'piloto':('pˌilˈɔtʊ','pˌilˈotʊ'),'reboco':('xˌebˈɔkʊ','xˌebˈokʊ'),'olho':('ˈɔljʊ','ˈoljʊ'),'controles':('kˌoŋtrˈoly','kˌoŋtrˈɔly'),
 'toldo':('tˈɔldʊ','tˈowdʊ'),'boutique':('bˌowtʃˈiky','bˌutʃˈiky'),'jeans':('ʒeˈɐ̃ŋs','dʒˈiŋs'),'slalom':('zlalˈoŋ','ˌezlˈaloŋ'),
 'videogame':('vˌideoɡˈɐ̃my','vˌidʒjoɡˈeɪmy'),'internet':('ˌiŋteɾənˈɛtʃ','ˌiŋteɾənˈɛtʃy'),'pet':('pˈɛtʃ','pˈɛtʃy'),'drift':('drˈiftʃ','drˈiftʃy'),
 'rock':('xˈɔk','xˈɔky'),'clôset':('klˈozɛtʃ','klˈozetʃy'),'leve-o':('lˈɛvjˈɔ','lˈɛvjʊ'),'último':('ˈultʃimʊ','ˈuwtʃimʊ'),'última':('ˈultʃimæ','ˈuwtʃimæ'),
 'pênalti':('pˈenæltʃi','pˈenaʊtʃy'),'super':('sˈʊper','sˈuper'),'super-heróis':('sˈʊpeɹeɾˈɔɪs','sˈuperˌeɾˈɔɪs'),
}
def certo(t,p):
    b=t.lower()
    for w,(a,c) in CERTO.items():
        if re.search(r'(?<![\w-])'+w+r'(?![\w-])',b):
            p=p.replace(a,c) if a in p else p
    if re.search(r'\b(a|uma|da|na) colher\b',b):p=p.replace('koljˈer','koljˈɛr').replace('kˌoljˈer','kˌoljˈɛr')
    if 'forma de bolo' in b:p=p.replace('fˈɔɾəmæ','fˈoɾəmæ')
    # sol, solte, volta, molde: no Brasil o "l" no fim da sílaba soa como "u"
    p=re.sub(r'(?<=[ɔaɛeou])l(?=$|[\s,.!?;:]|[bdfɡkmnpstvʃʒz])','w',p)
    # "jardim", "parque": sem a vogal que o conversor enfia depois do r (ja-ra-dim, pa-ra-que)
    return p.replace('ɾə','ɾ')
# Sílaba sozinha: "ce" se lê "cê", "ã" e "í" não são "til" nem "agudo".
SILABA=re.compile(r'^(Procure |Onde vai |)([^\W\d]{1,4})([.?!])$')
def fones(t):
    m=SILABA.match(t)
    if m and m[2].lower()!='e' and (m[1] or len(m[2])<4):
        x=m[2].lower()
        if x in('ã','í','es','ô'):return (T.phonemize(m[1].strip(),'pt-br').strip()+' ' if m[1] else '')+{'ã':'ˈɐ̃','í':'ˈi','es':'ˈes','ô':'ˈo'}[x]+m[3]
        if re.fullmatch(r'[^aeiouáéíóúâêôãõ]*es?',x) and x not in('de','me','se','que'):t=m[1]+x.replace('e','ê')+m[3]
        elif m[1] and re.fullmatch(r'[^aeiou]*e',x):t=m[1]+x.replace('e','ê')+m[3]
    return certo(t,T.phonemize(t,'pt-br'))
