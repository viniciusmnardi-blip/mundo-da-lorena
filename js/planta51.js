/* A planta da vila num lugar só. Medidas em casas do mapa: x para a direita, y para
   baixo. Quem desenha, quem anda e quem mora aqui lê estas mesmas posições.
   Eixo: a porta do castelo, a alameda, a fonte, o píer e o lago dividem o centro 42,5. */
const Planta51=(()=>{
 const W=84,H=85,EIXO=42,MEIO=EIXO+.5;
 // Casa espelhada do outro lado do eixo.
 const par=x=>2*EIXO-x;
 const dois=lista=>lista.flatMap(([x,...r])=>x===EIXO?[[x,...r]]:[[x,...r],[par(x),...r]]);

 /* ---------- água ---------- */
 const lago={x:MEIO,y:40,rx:11.5,ry:6,praia:1.05};
 // Calçadão oval em volta da praia. rx e ry são os da linha do meio.
 const passeio={x:MEIO,y:40,rx:13.5,ry:8,w:1.95};
 // Rotatória da fonte, onde a alameda cruza a Rua de Baixo.
 const largo={x:MEIO,y:26.5,r:3.5};
 // [x, y, meia largura]. Sai largo do lago e desce em curva mansa até a borda.
 const leito=[[47.9,41,2.6],[49.55,43.35,1.95],[50.75,45.35,1.24],[51.62,47.1,1.03],[52.25,48.9,1.02],[52.5,51,1.02],[52.5,53,1.02],[52.95,55.4,1.02],
   [52.5,58,1.02],[52.5,60,1.02],[51.75,63.2,1.02],[52.15,66.4,1.02],[52.1,69.2,1.02],[51.5,72,1.02],[51.5,78,1.02],[51.5,88,1.02]];
 const suave=(pts,n=5)=>{
   const out=[];
   for(let i=0;i<pts.length-1;i++){
     const a=pts[Math.max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[Math.min(pts.length-1,i+2)];
     for(let k=0;k<n;k++){
       const t=k/n;
       out.push(b.map((_,q)=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t)));
     }
   }
   out.push(pts.at(-1).slice());return out;
 };
 const rio=suave(leito);
 function elipse(x,y,{x:a,y:b,rx,ry}){
   const u=(x-a)/rx,v=(y-b)/ry,r=Math.sqrt(u*u+v*v);
   return r===0?-ry:(r-1)*r/Math.max(.0001,Math.sqrt(u*u/(rx*rx)+v*v/(ry*ry)));
 }
 function noRio(x,y){
   let d=1e9;
   if(x<44||x>56||y<38)return d;
   for(let i=1;i<rio.length;i++){
     const [a,b,r]=rio[i-1],[u,v,s]=rio[i];
     if(y<Math.min(b,v)-4||y>Math.max(b,v)+4)continue;
     const dx=u-a,dy=v-b,t=Math.min(1,Math.max(0,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)));
     d=Math.min(d,Math.hypot(x-a-t*dx,y-b-t*dy)-r-(s-r)*t);
   }
   return d;
 }
 const noPasseio=(x,y)=>Math.abs(elipse(x,y,passeio))-passeio.w/2;
 const noLargo=(x,y)=>Math.hypot(x-largo.x,y-largo.y)-largo.r;
 // Ponte do calçadão: acompanha a curva do oval onde o rio sai do lago.
 const giro=.91,ponteOval={x:passeio.x+passeio.rx*Math.cos(giro),y:passeio.y+passeio.ry*Math.sin(giro),n:3.7,l:2.1,
   a:Math.atan2(-passeio.ry*Math.cos(giro),passeio.rx*Math.sin(giro))};
 // [x, y, comprimento, deitada no eixo y?, largura]. O píer entra no lago pelo eixo.
 const pier=[41,33,5,true,3];
 const pontes=[pier,[51,51,3,false,2],[51,58,3,false,2],[50,79,3,false,2]];
 const naPonte=(x,y)=>pontes.some(([a,b,n,v,l])=>x>=a&&y>=b&&x<a+(v?l:n)&&y<b+(v?n:l))||(()=>{
   const {x:a,y:b,n,l,a:g}=ponteOval,u=x-a,v=y-b,c=Math.cos(g),s=Math.sin(g);
   return Math.abs(u*c+v*s)<n/2&&Math.abs(v*c-u*s)<l/2;
 })();

 /* ---------- prédios. A porta é a casa da soleira. ---------- */
 const portas={
   galinheiro:[6,9],castelo:[EIXO,12],
   floricultura:[17,11],estufa:[24,11],pomar:[30,11],boutique:[54,11],moveis:[60,11],doceria:[67,11],bombons:[74,11],
   casinha:[23,25],escola:[30,25],sucos:[54,25],gelato:[61,25],venda:[68,25],conservatorio:[75,25],
   cogumelo:[12,39],arvore:[23,39],autos:[61,39]
 };
 // As seis casas da família, na rua de baixo de tudo.
 const casas={hortela:9,canela:21,melodia:33,cometa:45,cedro:57,amora:69},casaY=77;

 /* ---------- ruas: [x0, y0, x1, y1, raio, piso] ---------- */
 const ruas=[
   // Pedra: praça real, Rua Real, alameda, Rua de Baixo e as duas ligações.
   [34,12,51,18,.3,'pedra'],[14,11,35.3,18,.4,'pedra'],[49.7,11,80,18,.4,'pedra'],
   [40,17,45,32.4,.2,'pedra'],[17,25,80,28,.4,'pedra'],
   [17,17,19,28.2,.2,'pedra'],[78,17,80,28.2,.2,'pedra'],
   [40,48,45,51,.1,'pedra'],[5,79,76,81,.92,'pedra'],
   // Terra: duas avenidas em pé, a Estrada do Vale e a travessia do lago.
   [17,28,19,60,.5,'terra'],[78,28,80,53,.8,'terra'],[4,51,80,53,.9,'terra'],
   [10.4,39,29.2,41,.95,'terra'],[55.8,39,79,41,.8,'terra'],
   // Fazenda.
   [4,14,14.2,16,.45,'terra'],[6,9,7,15,.3,'terra'],[8,10.5,9,15,.35,'terra'],[8,10.5,11.8,11.7,.37,'terra'],
   [10,15,11,27,.42,'terra'],[4,14.4,5,21,.42,'terra'],[3,21,5,22,.45,'terra'],[3,21,4,25,.41,'terra'],[4.4,26,17.4,28,.7,'terra'],
   // Vale: a estrada do pomar ao apiário e um ramal até cada parada.
   // As pontas viram esquina no último ramal. Fruteira colada numa descida ou no
   // caminho dos girassóis já se alcança por eles, sem ramal próprio.
   [5.9,58,74.1,60,.94,'terra'],[41.5,52,43.5,59,.3,'terra'],[67,52,69,64,.95,'terra'],
   [5.9,55,7.1,59,.5,'terra'],[13.9,55,15.1,59,.41,'terra'],[23,56,24,59,.41,'terra'],
   [7,59,8,64,.5,'terra'],[29,56.6,30,62.3,.43,'terra'],[29,64.6,30,66,.4,'terra'],
   [38.7,56,40.3,59,.5,'terra'],[46,56,47,59,.41,'terra'],[40,65,43.6,66.2,.55,'terra'],
   [63,56,64,59,.4,'terra'],[72.9,56,74.1,59,.5,'terra'],
   // Três descidas até a rua das casas.
   [15,59,17,80,.68,'terra'],[39,59,41,80,.68,'terra'],[63,59,65,80,.68,'terra'],
   // Drift, gramado do drone e festa.
   [4.6,49.4,6.6,52,.4,'terra'],[60.7,40,62.3,45,.5,'terra'],[58.8,43.9,65,45.1,.55,'terra'],
   // Do girassol e do jardim de sebes até as descidas.
   [16,65,39.6,66.2,.55,'terra'],[29,65.4,30,70.4,.45,'terra'],[64.6,68.5,79.4,69.7,.55,'terra'],[71.6,45,73.6,52,.6,'terra'],
   ...Object.values(casas).map(x=>[x-.13,76.8,x+1.13,80,.5,'terra'])
 ];
 // [largura, linha do meio]. Só onde a curva tem motivo.
 const curvas=[
   [1.6,suave([[26,28],[26,31],[26,33.6],[27.1,35.5],[30.2,36.7]],4)],
   [1.6,suave([[59,28],[59,31],[59,33.6],[57.9,35.5],[54.8,36.7]],4)],
   [1.6,[[71,28],[71,39.4]]]
 ];
 // Encontros redondos com uma flor no meio.
 const rotatorias=[[18,40,1.9],[MEIO,52,1.9],[17,59,2.1],[61.5,44.5,1.65],[73.5,69.1,1.7]];
 const palco=[72.6,46.3,2.5];
 // Calçadas de cantaria: [x0, y0, x1, y1, bocas das ruas que chegam nelas, friso].
 const calcadas=[
   [14,10.9,35,18,[[17,17.1,2,1.3]],'#b45f60'],
   [50,10.9,80,18,[[78,17.1,2,1.3]],'#b45f60'],
   [17,24.93,39.6,28,[[17,24.7,2,3.5]],'#56968b'],
   [45.4,24.93,80,28,[[78,24.7,2,3.5]],'#74839f'],
   [37.2,56.98,48.4,60.86,[[37,58,1.3,2],[47,58,1.5,2],[41.5,56.7,2,1.2]],'#ab704c']
 ];
 const praca=[35,12,50,18];
 // O que é pedra para o passo e para as patas do cão farejador.
 const pedra=(x,y)=>calcadas.some(([l,t,r,b])=>x>l&&x<r&&y>t&&y<b)||x>praca[0]&&x<praca[2]&&y>praca[1]&&y<praca[3]||
   noPasseio(x,y)<0||noLargo(x,y)<0;

 /* ---------- quintais com cerca: [esquerda, direita, fundo, frente, portão] ---------- */
 // O portão tem duas casas, no fundo e na frente, no caminho que atravessa o jardim.
 const quintais=[[22,29,29,33,25],[55,62,29,33,58],[66,75,30,36,70]];
 const atividades=[
   [34,9,'roseira','ritmo','FLORES'],[23,30,'lousa','contas','CONTAR'],
   [73,34,'xilofone','musica','TOCAR'],[12,6,'caixa','cultivar','REGAR']
 ];

 /* ---------- luz, vasos e bandeirinhas ---------- */
 const lampioes=[
   ...dois([[39,19],[39,22],[35,12],[33,17],[27,17],[21,17],[15,17],[33,28],[20,28],[30,33]]),
   [29,46],[55,46],[36,49],[48,49],[27,38],[57,38],[76,28]
 ];
 const vasos=dois([[33,12],[20,12]]).concat([[71,12],[78,12]]);
 // Cada varal liga dois lampiões vizinhos da mesma linha, seis casas de vão.
 const varais=[[39,19],[39,22],[57,17],[63,17],[69,17]];
 const placas=[[38,18,'CASTELO'],[16,22,'FAZENDA'],[47,24,'VILA'],[37,29,'LAGO'],[16,35,'FLORESTA'],[58,42,'CAMPO'],
   [21,53,'POMAR'],[44,54,'MOINHO'],[69,54,'APIÁRIO']];
 const faixas=[
   [17,18.36,2,.92,'v'],[78,18.36,2,.92,'v'],[40,18.42,5,1.1,'v','arco'],[17,23.8,2,.92,'v'],[78,23.8,2,.92,'v'],
   [15,77.72,2,.92,'v'],[39,77.72,2,.92,'v'],[63,77.72,2,.92,'v'],
   [17.5,79,.95,2,'h'],[41.5,79,.95,2,'h'],[65.5,79,.95,2,'h']
 ];
 const tampas=[[18,21.4],[79,21.4],[7.4,80.1],[30.9,80.1],[60.3,80]];
 const correio=[52.56,58.56,65.56].map(x=>[x,11.65]);
 const poleiros=[[33.74,14.63,1],[47.51,29.89,-1],[56.42,14.78,1],[53.75,31.4,-1],[65.72,29.11,1],[70.5,16.45,-1],[20.43,34.65,1]];

 /* ---------- gente ---------- */
 const pessoas={vini:[45,14],ro:[39,14],juh:[11,18],vi:[15,33],airton:[51,13],matheus:[72,44],barbara:[74,44],romeu:[71,46],
   japa:[5,49],alexandre:[60,45],max:[63,45],vitorio:[4,32],una:[37,15],joe:[47,15],otto:[40,15],aila:[45,15],teslinha:[43,15]};
 // Onde a Lolo chega quando visita cada um.
 const visitas={vini:[45,15],ro:[39,15],juh:[10,17],vi:[15,34],airton:[51,14],japa:[4,50],matheus:[72,46],barbara:[74,46],romeu:[71,47],
   alexandre:[60,46],max:[63,46],vitorio:[4,33],una:[40,15],joe:[44,15],otto:[40,15],aila:[45,15],teslinha:[43,15]};
 // [peça, x, y, folga em x, folga em y, dono]
 const patios=[['obra',13,30,2,1,'vi'],['pickup',6,30,1,1,'vitorio'],['mesaDJ',73,45,1,0,'matheus'],['poste',51,12,0,0,'airton'],['aula',8,18,0,0,'juh']];
 const drone=[58.82,44.26],pistinha=[65.86,44.12],drift={x:5.5,y:42.5,r:4.65,carX:5.5,carY:48.65};
 const abrigos={vini:[42,12],ro:[42,12],juh:[13,16],max:[62,45],alexandre:[61,45]};
 const guardaChuva={juh:[13.5,16.04],max:[62.40,45.15],alexandre:[61.32,45.81]};
 // Entrada da água: última casa seca e o caminho a nado, uma casa por vez.
 const banho={margem:[46,33],nado:[[46.5,34.5],[46.5,35.5],[46.5,36.5],[47.5,36.5],[48.5,36.5],[48.5,37.5]],volta:[46.5,33.5],fundo:37};
 const caes={
   una:[[7,17],[11,17,'juh']],joe:[[70,16],[51,14,'airton']],
   otto:[[42,31],[14,34,'vi']],aila:[[54,26],[4,33,'vitorio']],
   teslinha:[[60,16],[39,15,'ro']]
 };
 // Origem, anfitrião, início, fim, destino e, quando houver, turno (0/1).
 const encontros=[
   ['vini','airton',28,99,53,13],['vitorio','vi',142,194,13,33],
   ['vini',null,235,339,...banho.margem,0],['ro','juh',384,465,13,18,0],
   ['ro',null,239,356,...banho.margem,1],['ro','airton',142,204,53,13],
   ['vi','juh',208,283,13,18],['airton','vini',345,398,47,14],
   ['vini','airton',412,482,53,13,1],['vitorio','vi',333,382,13,33,0]
 ];
 // Passeio da Tia Debs na praça, compras com a Tia Lê e as voltas da noite.
 const calcadao={y:16.67,x:[38.5,48.25,46,40,34.2],cao:17.39};
 const vitrine={loja:'bombons',encontro:[75,16],fim:75.16};
 const noturnos=[['airton',51,16],['eduarda',42,16],['mariana',54,26]];

 /* ---------- caminhonete ---------- */
 const porteira={x:1.74,y:3.92},garagem=[6.5,30.5],encontro=[1.74,23.7];

 /* ---------- natureza que se colhe ---------- */
 const coleta=[
   ['c1',14,36,'cogumelo'],['c2',3,35,'cogumelo'],['c3',15,43,'cogumelo'],['c4',21,43,'cogumelo'],['c5',24,48,'cogumelo'],
   ['a1',7,34,'amora'],['a2',25,42,'amora'],
   ['f1',28,31,'flor'],['f2',56,31,'flor'],['f3',60,31,'flor'],['f4',58,47,'flor'],['f5',35,30,'flor'],['f6',50,30,'flor'],
   ['bosque15',14,47,'amora'],['bosque38',34,57,'flor'],['bosque56',26,43,'cogumelo'],['bosque62',68,48,'amora'],['bosque71',66,42,'flor'],['bosque77',77,37,'cogumelo']
 ];
 const pesqueiros=[[38,35,3],[32,42,2.2],[52,65,2.4]];
 const presentes=[[36,19],[48,19],[36,21],[48,21],[34,20],[50,20],[35,23],[49,23]];
 const borboletas=[['Rosa','Campo',66,41,65,42],['Laranja','Fazenda',6,15,7,16],['Azul','Lago',46,30,45,31],
   ['Verde','Floresta',16,42,17,43],['Lilás','Bosque',20,38,20,40],['Amarela','Pomar',14,60,12,59]];
 const voo=[[26,31],[12,21]];

 /* ---------- regiões e destinos de viagem ---------- */
 const regioes=[
   {n:'CASTELO',e:'🏰',r:[34,2,50,23],go:[42,13]},{n:'FAZENDA',e:'🐔',r:[2,2,16,36],go:[12,17]},
   {n:'VILA',e:'🏘️',r:[17,2,33,28],go:[24,16]},{n:'LAGO',e:'🎣',r:[28,24,57,49],go:[42,31]},
   {n:'FLORESTA',e:'🌲',r:[17,29,27,38],go:[18,34]},{n:'CAMPO',e:'🌸',r:[58,29,69,50],go:[64,40]},
   {n:'LOJAS',e:'🧁',r:[51,2,81,28],go:[64,16]},{n:'BOSQUE',e:'🎵',r:[11,37,27,50],go:[18,42]},
   {n:'TRILHA',e:'🍁',r:[11,51,81,52],go:[42,51]}
 ];
 const extras=[{n:'CASAS',e:'🏡',r:[2,70,81,83],go:[39,79]},
   {n:'FESTA',e:'🎧',r:[70,41,77,50],go:[73,47],art:'piano'},{n:'DRIFT',e:'🏁',r:[0,37,10,51],go:[4,50],art:'carrinho'}];
 const vale=[{n:'POMAR',e:'🍎',r:[2,53,24,69],go:[13,59],icon:'maca'},{n:'MOINHO',e:'🌾',r:[25,53,54,69],go:[39,59],icon:'moinho'},
   {n:'APIÁRIO',e:'🍯',r:[55,53,81,69],go:[66,59],icon:'mel'}];
 // Som por lugar.
 const lugares={festa:[73.5,45.5],oficina:[7,29],horta:[11,20,12],lago:[MEIO,40]};
 // Noites mais cheias de vaga-lumes.
 const campos=[[27,30,57,50],[2,28,27,50],[57,41,81,50],[2,53,81,71]];

 /* ---------- jardins ---------- */
 // Peças baixas de Quintais: [x, y, peça]. As da frente do castelo já têm colisão própria.
 const canteiros=[];
 const por=(id,lista)=>{for(const [x,y] of lista)canteiros.push([x,y,id])};
 const fila=(x0,x1,y,fora=[])=>{const r=[];for(let x=x0;x<=x1;x++)if(!fora.includes(x))r.push([x,y]);return r};
 // Fundos das lojas: cerca viva contínua, com uma passagem entre cada par.
 por('muro',dois(fila(15,35,7,[20,21,27,34])));por('cedro',dois([[21,7],[34,7]]).slice(0,4));
 por('real',dois([[21,9],[33,9],[35,8]]));por('cedro',dois([[35,10],[36,8]]));por('roseira',[[50,9]]);
 // Beira de baixo da Rua Real: flores e cedrinhos em ritmo, sem tapar vitrines.
 por('real',dois([[23,18],[26,18],[29,18],[32,18]]));por('muro',dois([[24,18],[25,18],[30,18],[31,18]]));
 por('cedro',dois([[22,18],[28,18],[34,18]]));por('real',[[67,18],[70,18],[73,18],[76,18]]);por('muro',[[68,18],[69,18],[74,18],[75,18]]);
 por('cedro',[[71,18],[72,18],[77,18]]);
 // Entre as casas da Rua de Baixo.
 por('cedro',dois([[27,24],[34,24],[20,24]]).concat([[65,24],[71,24],[72,24]]));por('muro',dois([[26,24],[35,24],[36,24],[21,24]]).concat([[58,24]]));
 por('banco',dois([[26,21],[33,21]]).concat([[72,21]]));por('roseira',dois([[30,21]]).concat([[66,21]]));
 // Dentro dos três jardins.
 for(const [l,r,t,b,g] of quintais){
   for(let x=l+1;x<r;x++)if(x<g-1||x>g+2)canteiros.push([x,t+1,x%3?'muro':'cedro']);
   por('real',[[l+1,b-1],[r-1,b-1]]);
 }
 por('banco',[[28,32],[56,32],[69,33],[60,32]]);por('parque',[[68,32]]);
 // Jardim de sebes do sul: dois desenhos espelhados na pracinha, com um caramanchão no fim.
 const sebe=x=>147-x-1;
 for(const [x,y,id] of [[67,67,'cedro'],[68,67,'muro'],[69,67,'muro'],[70,67,'muro'],[71,67,'cedro'],[67,71,'cedro'],[68,71,'muro'],[69,71,'muro'],[70,71,'muro'],[71,71,'cedro'],
   [69,68,'real'],[69,70,'real']])canteiros.push([x,y,id],[sebe(x),y,id]);
 por('roseira',[[80,68],[80,70]]);por('banco',[[73,67],[73,71],[80,69]]);
 // Em volta do lago, sempre do lado de fora do calçadão.
 por('banco',[[33,31],[51,31],[27,43],[57,43],[33,49],[26,37]]);
 por('real',[[34,31],[50,31]]);por('cedro',[[32,32],[52,32],[31,49],[54,49]]);
 por('banco',[[20,37],[64,47],[69,43]]);por('real',[[65,38],[77,42],[77,43],[69,42]]);por('cedro',[[70,42],[77,41],[57,37]]);

 /* ---------- um detalhe para cada bairro: [x, y, peça, lado]. Os modelos moram em recantos51.js ---------- */
 const recantos=[
   // Alameda: duas topiarias, estandartes na entrada e floreiras compridas entre os postes.
   [37,19,'topiaria.coracao'],[47,19,'topiaria.estrela'],...dois([[35,18,'estandarte'],[39,21,'floreira']]),
   // Uma vitrine por loja e só uma, encostada na fachada: a porta e a calçada continuam livres.
   [15,11,'banca_flores'],[22,11,'mudas'],[28,11,'frutas'],[56,11,'manequim'],[62,11,'balanco_cadeira'],[69,11,'mesa_padaria'],[76,11,'carrinho_rosquinha'],
   [25,25,'cavalete'],[32,25,'lapis'],[56,25,'suco'],[63,25,'frascos'],[70,25,'barril'],[77,25,'musica'],[64,38,'pneus'],
   // Lago.
   [47,31,'salva_vidas'],[40,46,'castelo_areia'],
   // Clareira do bosque, com toras em volta da fogueira apagada.
   [23,46,'fogueira'],[22,44,'tora'],[25,46,'tora',1],[23,48,'tora'],[24,44,'barraca'],
   [12,47,'tronco'],[21,41,'tronco'],[20,48,'cogumelos.0'],[15,41,'cogumelos.1'],[27,46,'cogumelos.2'],[16,36,'cogumelos.0'],
   [15,38,'casa_passaro'],[19,36,'casa_passaro'],[30,48,'casa_passaro'],
   // Festa e parquinho.
   ...[[70,43],[76,43],[70,49],[76,49]].map(p=>[...p,'poste_festa']),[71,50,'arco_baloes'],[75,47,'mesa_festa'],
   [68,35,'escorregador',1],[72,32,'gangorra'],
   // Pomar, moinho e apiário.
   [35,57,'carroca'],[9,57,'cerquinha'],[26,60,'cerquinha'],[33,60,'cerquinha'],[76,60,'cerquinha'],[9,63,'escada_pomar'],[44,56,'farinha'],[66,61,'mel'],
   // Obra do Tio Vi.
   [16,30,'tijolos'],[16,32,'cone'],[10,29,'cone'],[11,32,'placa_obra']
 ];
 // O que cada família guarda no quintal, à direita da casa.
 const quintal51={hortela:'varal',canela:'bicicleta',melodia:'violao',cometa:'foguete',cedro:'lenha',amora:'casa_cachorro'};
 // Na água, sem colisão. Patos: [centro x, y, raio x, y, rapidez, filhotes].
 const agua51=[[45.15,36.7,'barco'],[35.2,42.2,'regia'],[50.6,40.6,'regia'],[41.2,44.4,'regia']];
 const patos=[[36.6,39.6,1.8,.9,.2,3],[47.4,42,1.5,.7,-.17,1]];
 // Varais de luz: [x, y do poste, vão em x, vão em y].
 const luzinhas=[[70,43,6,0],[70,43,0,6],[76,43,0,6]];
 // Claridade da festa à noite: [x, y, raio, cor, força].
 const brilhos=[[73.5,43.6,46,'255,220,150',.5],[70.6,46.8,36,'255,214,160',.42],[76.4,46.8,36,'255,214,160',.42],[72.7,47.6,38,'255,170,214',.4]];
 const pistaDanca=[70.92,46.1,4,3],clareira=[23.5,46.6,2.15];
 // Casas da clareira, da entrada e da frente dela, sem copa que esconda a fogueira.
 const naClareira=(x,y)=>Math.hypot(x+.5-clareira[0],y+.5-clareira[1])<2.75||y===46&&x>18&&x<23||x>20&&x<27&&y>47&&y<51;

 // Árvores com lugar certo: [x, y, espécie].
 // Sempre em bosquetes de três a cinco, com clareira entre um e outro.
 const arvores=[
   // Atrás das lojas, iguais dos dois lados do castelo.
   ...dois([[16,4,'cherry'],[18,3,'pine'],[19,5,'oak'],[17,6,'oak'],[25,4,'oak'],[27,3,'cherry'],[28,5,'pine'],[34,4,'pine'],[35,2,'oak'],[33,3,'cherry'],[36,6,'cherry']]),
   [73,3,'oak'],[75,4,'cherry'],[74,6,'pine'],[77,4,'oak'],
   // Entre os jardins e o lago, também em par.
   ...dois([[20,30,'cherry'],[21,32,'oak'],[20,34,'pine'],]),
   // Parque: moldura do gramado do drone e da festa.
   [57,48,'oak'],[58,50,'cherry'],[60,49,'pine'],[56,49,'pine'],[65,49,'oak'],[67,50,'cherry'],
   [77,33,'oak'],[76,38,'cherry'],[74,38,'oak'],[77,35,'pine'],
   // Pomar e beira das estradas do vale.
   [9,54,'oak'],[10,56,'pine'],[11,54,'cherry'],[4,61,'oak'],[3,63,'cherry'],[5,64,'pine'],
   [33,54,'cherry'],[34,56,'oak'],[36,55,'pine'],[48,54,'oak'],[49,57,'cherry'],
   [55,55,'pine'],[57,54,'cherry'],[57,57,'oak'],[79,55,'cherry'],[80,57,'oak'],[79,59,'pine'],
   [78,62,'oak'],[80,63,'cherry'],[79,65,'pine'],
   // Perto das casas.
   [5,68,'cherry'],[7,69,'oak'],[6,70,'pine'],[4,70,'oak'],[11,67,'pine'],[12,69,'cherry'],[10,70,'oak'],
   [43,68,'cherry'],[45,69,'oak'],[44,70,'pine'],[46,71,'cherry'],[42,70,'pine'],
   // O resto fica aberto: são os gramados onde cabem os enfeites da Lorena.
   [57,69,'oak'],[59,70,'cherry'],[60,68,'pine'],[61,70,'oak'],[58,67,'pine']
 ];
 // Bosque: mais fechado longe dos caminhos. [x0, y0, x1, y1, densidade]
 const bosques=[[2,34,16,37,.26],[11,42,16,50,.24],[20,42,29,50,.23],[20,34,21,37,.3],[11,29,16,30,0],[24,34,25,36,.24],[2,28,3,33,0]];
 // Pomar, moinho e apiário: nada em cima das estradas novas.
 const enfeites=[
   [21,54,'buque.0'],[26,54,'espantalho'],[4,54,'cesta'],[25,61,'feno'],[25,62,'cesta'],[20,60,'buque.1'],[12,55,'buque.0'],
   [38,63,'banco'],[45,63,'buque.1'],[49,55,'feno'],[45,54,'buque.0'],[61,60,'banco'],[76,58,'banco'],[75,57,'buque.3'],
   // Campo de girassóis.
   [28,71,'espantalho'],[31,71,'feno'],[28,64,'banco'],[31,64,'cesta'],[38,64,'buque.1'],[38,71,'buque.1'],[20,71,'buque.1'],
   // Beira-rio: bancos e flores nas duas margens, perto das pontes.
   [50,54,'banco'],[55,53,'buque.2'],[50,57,'buque.2'],[50,61,'banco'],[55,62,'banco'],[49,62,'buque.2'],[50,66,'buque.2'],[54,65,'buque.2'],
   [50,69,'banco'],[54,69,'banco'],[49,70,'buque.2'],[55,70,'buque.2'],[55,49,'buque.2'],[50,50,'buque.2'],
   // Bancos no fim da rua das casas.
   [4,80,'banco'],[4,78,'buque.1'],[76,80,'banco'],[76,78,'buque.3'],
   [8,67,'buque.1'],[13,67,'banco'],[41,67,'banco'],[41,68,'buque.1'],[62,66,'buque.3'],[62,65,'banco'],[66,62,'buque.3'],[72,64,'banco']
 ];
 // Fileiras de girassóis de três em três: [x da primeira, y]. Entre as linhas dá para passear.
 const girassois=[...[21,24,32,35].map(x=>[x,63]),...[67,69].flatMap(y=>[20,23,26,30,33,36].map(x=>[x,y]))];
 // Juncos na beira: ângulos no lago (fora do píer, da foz e dos pesqueiros) e alturas no rio.
 const juncos={lago:[.05,.2,.36,1.18,1.4,1.62,1.95,2.12,3.42,3.62,3.9,5.2,5.42,5.9,6.1],rio:[49.2,49.7,53.9,54.5,56.2,57,61.2,61.8,63.4,64.6,66.2,66.9,68.6,70.2,71.1,74.2,75.6,77.3]};
 const vitorias=[[34.2,38.4],[51.6,38.3],[36.6,43.6],[45.9,44.2],[33.3,41.2],[52.9,55.9],[51.9,67.6]];

 /* ---------- partida antiga ---------- */
 // Quanto andou cada bairro da vila 5.0: [x0, y0, x1, y1, dx, dy].
 const mudancas=[
   [20,2,38,27,14,0],[39,2,57,26,12,0],[58,2,81,29,0,0],[14,2,19,16,1,-1]
 ];
 const mudou=(x,y)=>{const m=mudancas.find(([a,b,c,d])=>x>=a&&x<=c&&y>=b&&y<=d);return m?[x+m[4],y+m[5]]:[x,y]};
 // Uma vez só. `cabe(peça,x,y)` responde se ela fica bem ali. O que não couber volta para a mochila.
 function migrar(s,cabe){
   if(s.planta51)return false;
   const antes=s.garden.splice(0);
   for(const g of antes){
     const [x,y]=mudou(g.gx,g.gy);let vaga=null;
     for(let r=0;r<=2&&!vaga;r++)for(let j=-r;j<=r&&!vaga;j++)for(let i=-r;i<=r&&!vaga;i++)
       if(Math.max(Math.abs(i),Math.abs(j))===r&&cabe(g,x+i,y+j))vaga=[x+i,y+j];
     if(vaga){g.gx=vaga[0];g.gy=vaga[1];s.garden.push(g)}
     else s.inv[g.id]=(s.inv[g.id]||0)+1;
   }
   // As caixas procuram de novo um lugar perto da praça.
   for(const b of s.boxes)if(b.scope==='jardim')b.gx=b.gy=null;
   s.planta51=true;return true;
 }

 return {W,H,EIXO,MEIO,par,lago,passeio,largo,rio,elipse,noRio,noPasseio,noLargo,ponteOval,pier,pontes,naPonte,
   portas,casas,casaY,ruas,curvas,rotatorias,palco,calcadas,praca,pedra,quintais,atividades,
   lampioes,vasos,varais,placas,faixas,tampas,correio,poleiros,
   pessoas,visitas,patios,drone,pistinha,drift,abrigos,guardaChuva,banho,caes,encontros,calcadao,vitrine,noturnos,
   porteira,garagem,encontro,coleta,pesqueiros,presentes,borboletas,voo,regioes,extras,vale,lugares,campos,
   canteiros,girassois,recantos,quintal51,agua51,patos,luzinhas,brilhos,pistaDanca,clareira,naClareira,arvores,bosques,enfeites,juncos,vitorias,mudancas,mudou,migrar};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Planta51;
