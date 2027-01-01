// IDs estáveis nas partidas antigas e no catálogo. Um desenho por tema.
const Vila40=(()=>{
 const themes=[
   ['todos','Todos','estrela',[]],
   ['arte','Criar','pincel',['vitral','pintar','formas','costura','vestir','pulseira','sequencia','musica','discos','tear43','colorir47','fogos47','banda47','look54','danca54','poda54']],
   ['receita','Cozinha','bolo',['pao','batedeira','camadas','acucar','rosquinhas','cozinhar','metade','cha','sorvete47']],
   ['letras','ABC e 123','letra_A',['correio','palavras','silabas','estrelas','contas','frutas','balanca','mover','cesta47','tracos54','setas54','vozes54','vagalumes54','buque54','canteiro54']],
   ['afeto','Cuidar','ursinho',['banhoPet','banho42','bichos','visita','lavar','arrumar','guardar','perfumaria','hortinha','cultivar','ritmo','tempo','bolhas','busca43','agil43','gol43','tesouro43','lacos43','baloes54','passeio54','penalti54','embaixada54','pastor54']],
   ['viagem','Pilotar','carrinho',['voo','pista','trilha','garagem','entregas','carga','circuito','patio43','pneus43','vias43','lavagem46','pintura46','adesivos46','voa47','escalada54','fotos54','disco54','lago54','corrida54','slalom54']],
   ['obra','Descobrir','casinha',['tijolos','encaixe','parede','ponte','torre','fios','luz','sombras','memoria','herois46','quebra47','labirinto47','espelhos54','trilhos54','pegadas54','quarto54']]
 ];
 function group(key){return themes.find(a=>a[0]===key)||themes[0]}
 const shops=[
   {id:'floricultura',title:'Floricultura',key:'flores',ask:'Qual presente tem pétalas?',hint:'Procure as flores.'},
   {id:'moveis',title:'Móveis',key:'cadeira',ask:'Onde a Lolo pode se sentar?',hint:'Procure a cadeira.'},
   {id:'doceria',title:'Padaria',key:'bolo',ask:'Qual é o doce da festa?',hint:'Procure o bolo.'}
 ];
 const names={flores:'Flores',cadeira:'Cadeira',bolo:'Bolo'};
 function read(state){
   const n=state.entregas40;
   return Number.isInteger(n)&&n>=0&&n<=shops.length?n:0;
 }
 // Ler o contador de novo antes de entregar protege contra dois toques.
 function deliver(state,step,key){
   if(step!==read(state)||!shops[step]||shops[step].key!==key)return false;
   state.entregas40=step+1;
   state.stars+=2;
   return true;
 }
 function drawRoute(c,time,points,view,zoom){
   if(!points.length)return;
   const limit=Math.min(points.length,10);
   c.save();
   for(let i=limit-1;i>=0;i--){
     const [x,y]=points[i],p=view(x*16+8,y*16+8);
     if(p.x<-15||p.y<-15||p.x>c.canvas?.width+15||p.y>c.canvas?.height+15)continue;
     const beat=(1+Math.cos(time*5-i*.81))*.5;
     const end=i===points.length-1;
     c.globalAlpha=end?1:.65+.32*beat;
     const r=(end?2.75:.72+beat*.44)*Math.min(5,Math.max(2.9,zoom));
     c.beginPath();c.arc(p.x,p.y,r,0,Math.PI*2);
     c.lineWidth=end?3:1.7;c.strokeStyle='#fffbdf';c.fillStyle=end?'#d8497b':'#0a927e';c.fill();c.stroke();
     if(end){
       c.fillStyle='white';c.beginPath();c.moveTo(p.x,p.y+r*.61);
       c.bezierCurveTo(p.x-r*1.22,p.y-r*.12,p.x-r*.32,p.y-r*.95,p.x,p.y-r*.36);
       c.bezierCurveTo(p.x+r*.32,p.y-r*.95,p.x+1.22*r,p.y-r*.12,p.x,p.y+r*.61);
       c.fill();
     }
   }
   c.restore();
 }
 return {themes,group,shops,names,read,deliver,drawRoute};
})();
if(typeof module!=='undefined')module.exports=Vila40;
