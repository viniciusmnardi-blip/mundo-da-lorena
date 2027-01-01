// Posições em casas do tabuleiro. As oficinas não ocupam as calçadas.
const Familia=(()=>{
 const profiles={},planta=typeof Planta51==='undefined'?require('./planta51'):Planta51;
 function person(id,name,cor,hairColor,hair,extras,games,line,scale=1.12){
   const [x,y]=planta.pessoas[id]||[];
   const look={skin:0,cor,hair,hairColor,crown:'nada',shoes:'marrom',smile:true,...extras};
   profiles[id]={id,name,look,line,games,scale,hx:x,hy:y,fixed:true,family:true,kid:id==='max'||id==='romeu'};
 }
 person('vini','Papai Vini',0x292939,'castanho','curto',{boy:true,beard:.72,eye:0x447592,fone:true},['circuito','torre','contas','fogos47'],'Vamos montar um brinquedo?');
 person('ro','Mamãe Ro',0x865438,'mel','longo',{acc:'colar',dress:'babado'},['vestir','cha','arrumar','guardar','mover','banho42'],'Vamos combinar as roupas?');
 person('juh','Tia Juh',0x563139,'cafe','longo',{acc:'oculos',glass:'clear',dress:'macacao'},['hortinha','cultivar','frutas','ritmo'],'Vamos plantar uma cenoura juntas?',1.25);
 person('vi','Tio Vitorinho',0x2a7471,'preto','curto',{boy:true,beard:1.1,glass:'sun'},['tijolos','encaixe','parede','ponte'],'Duas pessoas estão me ajudando na obra. Vamos construir?',1.27);
 person('jo','Vovó Jô',0xffefdd,'cinza','longo',{acc:'colar',neck:'pedra',ear:'perola'},['pao','batedeira','camadas','acucar','cozinhar'],'Hoje tem pão quentinho e bolo!');
 person('airton','Vovô Airton',0x302e38,'prata','curto',{acc:'oculos',boy:true},['fios','luz','sombras'],'Eu cuido do poste. Vamos acender a lanterna de brinquedo?');
 person('matheus','Tio Matheus',0xff862d,'castanho','curto',{boy:true,beard:.77,fone:true,shoes:'branco'},['discos','musica','banda47'],'Vamos girar o disco juntos?',1.17);
 person('barbara','Tia Bárbara',0x784332,'mel','longo',{fone:true,dress:'macacao',acc:'colar',ear:'perola',shoes:'branco'},['estrelas','voa47','baloes54'],'Vamos iluminar a festa com estrelas?',1.13);
 person('romeu','Primo Romeuzinho',0x2468dd,'loiro','curto',{boy:true,shoes:'botas'},['herois46','espelhos54','escalada54'],'Vamos brincar com os meus super-heróis?',.82);
 person('japa','Tio Japa',0x312f54,'preto','curto',{boy:true,shoes:'verde'},['pintura46','adesivos46','lavagem46'],'Olha a pista de drift! Vamos cuidar dos carros?',1.14);
 person('alexandre','Tio Alexandre',0x2e3042,'castanho','curto',{boy:true,pad:true,eye:0x578597},['voo','trilha','fotos54'],'Olhe o voo do meu drone!',1.18);
 person('max','Priminho Max',0x262235,'cafe','curto',{boy:true,pad:true,max:true},['pista','formas','trilhos54'],'Vrum, vrum! Vamos brincar?',.76);
 person('mariana','Tia Mariana',0xfff5e6,'preto','longo',{xadrez:true,crown:'laco',ear:'perola'},['costura','pulseira','tear43','sequencia','pintar','vitral','colorir47'],'Vamos costurar um vestido?');
 person('eduarda','Tia Du',0x3e3244,'mel','longo',{acc:'oculos',glass:'clear'},['perfumaria','lavar','memoria','bolhas'],'Temos frascos de muitos tamanhos!');
 person('le','Tia Lê',0x342c3d,'castanho','coque',{ear:'perola'},['rosquinhas','metade','sorvete47','balanca'],'Vamos enfeitar rosquinhas?');
 person('debs','Tia Debs',0x383342,'cafe','curto',{dress:'macacao',ear:'perola'},['garagem','patio43','pneus43'],'Vamos deixar os carros brilhando? O Kurt veio ajudar!');
 person('vitorio','Vovô Vitório',0xeb487a,'cafe','curto',{boy:true,beard:1.62,acc:'colar'},['carga','entregas','vias43','correio'],'Minha caminhonete está tocando música!',1.17);
 // Cabelo loiro comprido com as pontas escuras, argolas, blusa branca e calça jeans.
 person('tiajo','Tia Jô',0xfff7ea,'dourado','longo',{pontas:0x4a2a1e,ear:'argola',dress:'macacao',shoes:'branco',apron:0x3f9a6a},['buque54','canteiro54','poda54'],'Oi, Lorena! Vamos montar um buquê bem bonito?');
 const dogs=['una','joe','kurt','otto','aila','teslinha'];
 const stores={autos:['debs','Carros da Tia Debs'],doceria:['jo','Padaria da Vovó Jô'],casinha:['mariana','Ateliê da Tia Mariana'],bombons:['le','Rosquinhas da Tia Lê'],gelato:['eduarda','Perfumaria da Tia Du'],boutique:['ro','Boutique da Mamãe Ro'],floricultura:['tiajo','Floricultura da Tia Jô']};
 // A equipe do balcão não entra no mapa da família. Cada loja mantém o
 // próprio atendimento ao receber um familiar ou quando ele sai para passear.
 const staff={};
 function attendant(shop,name,skin,cor,hair,hairColor,extras={}){
   const look={skin,cor,hair,hairColor,smile:true,crown:'nada',shoes:'marrom',...extras};
   staff[shop]={id:'balcao_'+shop,attendant:true,name,look,scale:1.1};
 }
 attendant('moveis','Marceneiro',2,0x26729c,'curto','preto',{boy:true,beard:.86,apron:0xa45838});
 attendant('floricultura','Florista',1,0x30976c,'trancas','castanho',{crown:'flores',apron:0xff9eac});
 attendant('pomar','Feirante',3,0x9c4030,'coque','preto',{crown:'chapeu',apron:0xf9c466});
 attendant('estufa','Jardineiro',0,0x327e67,'curto','ruivo',{boy:true,crown:'bone',apron:0x8ec85b});
 attendant('sucos','Atendente de sucos',2,0x229ba4,'rabo','cafe',{crown:'laco',apron:0xf99535});
 attendant('venda','Vendedor',1,0x7c5797,'curto','cinza',{boy:true,glass:'clear',acc:'oculos',apron:0x5d986a});
 attendant('cogumelo','Guia do bosque',0,0xc84b52,'longo','ruivo',{crown:'gorro',acc:'colar'});
 attendant('arvore','Monitor',3,0x268675,'curto','preto',{boy:true,crown:'bone',traje:'jardineira'});
 attendant('conservatorio','Maestro',2,0x50397f,'curto','prata',{boy:true,beard:.64,fone:true});
 attendant('escola','Professora',3,0x335ba5,'coque','cafe',{glass:'clear',acc:'oculos',ear:'perola'});
 attendant('galinheiro','Fazendeira',1,0x3575a8,'trancas','mel',{crown:'sol',traje:'jardineira'});
 attendant('autos','Mecânica',2,0x225475,'rabo','castanho',{crown:'bone',traje:'jeans'});
 attendant('doceria','Padeira',3,0xfff1d7,'coque','preto',{apron:0xb93250,chef:true});
 attendant('casinha','Costureiro',0,0x3c8eaa,'curto','cafe',{boy:true,glass:'clear',acc:'oculos'});
 attendant('bombons','Confeiteiro',1,0xfff8df,'curto','ruivo',{boy:true,apron:0x95486a,chef:true});
 attendant('gelato','Perfumista',0,0x7671b8,'longo','cafe',{ear:'gota'});
 attendant('boutique','Modista',1,0xb43571,'coque','ruivo',{acc:'colar'});
 const places=planta.visitas;
 // Quem atende estas três lojas também convida para brincar do que faz ali.
 for(const [shop,games,line] of [
  ['escola',['palavras','silabas','tracos54'],'Vamos brincar com as letras?'],
  ['galinheiro',['bichos','pastor54','vozes54'],'Os bichinhos estão com fome. Vamos ajudar?'],
  ['cogumelo',['tempo','pegadas54','vagalumes54'],'Olhe o céu! Como está o tempo hoje?']
 ])Object.assign(staff[shop],{games,line});
 // As outras lojas entregam o recado de quem cuida daquela brincadeira.
 const convites={pomar:'A Tia Juh trouxe frutas da horta. Vamos contar?',estufa:'A Tia Juh planta flores aqui. Vamos ajudar?',sucos:'A Tia Lê quer pesar os doces na balança.',arvore:'A Tia Mariana guarda os colares dela aqui.',conservatorio:'O Tio Matheus ensaia aqui. Vamos tocar?'};
 // A própria Lolo chama para a foto da família e para as frutas preferidas dela.
 const lolo={id:'lorena',ani:'lorena',name:'Lorena',games:['quebra47','cesta47','quarto54'],line:'Vamos brincar no meu quarto?'};
 const petGames={una:['banhoPet','visita','passeio54'],joe:['lacos43','look54','danca54'],kurt:['busca43','disco54','lago54'],otto:['gol43','penalti54','embaixada54'],aila:['agil43','corrida54','slalom54'],teslinha:['tesouro43','labirinto47','setas54']};
 const NOMES={una:'Una',joe:'Joe',kurt:'Kurt',otto:'Otto',aila:'Aila',teslinha:'Teslinha'};
 // Um anfitrião por jogo. O desafio surpresa e o retrato da tela saem daqui.
 const donos=new Map();
 for(const p of [...Object.values(profiles),...Object.entries(petGames).map(([id,games])=>({id,ani:id,name:NOMES[id],games})),...Object.values(staff).filter(s=>s.games),lolo])
  for(const id of p.games)donos.set(id,p);
 const anfitriao=(id,pet)=>id==='banhoPet'&&NOMES[pet]?{id:pet,ani:pet,name:NOMES[pet]}:donos.get(id)||null;
 // Cada cachorro convida para o que gosta de fazer.
 const falas={una:'Vamos cuidar de mim?',joe:'Vamos escolher um laço bem bonito?',otto:'Eu sou o goleiro! Chute a bola!',aila:'Vamos correr na pista de saltos?',teslinha:'Vamos procurar um tesouro?'};
 const residents=Object.values(profiles).filter(n=>n.hx!=null).map(n=>({...n}));
 for(const id of ['una','joe','otto','aila','teslinha'])residents.push({id,ani:id,name:id[0].toUpperCase()+id.slice(1),hx:planta.pessoas[id][0],hy:planta.pessoas[id][1],family:true,games:petGames[id],line:falas[id]});
 const patches=planta.patios;
 // O canteiro de demonstração tem estoque separado, sem gastar as sementes da Lorena.
 const lesson={step:-1,time:0,stage:-1};
 const steps=[
  [2.1,'Vamos até o canteiro.'],[1.8,'Uma sementinha na terra.'],[1.6,'Agora vou regar.'],
  [5,'A água e o sol ajudam a crescer.'],[4,'Olhe o brotinho!'],[4,'Já tem folhas!'],
  [2,'A cenoura cresceu!'],[1.6,'Hora de colher!'],[2,'Pronto! Agora é a sua vez.']
 ];
 // Ângulos estáveis em radianos. Os pequenos olhares usam as mesmas malhas
 // em cache, sem rasterizar uma cabeça nova a cada quadro.
 const poses={
   // corpo, giro do pescoço, elevação do rosto, período e defasagem
   vini:[.42,.19,.49,9,2], ro:[-.88,-.24,.49,8,4],
   vi:[-1.31,-.25,.55,10,1], juh:[.55,.19,.42,12,8],
   airton:[.57,.27,.76,11,4], japa:[-.25,-.15,.38,7,3],
   matheus:[-.19,.17,.33,5,2],barbara:[.12,-.31,.29,5,4],romeu:[-.68,.21,.45,5,2],
   alexandre:[.47,.21,.79,8,1], max:[-1.18,-.34,.35,6,4],
   otto:[.89,.1,.3,7,1], aila:[-.74,.1,.4,6,3],teslinha:[.67,0,0,6,2],balcao:[-.42,.2,.54,7,2],
   vitorio:[-1.13,-.27,.55,9,5], una:[-.96,0,0,7,2], joe:[.7,0,0,9,6],
   jo:[.1,.18,.58,10,7], mariana:[-.61,-.18,.53,8,2],
   eduarda:[.21,.17,.44,11,1], le:[-.87,-.19,.61,9,3],
   debs:[.18,-.28,.45,9,4], tiajo:[-.24,.2,.5,10,3], boutique:[-.32,.22,.52,10,5]
 };
 // Pausas na fala deixam o outro personagem responder. Os gestos usam
 // o mesmo relógio dos balões, sem timers ou sorteios a cada quadro.
 function gesture(n,t){
   if(n.ani||n.walk||n.swim||n.night||n.threshold)return '';
   if(n.action)return n.action;
   if(!n.chat){
     if(n.id==='matheus'||n.id==='barbara')return 'dj';
     if(n.id==='romeu')return 'herois';
     if(n.id==='japa')return 'pit';
   }
   if(n.talk>0)return '';
   if(n.chat){
     const speaking=(Math.floor(t/3.4)%2===0)===n.flip;
     return speaking?(t%3.4<1.47?'speak':''):(t%3.4<.98?'nod':'');
   }
   if(n.cover&&!n.inside)return '';
   if(n.id==='vitorio')return t%12<5.2?'dance':'';
   if(n.id==='vi')return t%13<1.84?'speak':'';
   if(n.id==='airton')return t%16<2.4?'wave':'';
   if(n.id==='alexandre')return t%24>1&&t%24<23?'pilot':'';
   if(n.id==='max')return t%18>2?'pilot':'';
   if(n.id==='juh'&&lesson.step>=0)return '';
   return undefined;
 }
 function gaze(n,t,player){
   if(n.walk||n.swim||n.happy||n.id==='juh'&&lesson.step>=0)return null;
   if(n.chat){
     const sign=n.flip?1:-1;
     return {body:sign*1.31,turn:sign*.29,lift:.4};
   }
   const pose=poses[n.attendant?'balcao':n.shop||n.id];if(!pose)return null;
   const [body,turn,lift,period,offset]=pose;
   const dx=player.fx-n.fx,dy=player.fy-n.fy,r2=dx*dx+dy*dy;
   // A dupla acompanha a música sem soltar a mesa ao se aproximar alguém.
   if(!n.night&&['matheus','barbara','japa','romeu'].includes(n.id)){
     const visit=r2<9||n.talk>0;
     const glance=(t+offset)%period<1.85;
     if(visit)return {body,turn:dx>0?-.32:.26,lift:n.kid?.69:.51};
     if(n.id==='romeu')return {body,turn:glance?-turn:turn,lift:glance?.5:.23};
     return {body,turn:glance?-turn:turn,lift:glance?.49:lift};
   }
   if(r2>.04&&r2<6.25){
     // Olhar para a criança nas proximidades sem girar as pernas durante a caminhada.
     const step=Math.PI/6,dir=Math.round(Math.atan2(-dx,dy)/step)*step;
     const delta=Math.atan2(Math.sin(dir-body),Math.cos(dir-body));
     const head=Math.abs(delta)<.22?0:Math.sign(delta)*.24;
     return {body:dir-head,turn:head,lift:n.kid?.69:.48};
   }
   // Assiste à decolagem e ao pouso sem girar o corpo de repente.
   if(n.id==='alexandre'&&!n.cover&&!n.night){
     const flightTime=t%24;
     const high=flightTime>3&&flightTime<21;
     return {body,turn:flightTime<12?turn:-turn,lift:high?.79:.56};
   }
   if(n.id==='max'&&!n.cover){
     const side=t%18<6||t%18>13;
     return {body,turn:side?turn:-turn,lift:t%18<2?.47:.29};
   }
   const glance=(t+offset)%period<1.85;
   if(n.ani)return {body:body*(glance?.4:1),turn:0,lift:0};
   return {body,turn:glance?-turn:turn,lift:glance?(lift>.64?.57:.65):lift};
 }
 function teach(n,quiet=false){
   if(lesson.step>=0&&!lesson.quiet)return;
   lesson.step=lesson.time=0;lesson.quiet=quiet;n.talk=0;
 }
 function update(n,dt,say,toast){
   if(n.talk>0){n.talk=Math.max(0,n.talk-dt);return}
   if(n.cover||n.chat||n.id!=='juh')return;
   if(lesson.step<0){
     lesson.idle=(lesson.idle||0)+dt;
     if(lesson.idle<65)return;
     lesson.idle=0;teach(n,true);
   }
   const l=lesson,j=l.step;
   if(!l.time&&!l.quiet){const line=steps[j][1];toast(line);say(line)}
   l.time+=dt;
   const u=Math.min(1,l.time/steps[j][0]);
   n.walk=j===0||j===8;n.dir='side';n.flip=j!==8;
   n.fx=11.5-2.14*(j===0?ease(u):j===8?1-ease(u):1);
   n.action=j===1||j===7?'act':j===2?'carry':'';
   l.stage=j<2||j>=8?-1:Math.min(3,Math.max(0,j-3));
   if(u>=1){
     l.step++;l.time=0;
     if(l.step===steps.length){l.step=-1;l.idle=0;n.walk=false;n.dir='down';n.flip=false}
   }
 }
 const colors=[0xf37470,0x71dac9,0xffcd4c,0xa891f4],wood=0xb56844,iv=0xfff0d1,blue=0x466388,ink=0x343245;
 function prop(id,angle=Vista.angle){
   return Volume.get('familia/'+id+'/'+angle,()=>{
    const m=Volume.mesh(angle),{box,post,rod,ball,cone,group}=m;
    if(id==='obra'){
     box(0,0,0,78,46,2,0xc0aaa2,.7);
     // Paredes em L e tesouras de madeira mostram o volume da obra.
     for(let j=0;j<7;j++){
       for(const side of [-1,1])for(let i=0;i<4;i++){
         if(i===2&&j>=3&&j<6||side===1&&j>i+2)continue;
         box(33*side,-10+7*i,2+j*4.6,4.4,6.9,4.5,[0xc85438,0xe37946,0xf59462][(i+j)%3],.2);
       }
     }
     for(const side of [-1,1]){
       box(side*33,11,2,2.8,2.8,34,wood);
       rod([side*33,11,36],[0,11,52],1.46,wood,6);
       rod([side*34,-7,35],[side*33,11,36],1.7,wood,6);
     }
     rod([0,-7,52],[0,11,52],1.7,0xeeb573,6);
     for(let j=0;j<6;j++)for(let i=0;i<7;i++){
       if(i===3&&j<5||j>=2&&j<5&&(i===1||i===5)||i===6&&j>3)continue;
       box(-29+9.6*i+(j%2)*1.4,-14,2+4.6*j,9.2,5,4.3,[0xcd6141,0xf59862,0xe27954][(i+j)%3],.43);
     }
     for(const a of [-1,1]){
       const x=a*19;
       for(const b of [-1,1])box(x+b*5.3,-13.2,11,1.2,6,14,iv,.2);
       box(x,-13,10,13.8,7.1,1.66,iv);
       box(34*a,-6,1,3,3,35,wood);
       rod([a*34,-6,36],[0,-6,52],1.55,wood,5);
       rod([a*34,-6,34],[0,-6,34],1.5,0xde9155,5);
       for(let j=0;j<3;j++)for(let i=0;i<3-j;i++)box(a*(15+i*6),12,2+3*j,5.67,4.6,2.8,0xd06745,.26);
     }
     for(let j=0;j<3;j++){post(j*6-5,16,2,2.96,5,iv,12);post(j*6-5,16,6.9,2.55,.7,colors[j],12)}
     for(let j=0;j<2;j++)box(29+j*6,5,1,1.12,2,30,0xffb640);
     for(let j=0;j<7;j++)box(32,5,3+4*j,6,2,1,iv);
    }else if(id==='tenda36'){
     for(const i of [-1,1])for(const j of [-1,1])post(i*43,j*23,0,.94,51,iv);
     for(let i=-4;i<=4;i++){
       const tint=i%2?0x217c92:0xffd472;
       box(i*10.5,0,50,10.6,50,2.3,tint,.33);
       box(i*10.5,24,46,10.6,1.6,4.6,tint,.7);
     }
    }else if(id==='pickup'||id==='carro'||id==='sedan'){
     const big=id==='pickup',c=big||id==='sedan'?0xfffaf2:0xe9413b;
     group(0,0,0,0,()=>{
       box(0,0,3,47,20,8.2,c,1.82);box(-4,0,9,19,19,9,0x5187a8,1.27);
       box(-4,0,17,20.3,20,2,c,.79);
       for(const k of [-1,1]){
         for(const x of [-12.5,-4,4.6])box(x,9.26*k,10,1.4,1.23,8,c,.3);
         box(13,8*k,10.38,18,3,3,c,.48);
         box(-22.91,6*k,7,2,5,3,0xffd26b,.42);
         for(const x of [-14,14]){
           rod([x,7*k,4.8],[x,11.5*k,4.8],4.75,ink,12);
           rod([x,11.5*k,4.8],[x,11.9*k,4.8],2.6,0xbbc2cc,10);
         }
       }
       if(id==='sedan')box(13,0,10,16,18,3,c,.64);else box(13,0,11,15,13,.56,ink);box(-23.6,0,5,.95,10,3,ink);
       box(22,0,10,2,17,3,c);box(-23.4,0,3,2,20,1.8,0x9394a5);
     },big?1:id==='sedan'?.83:.33);
    }else if(id==='mesaDJ'){
     const night=0x3c2c5e,vinyl=0x241d38,plum=0x7c55ad;
     box(0,0,0,40,13,10,night,1);
     box(0,0,.4,40.6,13.6,1,plum,.3);
     box(0,0,9.3,41,14,1.6,plum,.44);
     box(0,0,10.8,40.3,13.3,1,blue,.36);
     for(const a of [-1,1]){
       const x=a*23.6,col=a<0?0xff8972:0x61ece5;
       box(x,0,0,9.2,11,19.6,ink,.92);
       box(x,0,19.3,9.3,11.1,1,col,.3);
       for(const z of [5.4,14]){
         rod([x,5.5,z],[x,5.9,z],3.86,vinyl,14);
         rod([x,5.9,z],[x,6.1,z],3.37,plum,14);
         rod([x,6.1,z],[x,6.44,z],2.85,ink,14);
         rod([x,6.44,z],[x,6.68,z],1.68,col,12);
       }
       post(11*a,0,11.7,5.43,.56,col,24);
       post(11*a,0,12.2,5.07,.5,vinyl,24);
       post(11*a,0,12.63,2.28,.38,col,16);
       post(11*a,0,13,.52,.25,iv,12);
       for(let j=0;j<3;j++){
         box(a*(.84+j*1.62),-.45,11.78,.58,5.2,.25,night);
         box(a*(.84+j*1.62),.42-1.71*Math.sin(j+a),12,1.35,1.8,.52,iv,.16);
         post(a*(.84+j*1.62),-4.26,11.75,.66,.71,colors[j],8);
         const u=a*((a>0?34:26)+j*3.3),h=29+j*4.6;
         rod([x,-3,19],[u,-3,h],.16,iv);
         cone(u,-3,h-.71,1,.3,1.48,colors[j+(a>0?1:0)]);
         ball(u,-3,h+3.6,3.91,3.82,4.87,colors[j+(a>0?1:0)]);
         ball(u-1.04,.64,h+5.22,.81,.62,.93,iv);
       }
     }
     for(let j=0;j<12;j++)box(j*3-16.5,6.6,2,2.1,1,3.6+2.4*Math.sin(j),colors[j%4]);
    }else if(id==='drone'){
     for(const i of [-1,1])for(const j of [-1,1]){
       rod([0,0,2],[i*6,j*5,3],.8,ink);post(i*6,j*5,3,1.25,1.5,0xf67c50);
       box(i*6,j*5,4.6,6,.77,.35,ink);
     }
     for(const side of [-1,1]){
       rod([side*2,0,.8],[side*3.6,0,-1.7],.47,ink);
       rod([side*3.6,-2,-1.7],[side*3.6,2,-1.7],.52,ink);
     }
     box(0,0,0,8,6,4,iv,1.1);box(0,0,4,5.62,3.75,.77,0x5dbac7,.32);
     ball(0,3,.7,1.5,1.6,1.5,ink);ball(0,4.3,.83,.81,.38,.81,0x85d7ff);
    }else if(id==='aula'){box(0,0,0,15,13,1.6,wood,1.2);box(0,0,1,13,10,1,0x73392b,.66)}
    else if(id==='poste'){
     box(0,0,0,7,6,12,blue,1);box(0,3,2,6,1,9,0xa5b5be);
     for(let j=0;j<3;j++)ball(j*1.6-1.5,4,7,.65,.5,.65,colors[j]);
     post(0,0,10,1.4,14,ink);ball(0,0,25,3.24,3.24,4.1,0xffed92);cone(0,0,28,4,.5,3,blue);
    }
    return m;
   },4);
 }
 const workers=[0,1].map(i=>({skin:i?1:2,cor:colors[i+1],helmet:true,boy:true,hairColor:'castanho'}));
 function notes(c,x,y,t){
   const u=t%5.2/2.6;
   if(u>=1)return;
   c.save();c.font='bold 7px sans-serif';
   c.globalAlpha*=Math.sin(u*Math.PI)*.82;c.fillStyle='#68498b';
   c.fillText(t%10.4<5.2?'♪':'♫',x+Math.cos(t)*2.8,y-u*11);
   c.restore();
 }
 // Na decolagem as hélices giram primeiro. A volta do carrinho começa e
 // termina na faixa quadriculada, com tempo para o Max se preparar.
 function ease(value){
   const u=Math.max(0,Math.min(1,value));
   return u*u*(3-2*u);
 }
 // Os dois pilotos ficam ao lado de suas pistas, inclusive nas curvas.
 const [padX,padY]=planta.drone.map(v=>v*16),[trackX,trackY]=planta.pistinha.map(v=>v*16);
 function flight(t){
   const sec=t%24,run=Math.min(sec,24-sec),u=ease((run-1)/3);
   const a=2*Math.PI*sec/24;
   return {
     x:padX+u*(16*Math.sin(a*2)-9),y:padY+u*11*Math.sin(a*4),
     spin:ease((run-.35)*1.5),lift:u*(26+4*Math.sin(2*a)+1.3*Math.sin(9*a)),
     tilt:u*Math.cos(2*a)*.103
   };
 }
 function laps(t){
   const sec=t%18;
   // Velocidade constante no meio e rampas de 2 s nas pontas.
   const f=v=>v<=0?0:v*v/4;
   const u=sec<4?f(sec-2):sec<16?sec-3:14-f(18-sec);
   const a=u*4*Math.PI/14;
   return {
     x:trackX+27*Math.sin(a),y:trackY+15*Math.cos(a),
     angle:Vista.angle+Math.round(Math.atan2(15*Math.sin(a),-27*Math.cos(a))*4)/4,
     light:sec<1?0:sec<2?1:2
   };
 }
 function drone(c,t,add){
   const {x,y,lift,spin,tilt}=flight(t);
   add(x,y,()=>{
     Volume.shadow(c,x+lift*.13,y+lift*.039,8-lift*.066,2.5-lift*.015,.23-lift*.0035);
     c.save();c.translate(x,y-lift);c.rotate(tilt);
     Volume.put(c,prop('drone'),0,0);
     if(spin>0){
       c.strokeStyle='#32416e97';c.lineWidth=.8;c.globalAlpha*=spin;
       for(const i of [-1,1])for(const j of [-1,1]){
         const v=Vista.point(i*6,j*5),turn=t*18*i*j;
         c.beginPath();c.ellipse(v.x,v.y-3.8,3.74,1.85,0,turn,turn+5.4);c.stroke();
       }
       c.fillStyle=lift>3?'#53ffbf':'#ffb45d';c.fillRect(-2,-3,2.25,1.36);
     }
     c.restore();
   },lift+1);
 }
 function race(c,t,add){
   const {x,y,angle,light}=laps(t);
   add(x,y,()=>{Volume.shadow(c,x,y,6,2.2);Volume.put(c,prop('carro',angle),x,y)},1);
   const u=trackX+10,v=trackY+24;
   add(u,v,()=>{
     Volume.shadow(c,u,v,4,1);c.fillStyle='#463556';c.fillRect(u-.8,v-10,1.6,10);
     c.fillRect(u-6,v-12,12,4.8);
     for(let i=0;i<3;i++){
       c.fillStyle=i===light?['#ff555d','#ffe877','#65ff9c'][i]:'#836f88';
       c.beginPath();c.arc(u-3.66+i*3.66,v-9.6,1.48,0,Math.PI*2);c.fill();
     }
   },1);
 }
 // O tampo fica à frente dos DJs na ordem de desenho. As mãos se apoiam sobre os discos.
 function scratch46(a,t){
   const phase=(Math.floor(6*t)+(a>0?2:0))%4;
   return Volume.get('scratch46/'+a+'/'+phase,()=>{
     const m=Volume.mesh(Vista.angle),skin=0xffc092;
     const u=[1,.35,-1,-.35][phase];
     const wrist=[a*(a>0?11.6:10.88),-7.3+u*.7,13.25];
     const palm=[a*(10.93+1.28*u),-2.01-u*.88,13.9];
     m.rod(wrist,palm,1.56,skin,8,1.43);
     m.ball(...palm,1.68,1.87,1.26,skin);
     m.ball(palm[0]-a*1.12,palm[1]-.24,13.95,.84,1.02,.81,skin);
     if(a>0)m.rod(wrist,[wrist[0],wrist[1]+1.26,13.5],1.65,0x312b49,8);
     return m;
   },5);
 }
 function scenery(c,t,add,music,work=()=>true,wet=false){
   const obraX=(patches[0][1]+.5)*16,obraY=(patches[0][2]+.5)*16;
   if(wet&&work('vi'))add(obraX-24,obraY+8,()=>Volume.put(c,prop('tenda36'),obraX-24,obraY+8),27,92,129);
   for(const [id,gx,gy] of patches){
     const x=gx*16+8,y=gy*16+8;
     if(id==='pickup'&&!work('vitorio'))continue;
     add(x,y,()=>{
       const im=prop(id);
       Volume.shadow(c,x,y,im.w*.41,im.w*.112);
       Volume.put(c,im,x,y,id==='obra'?1.31:1);
       if(id==='aula'){
         if(lesson.stage>=0)Volume.put(c,Objetos.plant('cenoura',lesson.stage),x,y,.93);
         if(lesson.step===2){
           const v=Vista.point(10,0);
           c.save();c.translate(x+v.x,y+v.y-10);
           c.fillStyle='#3788ac';c.fillRect(-2,-4,5,5);
           c.fillStyle='#7be1e9';c.fillRect(-2.4,-4,5.8,1.4);
           c.strokeStyle='#37749b';c.lineWidth=1.5;c.beginPath();c.moveTo(-1,-1);c.lineTo(-5,-2.5);c.stroke();
           for(let i=0;i<4;i++){
             const u=(i/4+t*1.72)%1;
             c.fillStyle=i%2?'#8edcff':'#d6ffff';c.fillRect(-4.6-u*(4+i%3),-2+u*u*8,1.1,1.6);
           }
           c.restore();
         }
       }
       if(id==='mesaDJ'&&(work('matheus')||work('barbara'))){
         // As luzes, os dois discos e o painel compartilham o pulso da dupla.
         c.save();c.translate(x,y);
         for(const a of [-1,1]){
           const v=Vista.point(a*11,0);
           c.save();c.translate(v.x,v.y-10.5);c.scale(1,.6);c.rotate(t*3.4*a);
           c.fillStyle='#fff6ce';c.fillRect(2.8,-.32,1.81,.64);c.restore();
           if(work(a>0?'barbara':'matheus'))Volume.put(c,scratch46(a,t),0,1);
         }
         for(let j=0;j<12;j++){
           const v=Vista.point(j*3-16.5,7.25),beat=Math.sin(t*6+j*.72);
           c.fillStyle=['#ffab88','#ffe489','#74ffda','#cfacff'][j%4];
           c.fillRect(v.x-.85,v.y-1.58,1.7,-(3.1+beat*2.15));
         }
         if(music)notes(c,-5,-22,t);
         c.restore();
       }
       if(music&&id==='pickup'&&work('vitorio'))notes(c,x+9,y-20,t);
       if(id==='poste'){
         c.fillStyle='#fff0a6';c.globalAlpha=.29+.04*Math.sin(t*1.1);
         c.beginPath();c.arc(x,y-20,5.8,0,6.3);c.fill();c.globalAlpha=1;
       }
     },0,id==='obra'?82:id==='mesaDJ'?79:54,id==='obra'?122:85);
   }
   if(work('vi'))for(let i=0;i<2;i++){
     const x=obraX+(i?1:-1)*23,y=obraY+21.6;
     add(x,y,()=>{
       const busy=(t+i*3.6)%7.2<4.2;
       const f=busy?Math.floor(t*3+i)%4+1:0;
       Volume.shadow(c,x,y,7,2.2);Volume.put(c,Bonecos.person('obra'+i,workers[i],i?1.38:-.86,f,'dj',{turn:i?.24:-.13,lift:i?.59:.32}),x,y);
       if(i){const h=busy?16+Math.sin(t*4)*3:14; c.fillStyle='#965434';c.fillRect(x-7,y-h,1,9);c.fillStyle='#5dd2c0';c.fillRect(x-9,y-h,6,2)}
       else{c.fillStyle='#aa4a36';c.fillRect(x+2,y-12+(busy?Math.sin(t*4)*2:0),6,3)}
     },1);
   }
   if(!wet&&work('alexandre'))drone(c,t,add);
   if(!wet&&work('max'))race(c,t,add);
 }
 function pista(c){
   c.save();c.translate(trackX,trackY);
   c.lineWidth=13;c.strokeStyle='#fff5cc';c.beginPath();c.ellipse(0,0,27,15,0,0,Math.PI*2);c.stroke();
   c.lineWidth=10;c.strokeStyle='#68617b';c.stroke();
   c.lineWidth=.7;c.strokeStyle='#d4c6ae';c.stroke();
   for(let x=0;x<3;x++)for(let y=0;y<6;y++){
     c.fillStyle=(x+y)%2?'#fff8e4':'#282941';c.fillRect(-2.5+1.7*x,10+1.67*y,1.77,1.76);
   }
   c.translate(padX-trackX,padY-trackY);
   for(const [r,tone] of [[15,'#fff8dc'],[13.5,'#369294'],[11.6,'#fff0db'],[10.6,'#40ada2']]){
     c.fillStyle=tone;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fill();
   }
   c.fillStyle='#fff9dc';for(const j of [-1,1])c.fillRect(j*4-1,-6,2.3,12);
   c.fillRect(-4,-1,8,2);c.restore();
 }
 return {anfitriao,donos,lolo,convites,gesture,gaze,pista,flight,laps,residents,profiles,petGames,places,stores,staff,patches,dogs,prop,teach,lesson,update,scenery};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Familia;
