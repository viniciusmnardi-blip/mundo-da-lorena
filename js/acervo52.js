// Acervo da 5.2: os objetos do mundo de cada personagem, no mesmo estilo modelado
// das outras coisas da vila. Quem já existia em Objetos, Vale ou Bonecos é só apontado.
// Uso: Acervo52.desenhar(c,id,x,y,lado) desenha centrado; Acervo52.nome(id) dá artigo e plural.
const Acervo52=(()=>{
 const tau=Math.PI*2,lados=[-1,1];
 const mel=0xe69957,cedro=0x985339,uva=0x704267,creme=0xffefd2,ouro=0xffbc38,ros=0xe65783,azul=0x5895dc,folha=0x4caa72,roxo=0xa174d5,menta=0x57d5bb,
  tinta=0x3d3a55,cinza=0xa9b2c6,prata=0xd6dcea,coral=0xff7a55,verm=0xe0413f,neve=0xfffaf0,noite=0x3a3f74,barro=0xc96a45,capim=0x7cc04a;
 // [artigo, nome, plural]. O nome vira fala: "Onde está o capacete?"
 const NOMES={
  controle:['o','controle','controles'],robo:['o','robô','robôs'],blocos:['a','torre de blocos','torres de blocos'],peca:['a','peça de montar','peças de montar'],dado:['o','dado','dados'],foguete:['o','foguete','foguetes'],fone:['o','fone','fones'],engrenagem:['a','engrenagem','engrenagens'],televisao:['a','televisão','televisões'],piao:['o','pião','piões'],
  vestido:['o','vestido','vestidos'],'chapéu':['o','chapéu','chapéus'],bolsa:['a','bolsa','bolsas'],sapato:['o','sapato','sapatos'],colar:['o','colar','colares'],laco:['o','laço','laços'],espelho:['o','espelho','espelhos'],cabide:['o','cabide','cabides'],bule:['o','bule','bules'],xicara:['a','xícara','xícaras'],
  cenoura:['a','cenoura','cenouras'],tomate:['o','tomate','tomates'],morango:['o','morango','morangos'],milho:['o','milho','milhos'],girassol:['o','girassol','girassóis'],regador:['o','regador','regadores'],pa:['a','pá','pás'],cesta:['a','cesta','cestas'],vaso:['o','vaso','vasos'],ancinho:['o','ancinho','ancinhos'],
  tijolo:['o','tijolo','tijolos'],martelo:['o','martelo','martelos'],capaceteObra:['o','capacete','capacetes'],colherPedreiro:['a','colher de pedreiro','colheres de pedreiro'],balde:['o','balde','baldes'],cone:['o','cone','cones'],lataTinta:['a','lata de tinta','latas de tinta'],trena:['a','trena','trenas'],cimento:['o','saco de cimento','sacos de cimento'],tabua:['a','tábua','tábuas'],
  pao:['o','pão','pães'],bolo:['o','bolo','bolos'],torta:['a','torta','tortas'],rolo:['o','rolo de massa','rolos de massa'],farinha:['a','farinha','farinhas'],ovo:['o','ovo','ovos'],forma:['a','forma de bolo','formas de bolo'],cupcake:['o','bolinho','bolinhos'],leite:['o','leite','leites'],
  lampada:['a','lâmpada','lâmpadas'],lanternaMao:['a','lanterna','lanternas'],pilha:['a','pilha','pilhas'],tomada:['a','tomada','tomadas'],poste:['o','poste','postes'],vela:['a','vela','velas'],interruptor:['o','interruptor','interruptores'],plugue:['o','plugue','plugues'],
  vinil:['o','disco','discos'],caixaSom:['a','caixa de som','caixas de som'],microfone:['o','microfone','microfones'],violao:['o','violão','violões'],tambor:['o','tambor','tambores'],piano:['o','piano','pianos'],nota:['a','nota musical','notas musicais'],pandeiro:['o','pandeiro','pandeiros'],
  estrela:['a','estrela','estrelas'],balao:['o','balão','balões'],lua:['a','lua','luas'],globoLuz:['o','globo de luz','globos de luz'],bandeirinhas:['a','bandeirinha','bandeirinhas'],unicornio:['o','unicórnio','unicórnios'],chapeuFesta:['o','chapéu de festa','chapéus de festa'],nuvem:['a','nuvem','nuvens'],
  capa:['a','capa','capas'],mascara:['a','máscara','máscaras'],escudo:['o','escudo','escudos'],raio:['o','raio','raios'],predio:['o','prédio','prédios'],cachorro:['o','cachorrinho','cachorrinhos'],arvore:['a','árvore','árvores'],
  pneu:['o','pneu','pneus'],pneuAzul:['o','pneu','pneus'],pneuOuro:['o','pneu','pneus'],lataAzul:['a','lata de tinta','latas de tinta'],lataVerde:['a','lata de tinta','latas de tinta'],adesivo:['o','adesivo','adesivos'],bandeiraXadrez:['a','bandeira','bandeiras'],trofeu43:['o','troféu','troféus'],chaveRoda:['a','chave','chaves'],capacetePiloto:['o','capacete','capacetes'],
  drone:['o','drone','drones'],pacote:['o','pacote','pacotes'],bateria:['a','bateria','baterias'],helice:['a','hélice','hélices'],controleDrone:['o','controle','controles'],heliponto:['o','heliponto','helipontos'],mapa:['o','mapa','mapas'],
  carrinho:['o','carrinho','carrinhos'],rampa:['a','rampa','rampas'],pontezinha:['a','ponte','pontes'],trem:['o','trem','trens'],posto:['a','bomba de gasolina','bombas de gasolina'],semaforo:['o','semáforo','semáforos'],caminhao:['o','caminhão','caminhões'],aviao:['o','avião','aviões'],
  botao:['o','botão','botões'],botaoAzul:['o','botão','botões'],botaoOuro:['o','botão','botões'],novelo:['o','novelo','novelos'],tesoura:['a','tesoura','tesouras'],carretel:['a','linha','linhas'],retalho:['o','retalho','retalhos'],agulha:['a','agulha','agulhas'],fita:['a','fita','fitas'],pincel:['o','pincel','pincéis'],paleta:['a','paleta de cores','paletas de cores'],lapis:['o','lápis','lápis'],tinta_vermelha:['a','tinta','tintas'],tinta_azul:['a','tinta','tintas'],
  frasco:['o','perfume','perfumes'],frascoAzul:['o','perfume','perfumes'],frascoLilas:['o','perfume','perfumes'],sabonete:['o','sabonete','sabonetes'],flor:['a','flor','flores'],esponja:['a','esponja','esponjas'],espuma:['a','espuma','espumas'],creme:['o','creme','cremes'],toalha:['a','toalha','toalhas'],shampoo:['o','xampu','xampus'],
  rosquinha:['a','rosquinha','rosquinhas'],rosquinhaCacau:['a','rosquinha','rosquinhas'],rosquinhaLimao:['a','rosquinha','rosquinhas'],rosquinhaMorango:['a','rosquinha','rosquinhas'],sorvete:['o','sorvete','sorvetes'],caixaRosquinha:['a','caixa de rosquinhas','caixas de rosquinhas'],cafe:['o','café','cafés'],cereja:['a','cereja','cerejas'],picole:['o','picolé','picolés'],taca:['a','taça de sorvete','taças de sorvete'],
  carro:['o','carro','carros'],macaco:['o','macaco de carro','macacos de carro'],volante:['o','volante','volantes'],farol:['o','farol','faróis'],placaCarro:['a','placa','placas'],oleo:['o','óleo','óleos'],
  carta:['a','carta','cartas'],cartaAzul:['a','carta','cartas'],cartaRosa:['a','carta','cartas'],caixote:['a','caixa','caixas'],presente:['o','presente','presentes'],caminhonete:['a','caminhonete','caminhonetes'],placa:['a','placa','placas'],caixa_correio:['a','caixa de correio','caixas de correio'],corda:['a','corda','cordas'],
  ossinho:['o','ossinho','ossinhos'],ossinhoAzul:['o','ossinho','ossinhos'],ossinhoRosa:['o','ossinho','ossinhos'],bola:['a','bola','bolas'],bolaA:['a','bola','bolas'],bolaO:['a','bola','bolas'],bolaTenis:['a','bolinha','bolinhas'],casinhaCao:['a','casinha','casinhas'],tigelaCao:['a','tigela','tigelas'],banheira:['a','banheira','banheiras'],escova:['a','escova','escovas'],patinho:['o','patinho','patinhos'],
  lenco:['o','lenço','lenços'],gravatinha:['a','gravatinha','gravatinhas'],coleira:['a','coleira','coleiras'],graveto:['o','graveto','gravetos'],discoCao:['o','disco','discos'],
  bolaFut:['a','bola','bolas'],luva:['a','luva','luvas'],apito:['o','apito','apitos'],trave:['a','trave','traves'],camisa:['a','camisa','camisas'],chuteira:['a','chuteira','chuteiras'],
  tunel:['o','túnel','túneis'],salto:['o','salto','saltos'],bandeirola:['a','bandeira','bandeiras'],medalha:['a','medalha','medalhas'],
  mapaTesouro:['o','mapa do tesouro','mapas do tesouro'],lupa:['a','lupa','lupas'],joia:['a','joia','joias'],coroa:['a','coroa','coroas'],moeda:['a','moeda','moedas'],chaveOuro:['a','chave','chaves'],bauTesouro:['o','baú','baús'],
  letraA:['a','letra A','letras'],letraE:['a','letra E','letras'],letraL:['a','letra L','letras'],letraO:['a','letra O','letras'],livro:['o','livro','livros'],lousa:['a','lousa','lousas'],mochila:['a','mochila','mochilas'],globo:['o','globo','globos'],maca:['a','maçã','maçãs'],regua:['a','régua','réguas'],
  galinha:['a','galinha','galinhas'],vaca:['a','vaca','vacas'],pato:['o','pato','patos'],coelho:['o','coelho','coelhos'],feno:['o','feno','fenos'],
  sol:['o','sol','sóis'],'guarda-chuva':['o','guarda-chuva','guarda-chuvas'],cachecol:['o','cachecol','cachecóis'],cogumelo:['o','cogumelo','cogumelos'],folhaSeca:['a','folha','folhas'],bota:['a','bota','botas'],chuva:['a','chuva','chuvas'],arcoiris:['o','arco-íris','arco-íris'],
  ursinho:['o','ursinho','ursinhos'],brinquedo_boneca:['a','boneca','bonecas'],foto:['a','foto da família','fotos da família'],coracao:['o','coração','corações'],banana:['a','banana','bananas'],pera:['a','pera','peras']
 };
 // Bichos e pessoas vêm dos bonecos; estes ids passam direto.
 const BICHOS=new Set(['unicornio','cachorro','galinha','vaca','pato','coelho','gato','una','joe','kurt','otto','aila','teslinha']);
 const DE_OBJETOS=new Set(['robo','piao','vestido','chapéu','espelho','bule','xicara','cenoura','tomate','morango','milho','girassol','regador','cesta','vaso','pao','bolo','farinha','ovo','cupcake','leite','poste','vela','piano','estrela','lua','trofeu43','carrinho','trem','aviao','paleta','tinta_vermelha','tinta_azul','sabonete','flor','creme','shampoo','rosquinha','rosquinhaCacau','rosquinhaLimao','rosquinhaMorango','sorvete','cereja','presente','placa','caixa_correio','bola','bolaA','bolaO','banheira','coroa','globo','maca','sol','guarda-chuva','cachecol','cogumelo','chuva','arcoiris','ursinho','brinquedo_boneca','coracao','banana','pera']);
 const TROCA={arvore:'tree0'};
 // ---------------------------------------------------------------- modelagem
 const desenhos={};
 // Cada desenho recebe as ferramentas da malha e mais algumas para peças de frente.
 function ferramentas(m){
  const {box,rod,ball,cone,post,face,group}=m;
  // Vira a peça para quem olha: x para a direita, z para cima e y na direção da tela.
  const frente=(fn,z=8,k=1,giro=0,pitch=.56)=>group(0,0,z,0,fn,k,pitch,giro);
  const moeda=(x,z,r,d,c,n=20,y=0)=>rod([x,y,z],[x,y+d,z],r,c,n);
  // Figura recortada a partir do centro (estrela, coração, folha).
  const leque=(p,c,d=2,lado=c,y=0,cx=0,cz=0)=>p.forEach((v,i)=>{const w=p[(i+1)%p.length];face([[v[0],y,v[1]],[w[0],y,w[1]],[cx,y+d*.45,cz]],c);face([[v[0],y,v[1]],[w[0],y,w[1]],[w[0],y-d,w[1]],[v[0],y-d,v[1]]],Volume.shade(lado,-.2))});
  const estrela=(x,z,r,c,y=1)=>leque(Array.from({length:10},(_,i)=>{const a=tau*i/10,q=i%2?r*.5:r;return [x+q*Math.sin(a),z+q*Math.cos(a)]}),c,1.2,c,y,x,z);
  const anel=(x,z,r,g,c,n=18,y=0,de=0,ate=tau)=>{for(let i=0;i<n;i++){const a=de+(ate-de)*i/n,b=de+(ate-de)*(i+1)/n;rod([x+r*Math.cos(a),y,z+r*Math.sin(a)],[x+r*Math.cos(b),y,z+r*Math.sin(b)],g,Array.isArray(c)?c[i%c.length]:c,6)}};
  const flor=(x,y,z,c,r=1)=>{for(let i=0;i<5;i++)ball(x+r*Math.cos(tau*i/5),y,z+r*Math.sin(tau*i/5),r*.75,r*.5,r*.75,c,6,4);ball(x,y+r*.4,z,r*.6,r*.5,r*.6,ouro,6,4)};
  // Meia esfera com a boca para baixo.
  const cupula=(x,y,z,r,h,c,n=18)=>{for(let i=0;i<7;i++){const a=i/7*Math.PI/2,b=(i+1)/7*Math.PI/2;cone(x,y,z+h*Math.sin(a),r*Math.cos(a),r*Math.cos(b)+.01,h*(Math.sin(b)-Math.sin(a)),c,n)}};
  return {frente,moeda,leque,estrela,anel,flor,cupula};
 }
 const D=(ids,fn)=>{for(const id of [].concat(ids))desenhos[id]=fn};
 // ----- Papai Vini
 D('controle',({ball,rod,box},{frente,moeda})=>frente(()=>{
  box(0,0,-4,15,4,8,roxo,2);for(const k of lados){ball(k*8,0,-2,4.6,3,5,roxo,10,6);ball(k*8.6,0,-6,3.3,2.6,3.6,roxo,8,5)}
  box(-6,2,-1,5,1.6,1.7,neve,.4);box(-6,2,-2.65,1.7,1.6,5,neve,.4);
  [[6,2.6,ouro],[8.5,0,ros],[6,-2.6,menta],[3.5,0,azul]].forEach(([x,z,c])=>moeda(x,z,1.35,3.8,c,10));
  moeda(-1.6,-1.6,1.5,4,tinta,12);box(0,2,1.6,4,1,1.2,creme,.4);
 },7));
 D('blocos',({box})=>{[[-4.6,0,0,ros],[4.6,0,0,azul],[0,.4,8.4,ouro]].forEach(([x,y,z,c])=>{box(x,y,z,8.6,8.6,8.2,c,.9);box(x,y+4.2,z+2,4,.6,4.2,creme,.5)});});
 D('peca',({box,post})=>{box(0,0,0,18,10,7,verm,.7);for(const x of [-5.6,0,5.6])for(const y of [-2.4,2.4])post(x,y,7,1.75,1.7,0xff7470,12)});
 D('dado',({box,ball},{})=>{box(0,0,0,13,13,13,neve,1.8);ball(0,6.4,6.5,1.5,.7,1.5,verm);for(const a of lados)for(const b of lados)ball(a*3.4,6.4,6.5+b*3.4,1.4,.7,1.4,verm);for(const k of lados)ball(k*3,k*2.6,13,1.5,1.5,.6,tinta)});
 D('foguete',({cone,ball,box,rod,group},{moeda})=>{cone(0,0,3,3.4,4.8,6,neve,14);cone(0,0,9,4.8,3.4,7,neve,14);cone(0,0,16,3.5,.2,5.6,verm,14);cone(0,0,1.6,2.4,3.2,1.6,tinta,12);rod([0,3.6,11],[0,5,11],2.2,ouro,14);rod([0,4.6,11],[0,5.3,11],1.5,azul,14);
  for(const a of [0,1,2])group(0,0,0,a*tau/3+.5,()=>box(6,0,0,4,1.3,7,verm,.6));cone(0,0,-3,.2,1.9,4.4,ouro,8)});
 D('fone',({box,ball},{frente,anel,moeda})=>frente(()=>{anel(0,0,7.4,1.25,tinta,16,0,.1,Math.PI-.1);for(const k of lados){ball(k*7.4,0,-3,2.7,3,4.2,ros,10,6);ball(k*5.8,0,-3,1.7,2.4,3.5,tinta,8,5)}},7));
 D('engrenagem',({box,group},{frente,moeda})=>frente(()=>{for(let i=0;i<8;i++)group(0,0,0,0,()=>box(0,1.4,5.4,3.6,2.8,3.4,ouro,.5),1,0,i*tau/8);moeda(0,0,6.6,2.8,ouro,20);moeda(0,0,4.4,3.3,0xffd978,18);moeda(0,0,2.2,3.7,cedro,14)},8.5));
 D('televisao',({box,ball,rod},{})=>{box(0,0,1.5,20,7,13,tinta,1.2);box(0,3.4,3.4,17,.8,9.4,0x69c6ec,.5);ball(0,4,7.6,2.6,.5,2.6,ouro,10,5);for(const k of lados){box(k*5,0,0,3,5,1.8,cedro,.4);rod([0,0,14],[k*5,0,20],.5,cinza)}});
 // ----- Mamãe Ro
 D('bolsa',({box,ball},{frente,anel})=>frente(()=>{box(0,0,-7,17,6,11,ros,1.8);box(0,1,-1,17.6,5.6,5,0xf98bb0,1.6);ball(0,4.2,-1.4,1.7,.8,1.7,ouro);anel(0,4,5,1,ouro,12,0,0,Math.PI)},8));
 D('sapato',({ball,box,rod},{flor})=>{ball(4.4,0,3,6.2,4.2,3.1,ros,12,7);ball(-3.4,0,5.2,6.4,3.8,3.9,ros,12,7);ball(-3.4,0,8,4.8,2.7,1.5,uva,12,5);rod([-7,0,4.6],[-7.6,0,0],2.4,uva,10,1.5);box(5,0,0,10.6,6.4,1.1,uva,.5);flor(5.4,3.6,5.2,creme,1.7)});
 D('colar',({ball},{frente})=>frente(()=>{for(let i=0;i<=12;i++){const a=Math.PI*(1+i/12);ball(7.6*Math.cos(a),0,3+8.4*Math.sin(a),1.35,1.35,1.35,creme,8,5)}for(const k of lados)ball(k*6.8,0,5.8,1.2,1.2,1.2,creme,8,5);ball(0,1,-7.6,2.7,1.6,3,ros,8,5);ball(-.8,2.2,-6.6,.7,.5,.8,neve)},8));
 D('laco',({ball,rod,box},{frente})=>frente(()=>{for(const k of lados){rod([k*1,0,0],[k*8.4,0,1.2],1.7,ros,10,4.8);ball(k*8.6,0,1.2,1.4,3.2,4.7,0xf98bb0,8,5);rod([k*.8,0,-1],[k*5,0,-8],1.7,ros,6,2.4)}ball(0,1,0,2.5,2.4,2.7,uva,10,6)},8));
 D('cabide',({rod},{frente,anel})=>frente(()=>{for(const k of lados)rod([0,0,3.4],[k*9.4,0,-3],1.2,mel,8);rod([-9.4,0,-3],[9.4,0,-3],1.2,mel,8);rod([0,0,3],[0,0,5.6],.7,cinza);anel(0,7.6,2.1,.7,cinza,10,0,-Math.PI/2,Math.PI);for(const k of lados)rod([k*6,0,-3.2],[k*6,0,-5],.9,ros)},6.5));
 // ----- Tia Juh
 D('pa',({rod,box,ball},{frente,anel})=>frente(()=>{rod([0,0,-1],[0,0,9],1.1,mel,8);box(0,0,9,6,2,2,mel,.7);box(0,0,-7,8,1.8,7,cinza,1);rod([0,.4,-6.4],[0,.4,-9.4],3.8,cinza,8,.5);box(0,1,-6,1,.6,5,prata,.2)},8.5,1,.32));
 D('ancinho',({rod,box},{frente})=>frente(()=>{rod([0,0,-3],[0,0,10],1,mel,8);box(0,0,-4.4,12,2,2,verm,.5);for(let i=-2;i<=2;i++)rod([i*2.6,0,-4],[i*2.6,1.4,-8.4],.75,verm,6)},8.5,1,.3));
 // ----- Tio Vitorinho
 D('tijolo',({box})=>{box(0,0,0,18,9,8,barro,.7,0xe08a5e);for(const x of [-5,0,5])box(x,0,7.7,3.2,4.4,.5,0x7d3a2a,.4)});
 D('martelo',({rod,box},{frente})=>frente(()=>{rod([0,0,-9],[0,0,4.6],1.35,mel,8);box(-1,0,3.6,11,4.6,4.8,0x7a88a8,.8);box(5.6,0,3.1,2.4,5.6,5.8,cinza,.6);rod([-6,0,6.4],[-9.6,0,4.2],1.6,0x7a88a8,8,.5)},8.5,1,-.35));
 D('capaceteObra',({ball,cone,box,post})=>{post(0,0,1,9.4,1.4,ouro,18);cone(0,5.8,1,5.6,5,1.5,ouro,12,.7);ball(0,0,2.2,7.9,7.6,8.4,ouro,16,9);for(const x of [-3.4,0,3.4])ball(x,0,3.4,1,7.7,8.1-Math.abs(x)*.3,0xffd978,6,9)});
 D('colherPedreiro',({rod,face,ball},{frente,leque})=>frente(()=>{leque([[-6,1],[6,1],[0,-10]],prata,1.4,cinza,1,0,-2);rod([0,0,1],[0,0,4],.9,cinza);rod([0,0,4],[0,0,10.6],1.7,mel,8);ball(0,0,10.6,1.8,1.8,1.4,cedro)},8.5,1,.35));
 D('balde',({cone,post},{anel,frente})=>{cone(0,0,0,5.4,7.6,11,azul,16);post(0,0,10.6,8.2,1.4,0x86b4ec,16);post(0,0,11.8,6.8,.4,noite,16);anel(0,11.4,8,.6,cinza,12,0,0,Math.PI)});
 D('cone',({box,cone})=>{box(0,0,0,16,16,2,coral,.8);cone(0,0,2,6,4.4,5,coral,14);cone(0,0,7,4.4,3,4.4,neve,14);cone(0,0,11.4,3,1.1,6,coral,14)});
 const lata=(cor,claro)=>({post,ball,cone},{anel,estrela,frente})=>{post(0,0,0,7,12.4,prata,18);post(0,0,2.6,7.25,7.2,cor,18);post(0,0,12.2,7.4,1,cinza,18);post(0,0,13.1,6.4,.4,cor,18);ball(3.6,6.2,10.6,1.6,1.4,2.6,cor);ball(2,1,13.4,2.4,2,.5,claro);anel(0,12.8,7.2,.5,cinza,12,-1,0,Math.PI)};
 D('lataTinta',lata(verm,0xff8a80));D('lataAzul',lata(azul,0x9cc8fa));D('lataVerde',lata(folha,0x9be0aa));
 D('trena',({box,ball,rod},{frente,moeda})=>frente(()=>{box(-2,0,-6,13,6,12,ouro,2.2);moeda(-2,0,4,3.8,tinta,16);moeda(-2,0,2.2,4.4,ouro,14);box(8,1,-6,9,1.4,3,neve,.2);for(const x of [5.4,7.8,10.2])box(x,1.8,-5,.6,.5,1.8,verm);box(12.6,1,-7,1.2,2,4.6,cinza,.2)},7));
 D('cimento',({box,ball},{})=>{box(0,0,0,14,8,15,0xd8cfc3,2.4);box(0,0,14,13,5,2.4,0xb9ad9d,.6);box(0,4,4,11,.7,6.4,azul,.6);box(0,4.6,6.2,8,.5,2,neve,.3)});
 D('tabua',({box})=>{for(let i=0;i<3;i++){box((i%2)*2-1,i*.4,i*3.6,20,7,3.2,[0xd9965a,mel,0xf0b87a][i],.4);for(const k of lados)box((i%2)*2-1+k*7,3.6+i*.4,i*3.6+1.1,1,.5,1,cedro)}});
 // ----- Vovó Jô
 D('torta',({cone,post,ball},{})=>{cone(0,0,0,6.4,8.6,4.4,0xd98a44,18);post(0,0,4.2,9,1.2,mel,18);post(0,0,5.2,7.4,.5,verm,18);for(let i=0;i<14;i++){const a=tau*i/14;ball(8.2*Math.cos(a),8.2*Math.sin(a),5.4,1.5,1.5,1.2,0xf0b46e,6,4)}for(let i=-1;i<=1;i++){ball(i*4,0,5.8,1,7,.8,0xf0b46e,6,4);ball(0,i*4,6,7,1,.8,0xf6c98a,6,4)}});
 D('rolo',({rod},{frente})=>frente(()=>{rod([-7,0,0],[7,0,0],3.3,mel,14);for(const k of lados){rod([k*7,0,0],[k*8,0,0],2.2,cedro,10);rod([k*8,0,0],[k*11.6,0,0],1.4,verm,10,1.7)}},7,1,.5));
 D('forma',({cone,post,ball})=>{cone(0,0,0,6.8,9,6.4,0x7f8db0,18);post(0,0,6.2,9.6,1,cinza,18);post(0,0,7,8.2,.4,0xf2c98b,18);cone(0,0,6.6,2.6,2,2.6,cinza,12);post(0,0,9,1.2,.3,noite,10)});
 // ----- Vovô Airton
 D('lampada',({ball,cone,post,rod},{frente})=>{post(0,0,0,2.4,1.4,tinta,12);for(let i=0;i<3;i++)post(0,0,1.2+i*1.5,3.3-i*.1,1.2,i%2?cinza:prata,14);cone(0,0,5.6,3.2,5.4,3.4,0xffe37a,14);ball(0,0,12,6.7,6.6,6.7,0xffe37a,16,9);rod([-1.6,6,9.6],[0,6.7,12.6],.45,coral);rod([1.6,6,9.6],[0,6.7,12.6],.45,coral);ball(-2.6,4.8,14.6,1.4,.7,1.7,neve)});
 D('lanternaMao',({rod,box},{frente})=>frente(()=>{rod([-9,0,0],[2.6,0,0],2.6,verm,14);rod([-9.8,0,0],[-8.4,0,0],2.8,tinta,14);rod([2.4,0,0],[7,0,0],2.8,tinta,14,4.9);rod([6.8,0,0],[8,0,0],5,cinza,16);rod([8,0,0],[8.6,0,0],4.2,0xfff0a0,16);box(-3,2,-.7,3.4,1.8,1.6,ouro,.5)},7,1.06,.42));
 D('pilha',({post})=>{post(0,0,0,5,1,cinza,16);post(0,0,1,5.2,8.2,0x2f9e76,16);post(0,0,9,5.2,4.4,ouro,16);post(0,0,13.3,4.6,.8,cinza,16);post(0,0,14,2,1.8,prata,12)});
 D('tomada',({box,ball},{frente,moeda})=>frente(()=>{box(0,0,-7.6,15,2.6,15.2,neve,1.2);moeda(0,0,5,2.6,0xe7ddcf,18);for(const [x,z] of [[-2.3,0],[2.3,0],[0,-1.8]])moeda(x,z,.95,3.2,tinta,10);for(const k of lados)moeda(0,k*6,.6,1.7,cinza,8)},8));
 D('interruptor',({box,ball},{frente,moeda})=>frente(()=>{box(0,0,-7.6,13,2.6,15.2,neve,1.2);box(0,1.6,-4.4,6.4,1.8,8.8,0xe7ddcf,.7);box(0,2.4,-.4,5.2,2.4,4.4,ouro,.7);moeda(0,6,.55,1.7,cinza,8);moeda(0,-6,.55,1.7,cinza,8)},8));
 D('plugue',({box,rod},{frente})=>frente(()=>{box(0,0,-4,9,6,7.4,azul,1.6);for(const k of lados)rod([k*2.2,0,3],[k*2.2,0,7.6],.85,cinza,8);rod([0,0,-4],[0,0,-7],1.4,tinta,8);rod([0,0,-7],[5,0,-9.4],1,tinta,8);rod([5,0,-9.4],[9.4,0,-7],1,tinta,8)},9));
 // ----- Tio Matheus
 D('vinil',({},{frente,moeda})=>frente(()=>{moeda(0,0,9.2,1.2,tinta,28);moeda(0,0,7.4,1.5,0x55517a,26);moeda(0,0,6.6,1.8,tinta,26);moeda(0,0,3.6,2.2,coral,20);moeda(0,0,.8,2.7,neve,10)},8.6));
 D('caixaSom',({box},{moeda})=>{box(0,0,0,13,9,19,tinta,1);for(const [z,r] of [[6,4.6],[14,3]]){const f=y=>[0,y,z];moeda(0,z,r,5.2,cinza,18);moeda(0,z,r*.82,5.6,0x55517a,18);moeda(0,z,r*.36,6.2,ouro,12)}});
 D('microfone',({rod,ball,post},{frente})=>frente(()=>{rod([0,0,-9],[0,0,2.4],1.5,tinta,10,2.3);rod([0,0,2.2],[0,0,3.6],3.2,ouro,12);ball(0,0,6.6,4.2,4,4.3,cinza,12,8);for(const x of [-2,0,2])ball(x,3.2,6.6,.35,.9,3,prata,5,5);rod([0,2,-2],[0,2.6,-2],.8,verm,8)},9,1,-.38));
 D('violao',({ball,rod,box},{frente,moeda})=>frente(()=>{moeda(0,-5,5.8,3,mel,20);moeda(0,1,4.4,3,mel,18);moeda(0,-2.4,2.2,3.5,cedro,16);box(0,2.4,2.6,2.2,1.4,9,cedro,.3);box(0,2.2,11,3.4,1.6,3.6,uva,.6);box(0,3.2,-7,4.6,.8,1,uva,.2);for(const x of [-.6,.6])rod([x,4,-6.6],[x,4,12],.18,neve,4)},8.6,.92,-.34));
 D('tambor',({post,rod,ball,cone})=>{post(0,0,0,8.4,1.4,ouro,18);post(0,0,1.2,8,7.6,verm,18);post(0,0,8.6,8.4,1.4,ouro,18);post(0,0,9.8,7.6,.6,neve,18);for(let i=0;i<8;i++){const a=tau*i/8,b=tau*(i+.5)/8;rod([8.2*Math.cos(a),8.2*Math.sin(a),1.4],[8.2*Math.cos(b),8.2*Math.sin(b),8.8],.35,creme,5)}for(const k of lados){rod([k*1.5,1,11.2],[k*9,-2,15.6],.65,mel);ball(k*1.4,1,11.2,1.2,1.2,1.2,cedro)}});
 D('nota',({ball,rod,box},{frente})=>frente(()=>{for(const k of lados){ball(k*4.6-1.4,0,-6.6+k*.6,3.2,2.2,2.5,roxo,10,6);rod([k*4.6+1.2,0,-6.2],[k*4.6+1.2,0,6+k*.8],.85,roxo,8)}rod([-3.4,0,5.2],[5.8,0,6.8],1.7,roxo,8)},8));
 D('pandeiro',({ball},{frente,anel,moeda})=>frente(()=>{moeda(0,0,7.6,2.4,creme,22);anel(0,0,8,1.5,verm,20,1.4);for(let i=0;i<6;i++){const a=tau*i/6+.3;moeda(8*Math.cos(a),8*Math.sin(a),1.6,3.6,ouro,10)}},8.4));
 // ----- Tia Bárbara
 D('balao',({ball,cone,rod},{})=>{ball(0,0,15,6.8,6.6,7.8,ros,14,9);cone(0,0,6.4,1.6,.4,1.4,ros,8);rod([0,0,6.4],[1.4,0,3],.35,creme,5);rod([1.4,0,3],[-.6,0,0],.35,creme,5);ball(-2.6,5,17.6,1.4,.7,2,0xffc4da)});
 D('globoLuz',({ball,rod,face})=>{rod([0,0,16],[0,0,20],.5,cinza);const n=12,l=8;for(let j=0;j<l;j++)for(let i=0;i<n;i++){const p=(a,b)=>[7.6*Math.cos(a)*Math.cos(b),7.6*Math.sin(a)*Math.cos(b),8.4+7.6*Math.sin(b)],a=tau*i/n,b=Math.PI*(j/l-.5),da=tau/n,db=Math.PI/l;face([p(a,b),p(a+da,b),p(a+da,b+db),p(a,b+db)],[prata,0xb9a5ee,0x8fd8ee,0xf6a8c8,0xffe08a][(i*3+j*2)%5],.08)}});
 D('bandeirinhas',({rod,face},{frente})=>frente(()=>{for(let i=-2;i<2;i++)rod([i*5.4,0,5-(2.2-Math.abs(i))*1],[(i+1)*5.4,0,5-(2.2-Math.abs(i+1))*1],.5,neve,5);[ros,ouro,azul,folha].forEach((c,i)=>{const x=(i-1.5)*5.4,z=3.3+Math.abs(i-1.5)*.7;face([[x-2.4,.6,z],[x+2.4,.6,z],[x,.6,z-8]],c,.12)})},7));
 D('chapeuFesta',({cone,ball},{})=>{cone(0,0,0,7.2,4.8,5,roxo,16);cone(0,0,5,4.8,2.7,4.6,ouro,16);cone(0,0,9.6,2.7,.5,5,roxo,16);ball(0,0,15.4,2.3,2.3,2.2,ros);for(let i=0;i<10;i++)ball(7.2*Math.cos(tau*i/10),7.2*Math.sin(tau*i/10),.8,1.5,1.5,1.1,ros,6,4)});
 D('nuvem',({ball})=>{for(const [x,z,r] of [[-6,5,4.6],[6,5,4.8],[-2,8.4,5.4],[3.4,8,4.8],[0,4.4,5]])ball(x,0,z,r,r*.8,r*.92,0xe9f4ff,11,7)});
 // ----- Primo Romeuzinho
 D('capa',({face,ball,box},{frente,leque})=>frente(()=>{for(let i=-3;i<3;i++){const p=(k)=>[[k*1.5,1.2+(k%2)*.9,7],[k*3,1.2+(k%2)*1.8,-9]],[a,b]=p(i),[c,d]=p(i+1);face([a,c,d,b],i%2?verm:0xf2605a,.1)}box(0,1.6,6,11,3,2.4,ouro,1);ball(0,3.6,7.2,1.7,1,1.7,azul)},9));
 D('mascara',({ball},{frente,leque,moeda})=>frente(()=>{const p=[];for(let i=0;i<24;i++){const a=tau*i/24,s=Math.sin(a),k=Math.cos(a);p.push([10.5*k,(5.4+(Math.abs(k)>.7?1.6:0))*s+(Math.abs(k)<.3&&s<0?2.4:0)])}leque(p,azul,2.4,noite,1);for(const k of lados)ball(k*4.4,1.8,.6,2.7,1.2,2,neve,12,6);for(const k of lados)ball(k*9.4,1.4,4,1.4,.9,1.4,ouro)},6.5));
 D('escudo',({},{frente,leque,estrela})=>frente(()=>{const f=k=>[[-7,7],[0,8.4],[7,7],[7.4,0],[4.6,-5.6],[0,-9],[-4.6,-5.6],[-7.4,0]].map(([x,z])=>[x*k,z*k]);leque(f(1.1),ouro,2.4,cedro,0);leque(f(.86),azul,1.6,noite,1.4);estrela(0,0,4.6,ouro,3)},8.6));
 D('raio',({face},{frente})=>frente(()=>{const p=[[2,10],[-6,-1],[-.6,-1],[-3,-10],[6.4,2.4],[1,2.4],[5,10]];const y=1.4;for(const t of [[0,1,2,5,6],[2,3,4,5]])face(t.map(i=>[p[i][0],y,p[i][1]]),ouro,.14);p.forEach((v,i)=>{const w=p[(i+1)%p.length];face([[v[0],y,v[1]],[w[0],y,w[1]],[w[0],-1.4,w[1]],[v[0],-1.4,v[1]]],0xe08a1e)})},8.6));
 D('predio',({box,cone})=>{box(-4.4,0,0,8,8,15,0x7f8fd0,.4);box(4.4,1,0,8,8,20,coral,.4);for(let j=0;j<4;j++)for(const x of [-6,-2.8])if(j<3)box(x,4.1,2+j*4,1.9,.5,2.5,0xffe89a);for(let j=0;j<4;j++)for(const x of [2.8,6])box(x,5.1,2.4+j*4.3,1.9,.5,2.6,0xffe89a);cone(4.4,1,20,1,.2,4,cinza,6)});
 // ----- Tio Japa
 const pneu=(aro)=>({rod},{moeda,frente})=>frente(()=>{moeda(0,0,9,4.8,tinta,22);moeda(0,0,7.4,5.2,0x565272,20);moeda(0,0,5.6,5.6,aro,18);moeda(0,0,4.4,5.8,Volume.shade(aro,.35),16);for(let i=0;i<5;i++){const a=tau*i/5+.3;rod([0,6,0],[5*Math.cos(a),6,5*Math.sin(a)],1,aro,6)}moeda(0,0,1.7,6.8,neve,10)},8.6,1,0,.34);
 D('pneu',pneu(prata));D('pneuAzul',pneu(azul));D('pneuOuro',pneu(ouro));
 D('adesivo',({box},{frente,leque})=>frente(()=>{const n=16,f=k=>Array.from({length:n},(_,i)=>{const a=tau*i/n;return [(i%2?8.4:9.8)*k*Math.sin(a),(i%2?8.4:9.8)*k*Math.cos(a)]});leque(f(1),neve,1.4,cinza,0);leque(f(.84),ros,.8,ros,.8);const s=[[1.6,6],[-4,-.6],[-.4,-.6],[-2,-6],[4.4,1.4],[.8,1.4],[3.4,6]];const {face}=F.m;for(const t of [[0,1,2,5,6],[2,3,4,5]])face(t.map(i=>[s[i][0],2.6,s[i][1]]),ouro,.2)},8.6));
 D('bandeiraXadrez',({rod,ball,face},{frente})=>frente(()=>{rod([-8,0,-10],[-8,0,9],.8,mel,8);ball(-8,0,9.6,1.4,1.4,1.4,ouro);const z=(i,j)=>[-7.4+i*3.4,.6+Math.sin(i*1.3)*1.1,8-j*3+Math.sin(i*1.1)*.7];for(let i=0;i<5;i++)for(let j=0;j<4;j++)face([z(i,j),z(i+1,j),z(i+1,j+1),z(i,j+1)],(i+j)%2?tinta:neve,.1)},9.4,.95));
 D('chaveRoda',({rod,box},{frente,moeda,anel})=>frente(()=>{rod([0,0,-6],[0,0,5],1.8,0x8b97b5,8);anel(0,7.6,3,1.4,0x8b97b5,10,0,2.2,tau+.9);anel(0,-8,2.6,1.3,0x8b97b5,12)},9,1,.5));
 D('capacetePiloto',({ball,box,rod,post},{})=>{ball(0,0,8,8.2,8.2,8.2,verm,16,10);post(0,0,.6,6.6,2,tinta,16);ball(0,3.6,7.6,7.2,5.8,3,tinta,16,8);ball(-2.2,8.6,8.4,2.4,.9,.8,0x8fd8ee);for(const x of [-1.6,1.6])ball(x,-.4,8.8,1,7.8,7.9,neve,6,10)});
 // ----- Tio Alexandre
 D('drone',({box,rod,ball,post,face})=>{box(0,0,4,10,9,5,neve,1.8);ball(0,4.4,6,2.4,1.6,2,tinta);ball(0,5.8,6,1.1,.6,1.1,0x69c6ec);box(0,0,8.6,5,5,.8,azul,.4);for(const a of lados)for(const b of lados){rod([a*4,b*3,7],[a*9.4,b*7.4,8.6],1,tinta,8);post(a*9.4,b*7.4,7.6,1.5,2.6,coral,10);post(a*9.4,b*7.4,10.4,5,.4,0x9fdcee,16)}for(const k of lados)rod([k*4.4,-4,1],[k*4.4,4,1],.7,tinta)});
 D('pacote',({box})=>{box(0,0,0,16,12,11,0xcf9258,.5,0xe2ac74);box(0,0,.2,3.4,12.5,11.1,0xf6dcae,.2);box(4.6,6,2,4,.4,3,neve)});
 D('caixote',({box})=>{box(0,0,0,16,12,12,0xc17f48,.4,0xd99a60);for(const z of [.2,9.6])box(0,6,z,16.6,.9,2.3,0xe7b37e,.2);for(const k of lados)box(k*7,6,1,2.2,1,10,0xe7b37e,.2)});
 D('bateria',({box},{frente})=>{box(0,0,0,16,8,12,tinta,1);box(0,4,2,12,.6,7,0x5bd08a,.4);for(const k of lados)box(k*4.6,0,12,3,3,2,k<0?verm:cinza,.4);box(-3,4.5,3,1.6,.4,5,neve);box(0,4.5,3,1.6,.4,5,neve);box(3,4.5,3,1.6,.4,5,neve)});
 D('helice',({ball},{frente,moeda})=>frente(()=>{for(let i=0;i<3;i++){const a=tau*i/3+.5;F.m.group(0,0,0,0,()=>ball(0,1,5.6,2.3,.8,5.4,coral,8,6),1,0,a)}moeda(0,0,2.5,3,tinta,14);moeda(0,0,1.2,3.6,ouro,10)},8.4));
 D('controleDrone',({box,rod,ball},{frente,moeda})=>frente(()=>{box(0,0,-5.6,19,4,10,0x4b5575,2);for(const k of lados){moeda(k*5.8,-1.4,2.6,2.6,cinza,14);rod([k*5.8,2,-1.4],[k*5.8,5.4,-1.4],.9,tinta,8);ball(k*5.8,5.6,-1.4,1.7,1.1,1.7,k<0?verm:ouro)}box(0,2,-2.6,5,.7,4.4,0x8fd8ee,.4);for(const k of lados)rod([k*5,0,4],[k*7.4,0,9.6],.7,tinta)},7));
 D('heliponto',({post,box})=>{post(0,0,0,10,1.8,0x7a86a6,24);post(0,0,1.7,8.6,.4,ouro,24);post(0,0,2,7.2,.4,0x7a86a6,24);for(const k of lados)box(k*2.6,0,2.2,1.8,8,.6,neve);box(0,0,2.2,5,1.8,.6,neve)});
 const papel=(tesouro)=>({box,rod,face,ball},{frente})=>frente(()=>{const cor=tesouro?0xf1d59a:0xd9f0cf;for(let i=0;i<3;i++){const x=(i-1)*6.6,a=i%2?1.6:0,b=i%2?0:1.6;face([[x-3.3,a,6.6],[x+3.3,b,6.6],[x+3.3,b,-6.6],[x-3.3,a,-6.6]],Volume.shade(cor,i%2?0:-.06),.1)}
  if(tesouro){[[-7,-3],[-4.4,-1],[-1.4,-1.6],[1,.6]].forEach(([x,z])=>ball(x,2.2,z,.8,.5,.8,cedro));for(const k of lados)rod([4,2.4,2.6-k*2.2],[8,2.4,2.6+k*2.2],.7,verm,6)}
  else{rod([-9,1.6,-3],[-2,2,1],.8,azul,6);rod([-2,2,1],[9.6,2,-3.4],.8,azul,6);ball(4.6,2.4,3.6,1.8,.7,1.8,verm);ball(-5.4,2.4,3,1.6,.6,1.6,capim)}
  for(const k of lados)rod([k*10,.8,7],[k*10,.8,-7],1.2,tesouro?cedro:mel,8)},8);
 D('mapa',papel(false));D('mapaTesouro',papel(true));
 // ----- Priminho Max
 D('rampa',({face,box})=>{const y=6;face([[-10,y,0],[10,y,0],[10,y,10]],0x4f8fd8);face([[-10,-y,0],[10,-y,0],[10,-y,10]],0x4f8fd8);face([[-10,-y,0],[10,-y,10],[10,y,10],[-10,y,0]],ouro,.1);face([[10,-y,0],[10,y,0],[10,y,10],[10,-y,10]],0x4f8fd8);for(const u of [.3,.6]){const x=-10+20*u,z=10*u;face([[x-1.4,-2.6,z-.5],[x+1.8,0,z+1.2],[x-1.4,2.6,z-.5]],verm,.1)}});
 D('pontezinha',({box,arch,rod})=>{box(0,0,7,22,9,2,0x7c8bad,.4);for(const k of lados){box(k*8.4,0,0,4,9,7.2,barro,.5);for(const x of [-9,-3,3,9])box(x,k*4.4,9,1,1,3,creme);box(0,k*4.4,11.4,21,1,1.1,verm,.2)}});
 D('posto',({box,rod},{})=>{box(0,0,0,11,8,17,verm,1.2);box(0,4,9,7.6,.7,5,neve,.4);box(0,4.4,10.4,5,.5,1.8,tinta);box(0,4,2.4,7.6,.6,4.6,0xff8a80,.4);rod([5.6,0,12],[9,2,8],.8,tinta,8);rod([9,2,8],[8.4,3,2.6],.8,tinta,8);box(7.4,2.6,10.6,2,2,4,ouro,.4);box(0,0,17,12,9,1.6,neve,.5)});
 D('semaforo',({box,post,ball},{})=>{post(0,0,0,3.4,1.4,tinta,12);post(0,0,1.2,1,5,cinza,8);box(0,0,6,8,6,17,tinta,1.4);[verm,ouro,folha].forEach((c,i)=>ball(0,3,19.6-i*5,2.2,1.2,2.2,c,12,7))});
 D('caminhao',({box,rod,ball},{})=>{box(-3,0,3,13,9,9,ouro,.7);box(7,0,3,7,9,7,verm,1);box(8.6,0,7,4.4,9.2,2.4,0x9fdcee,.4);box(2,0,1.4,20,8,2,tinta,.4);for(const x of [-6,0,7.4])for(const y of lados){rod([x,y*3.6,2.6],[x,y*5,2.6],2.6,tinta,14);rod([x,y*5,2.6],[x,y*5.3,2.6],1.3,cinza,10)}});
 // ----- Tia Mariana
 const botao=(c)=>({},{frente,moeda})=>frente(()=>{moeda(0,0,9,2,c,24);moeda(0,0,7.8,2.6,Volume.shade(c,.3),22);moeda(0,0,6.6,2.9,c,20);for(const a of lados)for(const b of lados)moeda(a*2.2,b*2.2,1.15,3.4,uva,10)},8.4);
 D('botao',botao(ros));D('botaoAzul',botao(azul));D('botaoOuro',botao(ouro));
 D('novelo',({ball,rod},{anel,frente})=>frente(()=>{ball(0,0,0,8,7.6,8,roxo,14,9);for(const [r,a] of [[0,.2],[1,1.2],[2,2.2]])F.m.group(0,0,0,a,()=>anel(0,0,7.9,.65,[0xc09cf0,0x8f63c9],18),1,0,r);rod([5,3,-6.6],[11,2,-8],.7,0xc09cf0,6)},8));
 D('tesoura',({rod,face},{frente,anel})=>frente(()=>{for(const k of lados){rod([k*-1,0,-1],[k*3.4,0,9.6],1.7,prata,6,.3);anel(k*3.8,-6.6,2.9,1.15,verm,12);rod([k*2.6,0,-4],[k*-.8,0,0],1.2,verm,6)}F.g.moeda(0,0,1.1,1.8,ouro,10)},8.6,1,.2));
 D('carretel',({post,cone})=>{post(0,0,0,6,2,mel,16);cone(0,0,2,4.6,5.2,4.6,0x2bb39a,16);cone(0,0,6.4,5.2,4.6,4.6,0x3fd0b4,16);for(let i=0;i<4;i++)post(0,0,3+i*2,5.4,.5,0x7be6d0,16);post(0,0,11,6,2,mel,16);post(0,0,13,1.8,.2,cedro,10)});
 D('retalho',({face,rod,ball},{frente})=>frente(()=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){const p=(a,b)=>[(a-2)*4.4,.9*Math.sin(a*1.4+b),(b-2)*4.4];face([p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],(i+j)%2?0xf7a8c0:creme,.1)}for(let i=0;i<4;i++)for(const k of lados){rod([-7.4+i*4.4,1.2,k*8.2],[-5.4+i*4.4,1.2,k*8.2],.4,verm,5)}},8.4,.98,.18));
 D('agulha',({ball,rod,cone},{})=>{ball(0,0,4.2,8,7.6,4.4,verm,14,7);cone(0,0,7.4,1.8,1.4,1.4,folha,8);for(let i=0;i<5;i++)F.m.group(0,0,8.2,tau*i/5,()=>ball(2.2,0,.2,2.2,1,.5,folha,6,4));rod([-3,1,7],[-6,2,16],.4,prata,6);ball(-6,2,16.4,1.2,1.2,1.2,ouro);rod([3.4,1,7],[5,1.6,17],.4,prata,6);ball(5,1.6,17.4,1.2,1.2,1.2,azul)});
 D('fita',({ball,rod,face},{frente,moeda})=>frente(()=>{moeda(-1.4,1,7,5,menta,22);moeda(-1.4,1,4.4,5.4,0x9ff0de,18);moeda(-1.4,1,2.4,5.8,mel,14);for(let i=0;i<4;i++)face([[-1.4+i*3,1+i%2,-6],[1.6+i*3,1+(i+1)%2,-6],[1.6+i*3,1+(i+1)%2,-9],[-1.4+i*3,1+i%2,-9]],i%2?menta:0x9ff0de,.1)},8.4));
 D('pincel',({rod,ball},{frente})=>frente(()=>{rod([0,0,-10],[0,0,2],.8,mel,8,1.4);rod([0,0,2],[0,0,5],1.8,cinza,10,2.1);rod([0,0,5],[0,0,8],2.1,ros,10,2.5);ball(0,0,8.4,2.4,2,2.8,ros)},9,1,-.5));
 D('lapis',({rod},{frente})=>frente(()=>{rod([0,0,-8.4],[0,0,5],2.3,ouro,6);rod([0,0,-10],[0,0,-8.4],2.3,ros,8);rod([0,0,-8.6],[0,0,-7.2],2.45,cinza,8);rod([0,0,5],[0,0,9],2.3,creme,6,.8);rod([0,0,8.6],[0,0,10.4],.9,tinta,6,.15)},9,1,-.5));
 // ----- Tia Du
 const frasco=(cor,tampa)=>({box,ball,post},{flor})=>{box(0,0,0,13,8,11,cor,2.4);box(0,3.9,2,9,.8,6,Volume.shade(cor,.45),1);post(0,0,10.6,2.2,2.4,ouro,12);ball(0,0,15,3.2,3.2,3,tampa,12,7);flor(0,4.9,5,creme,1.4)};
 D('frasco',frasco(0xff8fb4,ros));D('frascoAzul',frasco(0x7ec7f4,azul));D('frascoLilas',frasco(0xc7a2f2,roxo));
 D('esponja',({box,ball})=>{box(0,0,0,18,11,4,0x4fc27a,.9);box(0,0,3.6,18,11,6,ouro,1.6);for(const [x,y] of [[-5,2],[0,-2],[5,2.6],[2,3.6],[-2,3]])ball(x,y,9.6,1.1,1,.4,0xd8901e);for(const x of [-6,-1,4])ball(x,5.4,6.6,1,.4,1,0xd8901e)});
 D('espuma',({ball})=>{for(const [x,y,z,r] of [[-6,0,4,4.4],[6,0,4,4.2],[0,2,4.4,5.2],[-3,-1,9,4.2],[3.6,-1,8.6,3.8],[0,0,12.6,3.2]])ball(x,y,z,r,r,r,0xdff4ff,11,7);for(const [x,z] of [[-7,6],[1,7],[4,10.4]])ball(x,5,z,.9,.5,.9,0x8fd0f6)});
 D('toalha',({box,ball,rod})=>{box(0,0,0,18,11,4,0x6cc5e8,1.8);box(0,0,3.8,17.6,10.6,4,neve,1.8);box(0,0,7.6,17,10.4,4,0x6cc5e8,1.8);for(const x of [-6.4,6.4])box(x,.2,7.8,1.6,10.6,4,neve,.6)});
 // ----- Tia Lê
 D('caixaRosquinha',({box,ball,face},{})=>{box(0,0,0,18,13,5,0xff9fc0,.6);box(0,0,4.8,16.4,11.4,.4,neve);for(let i=0;i<3;i++){const x=(i-1)*5.4;for(let j=0;j<10;j++){const a=tau*j/10;ball(x+1.7*Math.cos(a),1.7*Math.sin(a),6,1.15,1.15,1.1,[0x91472e,0xff8eab,0xa1d657][i],6,4)}}face([[-9,-6.6,5],[9,-6.6,5],[9,-10.6,14.6],[-9,-10.6,14.6]],0xffc2d8,.1)});
 D('cafe',({cone,post,ball},{anel})=>{post(0,0,0,8.6,1.2,neve,18);cone(0,0,1.2,3.6,6,8,neve,16);post(0,0,8.8,5.2,.5,0x7b4326,16);post(0,0,8.6,6.2,.7,ros,16);post(0,0,9.1,5.2,.3,0x7b4326,16);anel(7,5.4,2.6,.9,neve,10,0,-1.5,1.5);ball(-1,.6,9.6,2,1.2,.3,creme)});
 D('picole',({box,ball},{frente})=>frente(()=>{box(0,0,-10,2.6,1.6,6,mel,.6);box(0,0,-4.6,10,4,9,0xff7f9f,1.4);ball(0,0,4.4,5,2,4.6,0xff7f9f,12,7);box(0,.1,3,10.1,4.1,2,0xffd35a,.6);box(-2.6,2.4,-3,1.3,.7,8,0xffb7c8,.4)},9));
 D('taca',({cone,ball,post})=>{post(0,0,0,5,1.2,0x9fdcee,14);post(0,0,1,1.3,4,0x9fdcee,10);cone(0,0,4.6,3,7,5,0xbfeaf6,16);ball(-3,0,11,4,4,3.8,0xff8eb3);ball(3,0,11,4,4,3.8,0x8b4a2c);ball(0,1,14.6,4,3.8,3.8,creme);ball(0,1,18.8,1.5,1.5,1.5,verm)});
 // ----- Tia Debs
 D('carro',({box,rod,ball})=>{box(0,0,2.4,23,10,5,verm,1.8);box(-1,0,7,13,9,5,0x9fdcee,1.6);box(-1,0,11.2,12,9.2,1.4,verm,.6);box(-1,0,7,1.2,9.4,5,verm);for(const x of [-7,7])for(const y of lados){rod([x,y*4,2.8],[x,y*5.6,2.8],3,tinta,14);rod([x,y*5.6,2.8],[x,y*6,2.8],1.6,prata,10)}ball(11.2,3,5,.9,1.2,1.1,0xffe89a);ball(-11.2,3,5,.8,1.2,1,0xffb0a0);box(11,0,2.6,1.6,9,1.6,cinza,.4)});
 D('macaco',({box,rod,ball},{frente})=>frente(()=>{box(0,0,-8,18,4,2.4,verm,.6);for(const k of lados){rod([k*7.4,0,-6],[k*-5,0,4.4],1.3,k<0?verm:0xb8302f,8);rod([k*7.4,0,-6],[k*7.4,1.6,-6],1.7,cinza,10)}box(0,0,4,14,4,2.4,verm,.6);rod([-7,0,-.6],[11,0,-.6],.8,cinza,8);rod([11,0,-.6],[11,0,-4.4],.9,cinza,8)},8.2));
 D('volante',({rod},{frente,anel,moeda})=>frente(()=>{anel(0,0,8.2,1.5,tinta,20);for(const a of [.2,Math.PI-.2,-Math.PI/2])rod([0,0,0],[7.6*Math.cos(a),0,7.6*Math.sin(a)],1.3,cinza,8);moeda(0,0,3.2,2.2,verm,16);moeda(0,0,1.5,2.9,ouro,12)},8.6));
 D('farol',({box,ball},{frente,moeda})=>frente(()=>{moeda(0,0,8.6,3,cinza,24);moeda(0,0,7.4,3.8,0xffe37a,22);moeda(0,0,4.6,4.6,0xfff6c4,18);moeda(0,0,2,5,neve,12);for(const x of [-3.6,0,3.6])box(x,4,-6.4,.5,1,12.8,0xe6b83f)},8.4));
 D('placaCarro',({box},{frente,moeda})=>frente(()=>{box(0,0,-5,21,1.8,10,neve,1);box(0,.8,2.4,20,1.2,2.2,azul,.4);for(const k of lados)moeda(k*8,3.5,.6,1.8,ouro,8);const r=(x,z,w,h)=>box(x,1,z,w,.8,h,tinta);for(const k of [-1,1]){r(k*4.6-3.6,-3.6,1,4.6);r(k*4.6-2.5,-3.6,2.6,1);r(k*4.6+.5,-3.6,1,4.6);r(k*4.6+3,-3.6,1,4.6);r(k*4.6+1.8,-3.6,2,1);r(k*4.6+1.8,0,2,1)}},6.4));
 D('oleo',({box,post,ball,cone},{anel})=>{box(0,0,0,13,8,14,ouro,1.6);box(0,4,3,9.4,.6,7,neve,.6);ball(0,4.6,5.6,2,.5,2,tinta,10,6);cone(0,4.6,7,1.4,.1,2.4,tinta,8);post(-3.4,0,14,2,2.4,tinta,12);anel(3,14.6,2.4,.9,ouro,8,0,0,Math.PI)});
 // ----- Vovô Vitório
 const carta=(aba)=>({box,face,ball},{frente})=>frente(()=>{box(0,0,-6,18,1.8,12.4,neve,.5);face([[-8.8,1.2,6],[8.8,1.2,6],[0,1.8,-1.4]],aba,.08);ball(0,1.8,-1,1.9,.8,1.9,verm,10,6)},7);
 D('carta',carta(0xf4d9a8));D('cartaAzul',carta(0xa9cff5));D('cartaRosa',carta(0xf9b5cb));
 D('caminhonete',({box,rod,ball})=>{box(0,0,3,24,10,4.6,neve,1.2);box(3.4,0,7,7.6,9,6,0x6fb6dc,1.2);box(3.4,0,12.4,8,9.4,1.4,neve,.5);for(const k of lados)box(-6.4,k*4.5,7.4,11.6,1,3.2,neve,.3);box(-6.4,0,7.4,10,8,.4,cedro);box(-6,0,7.6,6,5.6,4.6,0xcf9258,.4);for(const x of [-7,7.4])for(const y of lados){rod([x,y*4,3],[x,y*5.7,3],3.1,tinta,14);rod([x,y*5.7,3],[x,y*6,3],1.6,cinza,10)}ball(11.8,3,5.4,.9,1.2,1.1,0xffe37a)});
 D('corda',({rod},{frente,anel})=>frente(()=>{for(const [r,y] of [[7.6,0],[6,1.4],[7,2.4]])anel(0,0,r,1.3,[0xd8a766,0xeac48c],20,y);rod([5,2,-5],[10.4,2,-9],1.2,0xd8a766,7);rod([-6.8,3.6,1.4],[6.8,3.6,-1],1.3,verm,7)},8.4));
 // ----- os cães
 const osso=(c)=>({rod,ball},{frente})=>frente(()=>{rod([-6,0,0],[6,0,0],2,c,10);for(const k of lados)for(const j of lados)ball(k*7,0,j*2.1,2.7,2.2,2.6,c,10,6)},7,1,.42);
 D('ossinho',osso(neve));D('ossinhoAzul',osso(0x9ed4f8));D('ossinhoRosa',osso(0xffb0cc));
 D('bolaTenis',({ball},{anel,frente})=>frente(()=>{ball(0,0,0,7.6,7.6,7.6,0xc9e24a,16,10);for(const k of lados)anel(k*8.4,0,5.4,.55,neve,12,5.2,k>0?1.9:-1.2,k>0?4.4:1.2)},8));
 D('casinhaCao',({box,arch,face})=>{box(0,0,0,15,13,10,mel,.4);arch(0,7,0,8,8.6,1,uva);for(const k of lados)face([[0,8,18],[0,-7,18],[k*10,-7,8.6],[k*10,8,8.6]],k<0?verm:0xf26d5e,.06);face([[-7.4,6.5,10],[7.4,6.5,10],[0,6.5,17]],0xf0b87a);F.g.moeda(0,12.8,1.5,7.4,neve,10)});
 D('tigelaCao',({cone,post,ball},{})=>{cone(0,0,0,9,6.6,6,verm,18);post(0,0,5.8,7.2,.8,0xff8a80,18);post(0,0,6.4,5.8,.4,0x7b4326,16);for(const [x,y] of [[-2.6,0],[2.4,1],[0,-2.4],[.4,2.8]])ball(x,y,7,1.8,1.5,1.2,0xa9643f,7,5);for(const k of lados)ball(k*2,7.7,3,1.1,.6,1.1,neve);ball(0,7.7,3,2,.6,.9,neve)});
 D('escova',({box,rod},{frente})=>frente(()=>{box(-3,0,-3,14,3,6.4,azul,2);rod([3,0,0],[11,0,0],1.9,azul,10,1.6);for(let i=0;i<6;i++)for(const z of [-1.6,1.6])rod([-8.6+i*2.2,1.4,z],[-8.6+i*2.2,5,z],.6,neve,5)},7,1,-.42));
 D('patinho',({ball,cone,rod})=>{ball(0,0,4.6,7.4,5.6,4.8,ouro,12,8);ball(3.6,1,11,4,3.9,4,ouro,12,8);rod([7,2,10.6],[10,3,10.2],1.6,coral,8,1);ball(5,4.4,12,.7,.5,.9,tinta);ball(-1.6,4.6,5.4,3.4,1.6,2.6,0xffd35a);rod([-6,0,6],[-9.6,0,9.4],1.8,ouro,7,.4)});
 D('lenco',({face,ball,rod},{frente})=>frente(()=>{face([[-10,1,6],[10,1,6],[0,3,-9]],0x26c5ed,.1);rod([-10,.6,6],[10,.6,6],1.6,0x159bbd,8);for(const [x,z] of [[-5,3],[0,3.4],[5,3],[-2.6,-.6],[2.6,-.6],[0,-4]])ball(x,2.4,z,1,.5,1,neve,8,5);for(const k of lados)rod([k*9.6,0,6.4],[k*11.6,0,9.4],1.5,0x159bbd,6,.8)},8.4));
 D('gravatinha',({rod,ball},{frente})=>frente(()=>{for(const k of lados){rod([k*.8,0,0],[k*9.6,0,0],1.7,noite,8,5.2);for(const z of [-2,2])ball(k*6.6,3.8,z,.9,.6,.9,ouro,8,5)}ball(0,1.6,0,2.4,2,2.8,ouro,8,6)},7));
 D('coleira',({ball},{frente,anel,moeda})=>frente(()=>{anel(0,1.4,7.4,1.7,verm,20);for(let i=0;i<8;i++){const a=tau*i/8+.2;if(i!==6&&i!==5)ball(7.4*Math.cos(a),1.5,1.4+7.4*Math.sin(a),.8,.6,.8,ouro)}moeda(0,-8.4,3,1.4,ouro,16,1);ball(0,2.6,-8.4,1.2,.5,1.2,cedro)},9.4,.96));
 D('graveto',({rod,ball},{frente})=>frente(()=>{rod([-10,0,-1],[1,0,0],1.9,cedro,8,1.7);rod([1,0,0],[10,0,2],1.7,cedro,8,1.3);rod([2,0,0],[6,0,-5],1.1,cedro,7,.7);rod([-4,0,-.6],[-6,0,4.4],1.1,cedro,7,.7);ball(-7.4,1,6,2.6,.8,1.6,folha,7,4);ball(-10,0,-1,.6,1.5,1.5,0xe0ae7c)},7,1,.3));
 D('discoCao',({post,cone})=>{cone(0,0,0,9.6,8.6,2.2,menta,22);post(0,0,2.1,7,.8,0x9ff0de,20);post(0,0,2.8,4.4,.4,ros,16)});
 // ----- Otto
 D('bolaFut',({ball,face},{moeda,frente})=>frente(()=>{ball(0,0,0,8.2,8.2,8.2,neve,18,11);const p=(cx,cz,r)=>{const y=Math.sqrt(Math.max(0,8.5*8.5-cx*cx-cz*cz)),n=[cx/8.5,y/8.5,cz/8.5];ball(cx,y-.4,cz,r*(1-Math.abs(n[0])*.55),1,r*(1-Math.abs(n[2])*.55),tinta,5,4)};p(0,0,2.9);for(let i=0;i<5;i++){const a=tau*i/5+Math.PI/2;p(6.5*Math.cos(a),6.5*Math.sin(a),2.2)}},8.4));
 D('luva',({box,ball,rod},{frente})=>frente(()=>{box(0,0,-5,12,4,9,folha,2);for(let i=0;i<4;i++)rod([-4.4+i*2.95,0,3],[-5+i*3.3,0,8.6-Math.abs(i-1.4)*.9],1.5,i%2?folha:0x6fd08f,8);rod([5,0,-1],[9,0,3],1.7,folha,8);box(0,.2,-9,11,4.4,4.4,neve,1);box(0,2.4,-3,7,.8,4.4,0x9be0aa,1)},9.4,.98));
 D('apito',({rod,box},{frente,moeda,anel})=>frente(()=>{moeda(-2.4,-1,6,5,ouro,20);box(4,2.5,1.2,11,5,3.8,ouro,.6);moeda(-2.4,-1,2.6,5.4,tinta,14);box(1.6,5,2,2,.8,2.4,tinta);anel(-7.6,5.4,1.8,.7,cinza,10,2.4)},8));
 D('trave',({rod},{frente})=>{for(const k of lados){rod([k*10,2,0],[k*10,2,14],1,neve,8);rod([k*10,2,14],[k*8,-6,0],.5,cinza,6)}rod([-10.4,2,14],[10.4,2,14],1,neve,8);for(let i=-3;i<=3;i++)rod([i*2.6,1.4,14],[i*2.4,-6,.4],.25,prata,4);for(let j=1;j<5;j++){const u=j/5;rod([-10+u*2,1.4-u*7.4,14-u*13.6],[10-u*2,1.4-u*7.4,14-u*13.6],.25,prata,4)}});
 D('camisa',({box,rod,ball},{frente})=>frente(()=>{box(0,0,-8,12,4,15,0x1f9fb8,1);for(const k of lados)rod([k*4.6,0,5],[k*9.8,0,.4],2.8,0x1f9fb8,8,2.7);for(const k of lados)rod([k*9,0,1.2],[k*10,0,.2],2.9,neve,8);box(0,2,-4.6,2,.8,7.6,neve,.2);box(-1.2,2,.8,2,.8,1.6,neve);ball(0,1,7,2.8,1.6,1.5,neve)},9));
 D('chuteira',({ball,box,rod})=>{ball(3.2,0,3.6,7,3.7,2.8,folha,12,6);ball(-4.4,0,5.2,3.9,3.5,4.4,folha,10,6);ball(-4,0,9,3,2.6,1,tinta,10,4);box(1,0,1.4,17,6.4,1.4,neve,.5);for(const x of [-6,-2,3,7])rod([x,1.6,1.6],[x,1.6,0],1,tinta,7);for(const x of [0,2.2,4.4])box(x,1,6.2-x*.25,.7,3.4,.8,neve,.2)});
 // ----- Aila
 D('tunel',({face,rod},{})=>{const n=6,s=10,p=(i,j)=>{const x=-10+20*i/n,a=Math.PI*j/s,r=7.4+(i%2)*.8;return [x,r*Math.cos(a),r*Math.sin(a)]};for(let i=0;i<n;i++)for(let j=0;j<s;j++)face([p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],i%2?ros:ouro,.06);F.m.group(10,0,0,0,()=>{for(let j=0;j<10;j++){const a=Math.PI*j/10,b=Math.PI*(j+1)/10;rod([0,8*Math.cos(a),8*Math.sin(a)],[0,8*Math.cos(b),8*Math.sin(b)],.9,neve,6);face([[-.4,0,0],[-.4,7.4*Math.cos(a),7.4*Math.sin(a)],[-.4,7.4*Math.cos(b),7.4*Math.sin(b)]],uva)}})});
 D('salto',({box,post,rod,ball})=>{for(const k of lados){box(k*9,0,0,4,9,1.6,roxo,.5);post(k*9,0,1.4,1.2,13,neve,8);ball(k*9,0,15,1.6,1.6,1.6,ouro)}for(const [z,c] of [[5,ros],[10,azul]])for(let i=0;i<5;i++)rod([-8.6+i*3.44,0,z],[-8.6+(i+1)*3.44,0,z],1.1,i%2?neve:c,8)});
 D('bandeirola',({rod,face,ball,post})=>{post(0,0,0,4,1.4,tinta,12);rod([0,0,1],[0,0,20],.8,neve,8);ball(0,0,20.6,1.4,1.4,1.4,ouro);face([[.6,.4,19.4],[12,1.4,15.4],[.6,.4,11]],ros,.1)});
 D('medalha',({face,rod},{frente,moeda,estrela})=>frente(()=>{for(const k of lados)face([[k*1,0,-1],[k*6.4,0,10],[k*2.4,0,10],[0,0,2]],k<0?azul:0x8fbdf4,.1);moeda(0,-3.4,6.4,2,ouro,22);moeda(0,-3.4,5,2.4,0xffd978,20);estrela(0,-3.4,3.6,cedro,3)},8.6));
 // ----- Teslinha
 D('lupa',({rod},{frente,anel,moeda})=>frente(()=>{moeda(-1.6,2.4,5.8,.8,0xbfeaf6,20);anel(-1.6,2.4,6.2,1.25,ouro,18,.6);rod([2.8,.4,-2],[8,.4,-8.4],1.6,cedro,8,2);rod([-4.6,1.4,4],[-2.8,1.4,6],.55,neve,5)},8.4));
 D('joia',({cone,face})=>{cone(0,0,8,8.4,5.2,3.6,0x7be3f2,8);cone(0,0,0,.2,8.4,8,0x3fbfe0,8);});
 D('moeda',({},{frente,moeda,estrela})=>frente(()=>{moeda(0,0,9,2,0xe39a1e,24);moeda(0,0,8,2.6,ouro,22);moeda(0,0,6.4,2.8,0xffd978,20);estrela(0,0,4.8,0xe39a1e,3.4)},8.6));
 D('chaveOuro',({rod,box},{frente,anel})=>frente(()=>{anel(0,6,3.8,1.4,ouro,14);rod([0,0,2.4],[0,0,-9.4],1.3,ouro,8);box(2.6,0,-9.4,4,2,2,ouro,.4);box(2,0,-5.8,3,2,2,ouro,.4)},9.4,1,.5));
 D('bauTesouro',({box,rod,ball,post},{})=>{box(0,0,0,18,11,8,cedro,.6);for(const k of lados)box(k*6.6,.2,0,2.4,11.4,8.4,ouro,.3);F.m.group(0,-5,8,0,()=>{box(0,5,0,18.4,11.4,5,0xb3694a,2.2);for(const k of lados)box(k*6.6,5,.1,2.6,11.8,5.2,ouro,1.6)},1,.5);for(const [x,y,c] of [[-4,3,ouro],[0,3.6,ros],[4,3,ouro],[-2,1.6,menta],[2.2,1.4,ouro]])ball(x,y,8.6,1.9,1.7,1.6,c,8,5);box(0,5.8,4,3,1,3.6,ouro,.5)});
 // ----- Professora
 const letra=(cor,...tracos)=>({box,rod},{frente})=>frente(()=>{box(0,0,-9,18,4,18,cor,2.4);box(0,1.8,-7.2,14.4,1.2,14.4,neve,1.8);for(const [a,b,c,d] of tracos)rod([a,3.2,b],[c,3.2,d],1.25,cor,8)},9);
 D('letraA',letra(verm,[-4,-5,0,5.4],[4,-5,0,5.4],[-2.6,-1.6,2.6,-1.6]));D('letraE',letra(azul,[-3,-5,-3,5],[-3,5,3.6,5],[-3,0,2.6,0],[-3,-5,3.6,-5]));D('letraL',letra(folha,[-2.6,5.2,-2.6,-5],[-2.6,-5,3.8,-5]));
 D('letraO',letra(roxo,...Array.from({length:12},(_,i)=>{const p=a=>[4.2*Math.cos(a),5.2*Math.sin(a)];return [...p(tau*i/12),...p(tau*(i+1)/12)]})));
 D('livro',({box,face},{frente})=>frente(()=>{for(const k of lados){F.m.group(0,0,0,0,()=>{box(k*5,0,-6.6,10,1.6,13.4,azul,.4);box(k*4.8,1,-5.8,9,1.6,12,neve,.4);for(let j=0;j<4;j++)box(k*4.8,2.4,3.4-j*2.4,6.2-(j===3?2:0),.4,.8,cinza)},1,0,0)}box(0,1.6,-6.6,1.2,2,13.4,uva,.3);F.g.estrela(-4.8,-3.6,0,ouro)},8));
 D('lousa',({box,rod},{frente})=>frente(()=>{box(0,0,-7,21,2,14,mel,.6);box(0,1,-5.6,18,1.2,11.2,0x2f7d64,.3);rod([-6,2.2,-2.6],[-4,2.2,2.8],.5,neve,6);rod([-4,2.2,2.8],[-2,2.2,-2.6],.5,neve,6);rod([-5.2,2.2,-.6],[-2.8,2.2,-.6],.5,neve,6);for(const [a,b,c,d] of [[2,-2.4,2,2.6],[2,2.6,5,2.6],[2,0,4.6,0],[2,-2.4,5,-2.4]])rod([a,2.2,b],[c,2.2,d],.5,ouro,6);box(3,2,-7.4,5,2,1,neve,.3)},7.6));
 D('mochila',({box,ball},{frente,anel})=>{box(0,0,0,14,9,15,ros,3);box(0,4.4,1,10.4,2.6,6.6,0xf98bb0,1.4);ball(0,5.9,5.6,1.1,.6,1.1,ouro);box(0,4,9.4,12,1.6,1.2,uva,.3);anel(0,14.6,2.2,.8,uva,8,0,0,Math.PI);for(const k of lados)box(k*7.6,0,1.4,2.4,5.6,7,uva,1)});
 D('regua',({box,ball},{frente})=>frente(()=>{box(0,0,-2.6,23,1.4,5.4,ouro,.3);for(let i=0;i<9;i++)box(-10+i*2.5,.8,i%2?.8:-.2,.6,.6,i%2?2:3,uva)},6,1,.42));
 // ----- Fazendeira e guia
 D('feno',({box,rod})=>{box(0,0,0,19,11,10,0xf0c14e,1.2);for(const k of lados)box(k*4.6,.1,0,1.2,11.4,10.4,cedro,.4);for(let i=0;i<14;i++){const x=(i*7%19)-9,z=1+i*5%9;rod([x*.9,5.6,z],[x*.9+1.8,6.1,z+1.4],.35,i%2?0xffe08a:0xc98f28,4)}for(const x of [-8,-3,2,7])rod([x,2,10],[x+1.6,3,12],.4,0xffe08a,4)});
 D('folhaSeca',({rod},{frente,leque})=>frente(()=>{leque([[0,-7],[3,-5],[8,-4],[6,-.6],[9,3],[4.6,3],[3,7],[0,10],[-3,7],[-4.6,3],[-9,3],[-6,-.6],[-8,-4],[-3,-5]],0xf08a35,1.6,0xc25c20,1);rod([0,1.6,-10],[0,2,6],.6,0xa8481c,6);for(const k of lados)rod([0,2,-2],[k*5,1.6,1.6],.45,0xa8481c,5)},8.6));
 D('bota',({ball,box,post,cone})=>{ball(3.4,0,3.4,6.4,4,3.4,ouro,12,7);post(-3,0,2,4.4,11,ouro,14);post(-3,0,12.4,4.9,1.8,0xffde86,14);post(-3,0,14,3.8,.3,cedro,12);box(1,0,0,16,8.4,1.6,cedro,.6)});
 // ----- Lorena
 D('foto',({box,ball},{frente})=>frente(()=>{box(0,0,-8,20,2,16.6,ouro,1);box(0,1,-6.2,16.6,1,13,0xbfe6f6,.3);for(const [x,z,c,h] of [[-5,-1,azul,0x5a3a2c],[0,-2.6,ros,0xffcf6a],[5,-1,menta,0x8a5230]]){ball(x,2,z-3,2.8,.8,3,c,8,5);ball(x,2.4,z+1.4,2.4,1,2.4,0xffc092,10,6);ball(x,2.2,z+2.8,2.5,1,1.5,h,8,5)}},8));
 // ---------------------------------------------------------------- recipientes dos "copos"
 D('capaceteRobo',({box,ball,rod,post})=>{box(0,0,0,17,14,14,0x6d8fe0,3);box(0,7,3.4,13,1.2,6.4,tinta,1.4);for(const k of lados){ball(k*3.2,7.8,6.6,1.8,.7,1.8,menta,10,6);rod([k*8.4,0,7],[k*10.4,0,7],3,ouro,12)}post(0,0,14,.7,4,cinza,8);ball(0,0,19,2,2,2,ros)});
 D('caixaChapeu',({post,box,ball},{flor})=>{post(0,0,0,9.6,12,0xf7a3c1,22);for(let i=0;i<11;i++)F.m.group(0,0,0,tau*i/11,()=>box(0,9.5,0,2.4,.6,12,creme));post(0,0,11.6,10.4,4,ros,22);for(const k of lados)ball(k*3.4,3,16.6,3.4,2.2,1.6,ouro,9,5);ball(0,3,16.8,1.6,1.6,1.6,cedro)});
 D('vasoBarro',({cone,post})=>{cone(0,0,0,9.4,9,4.4,0xd97b52,18);cone(0,0,4.2,8.4,5.6,12,barro,18);post(0,0,15.8,5,.6,0xa14f32,16);cone(0,0,8,7.95,7.25,2,creme,18)});
 D('baldeVirado',({cone,post,ball})=>{post(0,0,0,9.6,2,0x86b4ec,20);cone(0,0,2,8.8,6.6,14,azul,18);cone(0,0,7,8.3,7.6,3,ouro,18);post(0,0,16,5,.8,noite,16)});
 D('tigelaVirada',({post,ball},{cupula})=>{post(0,0,0,11,2,0xffd2a0,22);cupula(0,0,2,10,11,0xf49a6b);post(0,0,12.4,4.6,2,0xffd2a0,16);for(let i=0;i<9;i++){const a=tau*i/9+.17;ball(9.7*Math.cos(a),9.7*Math.sin(a),5,1.5,1.5,1.5,neve,7,5)}});
 D('abajur',({cone,post,ball})=>{cone(0,0,0,10.2,6,14,0xffd978,18);post(0,0,0,10.5,1.4,coral,18);post(0,0,13.4,6.4,1.4,coral,16);ball(0,0,16,1.6,1.6,1.8,cedro);for(let i=0;i<10;i++){const a=tau*i/10;ball(10.3*Math.cos(a),10.3*Math.sin(a),-.2,.9,.9,1.3,ros,6,4)}});
 D('caixaSomCopo',({box},{moeda})=>{box(0,0,0,18,14,18,0x524c7e,1.2);moeda(0,9,6.6,8,cinza,20);moeda(0,9,5.4,8.5,tinta,20);moeda(0,9,2.4,9.2,coral,14);box(0,0,18,8,4,1.6,cinza,.6)});
 D('chapeuFestaCopo',({cone,ball})=>{cone(0,0,0,10.2,7.2,6,roxo,18);cone(0,0,6,7.2,4.4,5.4,ouro,18);cone(0,0,11.4,4.4,1,7,ros,18);ball(0,0,19.4,2.8,2.8,2.7,neve);for(let i=0;i<12;i++)ball(10*Math.cos(tau*i/12),10*Math.sin(tau*i/12),1,2,2,1.5,neve,7,5)});
 D('capaceteHeroi',({ball,box,rod},{frente,estrela})=>{ball(0,0,7.6,9.6,9.4,9.6,0x3f6fd8,18,11);F.m.post(0,0,.4,8.6,2.4,ouro,18);ball(0,5,6.8,7.6,5.2,3,0xffe08a,14,8);ball(0,6,6.8,6.8,5,2.2,tinta,14,8);for(const k of lados)F.m.group(k*9,0,9,0,()=>rod([0,0,0],[k*3,-1,7],2.2,ouro,8,.4));F.m.group(0,7.4,13,0,()=>estrela(0,0,3.4,ouro,1),1,.9)});
 D('capaceteCorrida',({ball,box,post})=>{ball(0,0,8.4,9.8,9.6,9.6,neve,18,11);post(0,0,.4,8.4,2.4,tinta,18);ball(0,4.4,7.8,8.4,6.6,3.6,tinta,16,8);ball(-3,10,9,2.6,1,.9,0x8fd8ee);for(const x of [-2.6,2.6])ball(x,-.6,9.6,1.5,9,8.9,verm,7,11)});
 D('caixaEntrega',({box},{frente})=>{box(0,0,0,18,14,14,0xcf9258,.6,0xe2ac74);box(0,0,.2,4,14.5,14.1,0xf6dcae,.2);box(-5.6,7,8.4,4,.5,3.4,azul);for(let i=0;i<3;i++)box(5.6,7,2.6+i*1.6,5,.5,.8,cedro)});
 D('garagemCopo',({box,face},{})=>{box(0,0,0,18,14,12,0xffd35a,.6);box(0,7,0,13,.9,9.6,0x6b7694,.3);for(let i=0;i<4;i++)box(0,7.5,.8+i*2.2,12,.5,.6,cinza);for(const k of lados)face([[0,8,18],[0,-8,18],[k*11,-8,11.4],[k*11,8,11.4]],k<0?verm:0xf26d5e,.06);face([[-9,7.1,12],[9,7.1,12],[0,7.1,17.4]],0xffe69a)});
 D('cestinho',({post,cone,ball},{anel})=>{post(0,0,0,10.2,2.2,0xf0b87a,20);cone(0,0,2,9.2,8.2,5,mel,18);cone(0,0,7,8.7,7.4,5,0xd98a44,18);ball(0,0,12,7.4,7.2,3,0xf7a8c0,16,6);for(let i=0;i<12;i++){const a=tau*i/12;F.m.rod([9.3*Math.cos(a),9.3*Math.sin(a),2],[7.8*Math.cos(a),7.8*Math.sin(a),12],.5,cedro,5)}ball(0,0,15,1.6,1.6,1.2,ros)});
 D('tampaPerfume',({box,ball,post},{flor})=>{post(0,0,0,9.4,2,ouro,20);F.m.cone(0,0,2,9,7.6,10,0xc7a2f2,20);post(0,0,11.8,8,1.4,ouro,20);ball(0,0,14.4,4.6,4.6,3.4,0xe7d3ff,14,7);flor(0,8.6,7,ros,2)});
 D('caixinhaRosca',({box,face},{moeda})=>{box(0,0,0,18,14,13,0xff9fc0,.8);box(0,0,9.4,18.6,14.6,4.4,0xffc2d8,.8);F.g.anel(0,5,3,1.5,0x91472e,14,7.2);box(0,0,.1,2.6,14.4,13.9,neve,.3);F.g.anel(0,5,3,1.5,0xe06a92,14,7.6)});
 D('coneCopo',({box,cone,post})=>{box(0,0,0,20,18,2,coral,1);cone(0,0,2,9,6.6,6,coral,18);cone(0,0,8,6.6,4.7,5,neve,18);cone(0,0,13,4.7,2.2,7,coral,18)});
 D('papelao',({box})=>{box(0,0,0,18,14,13,0xd19a60,.4,0xe4b683);for(const k of lados)box(k*4.6,0,13,9,14,.8,0xe9c08e,.2);box(0,7,1,7,.5,1.2,cedro);box(0,0,.2,3,14.5,13.8,0xf3dcb2,.1);F.g.moeda(5.4,6.4,2.4,7.4,verm,12)});
 D('casinhaCopo',({box,arch,face},{moeda})=>{box(0,0,0,18,14,10,mel,.4);arch(0,7.4,0,8,8.4,.8,uva);for(const k of lados)face([[0,8.6,19],[0,-8,19],[k*12,-8,8.8],[k*12,8.6,8.8]],k<0?0x3f93e6:0x6fb0f0,.06);face([[-9,7,10],[9,7,10],[0,7,17.8]],0xf0b87a);moeda(0,13,1.6,7.9,ouro,12)});
 D('tigelaCaoVirada',({cone,post,ball})=>{post(0,0,0,10.6,1.8,0xff8a80,20);cone(0,0,1.6,9.8,7.2,12,verm,20);post(0,0,13.4,7,1.2,0xb8302f,18);for(const k of lados)ball(k*2.6,9.2,7,1.7,.7,1.7,neve,8,6);F.m.ball(0,9.2,7,3,.7,1.3,neve,8,6)});
 D('montinho',({ball,cone,rod,face})=>{ball(0,0,0,11,9.6,9,0xf0c47c,16,9);ball(-1,-1,5,7.4,7,8.4,0xf7d596,14,8);for(const [x,y,z] of [[-6,6.4,4],[4,7.6,3],[1,6.2,9],[-3,6.6,7]])ball(x,y,z,.8,.6,.7,0xd9a453,6,4);rod([0,0,12],[0,0,18.6],.5,cedro,6);face([[.4,.4,18.4],[6,.6,16.6],[.4,.4,14.6]],verm,.1)});
 D('estojo',({box,ball},{frente,moeda})=>{box(0,0,0,18,14,14,0x4f8fe0,2.2);box(0,0,9,18.4,14.4,1.2,ouro,.4);ball(8,7,9.6,1.4,1,1.4,verm);F.g.leque([[0,3.8],[1.2,1.2],[4,1],[1.8,-.8],[2.6,-3.6],[0,-2],[-2.6,-3.6],[-1.8,-.8],[-4,1],[-1.2,1.2]].map(([x,z])=>[x,z+4.4]),neve,1,neve,7.4,0,4.4)});
 D('cestoOvos',({post,cone,rod,ball})=>{post(0,0,0,10.4,2.2,0xe0a45c,20);cone(0,0,2,9.6,7.6,11,mel,20);for(let i=0;i<14;i++){const a=tau*i/14;rod([9.7*Math.cos(a),9.7*Math.sin(a),2],[7.8*Math.cos(a),7.8*Math.sin(a),13],.55,cedro,5)}post(0,0,7,8.9,1.2,0xf0c98a,20);post(0,0,12.8,7.8,1.4,0xe0a45c,18)});
 D('cogumeloCopo',({ball,cone},{cupula})=>{cone(0,0,0,7,5.6,7.4,creme,16);F.m.post(0,0,6.4,10.6,1.2,0xf6cfae,20);cupula(0,0,7.4,11.6,10.6,0xe0453f);for(const [x,y,z,r] of [[0,10,11.4,2.2],[-7.4,6.6,11.4,1.8],[7.4,6.6,11,1.7],[-3,4,16,1.7],[4,2.6,16,1.5]])ball(x,y,z,r,r*.8,r*.9,neve,9,6)});
 D('caixaBrinquedo',({box,ball},{estrela})=>{box(0,0,0,18,14,13,0xf98bb0,1);box(0,0,12.6,19,15,3,neve,.9);F.m.group(0,7.4,6.4,0,()=>estrela(0,0,4.4,ouro,.8));for(const k of lados)ball(k*7,7.2,6.4,1.2,.5,1.2,neve)});

 // Peças que alguns desenhos pedem além das duas listas de ferramentas.
 let F={};
 function model(id,yaw=.15){
  if(BICHOS.has(id))return Bonecos.pet(id,yaw);
  const fn=desenhos[id];
  if(!fn)return Objetos.model(TROCA[id]||id,yaw);
  return Volume.get('acervo52/'+id+'/'+yaw,()=>{const m=Volume.mesh(yaw),g=ferramentas(m);F={m,g};fn(m,g);return m},5);
 }
 // Centraliza o objeto em (x,y), dentro de um quadrado de lado w.
 const desenhar=(c,id,x,y,w,yaw=.15)=>Objetos.fit(c,model(id,yaw),x,y,w,w);
 const nome=id=>NOMES[id]||['o','objeto','objetos'];
 // "o capacete", "os capacetes"
 const um=id=>nome(id)[0]+' '+nome(id)[1],varios=id=>nome(id)[0]+'s '+nome(id)[2];
 const existe=id=>!!desenhos[id]||BICHOS.has(id)||DE_OBJETOS.has(id)||!!TROCA[id];
 return {model,desenhar,nome,um,varios,existe,NOMES,ids:Object.keys(desenhos)};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Acervo52;
