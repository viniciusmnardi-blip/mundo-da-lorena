// Monta cada partida: rodadas que vão ficando mais difíceis e um desafio surpresa no fim.
// O nível que aparece na tela é o da partida. Cada rodada escolhe a sua própria dificuldade.
const Partida48=(()=>{
 // Gestos de uma rodada nos níveis 1, 3 e 5, medidos jogando todos os jogos com toques reais.
 const PESO={bichos:[3,8,8],memoria:[6,10,14],cha:[5,9,16],cozinhar:[8,17,18],silabas:[2,7,9],visita:[2,3,4],encaixe:[3,5,6],camadas:[3,7,10],perfumaria:[3,6,9],entregas:[3,5,7],
  circuito:[3,5,7],tear43:[6,10,14],tesouro43:[2,4,6],herois46:[2,6,8],colorir47:[13,23,23],pintar:[6,11,20],correio:[1,6,10],tempo:[1,6,10],bolhas:[4,6,8],ritmo:[2,4,6],banhoPet:[5,6,7],pao:[9,13,16],
  costura:[3,5,7],luz:[3,8,12],pista:[8,14,20],patio43:[2,5,8],gol43:[2,4,6],adesivos46:[2,7,11],voa47:[23,36,40],banda47:[14,18,19],arrumar:[2,5,8],estrelas:[4,6,8],musica:[3,5,7],sequencia:[2,3,4],
  balanca:[2,3,3],palavras:[4,4,6],parede:[2,3,4],acucar:[2,3,4],fios:[4,6,7],discos:[3,5,7],vitral:[3,5,6],vias43:[4,9,20],lacos43:[4,6,8],quebra47:[4,9,15],cesta47:[14,17,28],formas:[3,6,12],guardar:[3,6,9],
  cultivar:[3,6,8],torre:[3,5,6],sombras:[1,2,3],metade:[2,6,10],tijolos:[10,16,25],batedeira:[5,8,11],vestir:[1,4,6],pulseira:[3,5,7],carga:[3,5,6],pneus43:[5,7,20],agil43:[3,5,7],lavagem46:[5,19,33],fogos47:[26,29,30],
  frutas:[3,7,10],lavar:[5,6,8],mover:[4,6,8],contas:[2,3,4],ponte:[1,2,2],trilha:[4,6,12],hortinha:[3,4,7],rosquinhas:[5,12,17],garagem:[4,5,6],voo:[8,14,20],banho42:[7,11,15],busca43:[1,3,11],pintura46:[3,7,13],sorvete47:[4,12,20],labirinto47:[6,16,21],
  // Nos jogos da 5.4 o peso é o tempo de quem joga: nadar e correr têm muitos toques curtos.
  baloes54:[6,9,12],espelhos54:[4,6,8],escalada54:[7,9,11],fotos54:[4,6,8],trilhos54:[6,10,16],passeio54:[3,6,9],look54:[5,8,11],danca54:[6,10,16],disco54:[6,9,12],lago54:[9,14,18],penalti54:[5,8,10],embaixada54:[6,9,12],
  corrida54:[8,11,14],slalom54:[7,10,13],setas54:[5,8,10],tracos54:[4,8,14],pastor54:[8,12,18],vozes54:[5,9,15],pegadas54:[4,6,9],vagalumes54:[5,7,10],quarto54:[4,6,9],buque54:[6,13,22],canteiro54:[4,7,11],poda54:[7,9,10]};
 const RAMPA=[[1,2,3,3],[2,3,3,4],[3,4,4,4],[4,4,5,5],[5,5,5,5]],ALVO=[8,11,14,17,20];
 // O desenho e a cor do carro ficam gravados por nível, então a rodada não muda de nível.
 const FIXO=new Set(['colorir47','pintura46','adesivos46','lavagem46']),SEM_DESAFIO=new Set(['colorir47']);
 function peso(id,l){const p=PESO[id]||[4,6,8];return l<=1?p[0]:l===2?(p[0]+p[1])/2:l===3?p[1]:l===4?(p[1]+p[2])/2:p[2]}
 function plano(id,nivel,vez=0,completa=true,pet=null){
   if(!completa)return [{level:nivel}];
   const r=[];let soma=0;
   if(FIXO.has(id))r.push({level:nivel});
   else for(const l of RAMPA[nivel-1]){
     if(r.length&&soma+peso(id,l)*.5>ALVO[nivel-1])break;
     r.push({level:l});soma+=peso(id,l);
   }
   if(!SEM_DESAFIO.has(id))r.push({level:nivel,desafio:Desafios48.escolher(id,vez,pet)});
   return r;
 }
 // Três estrelas: terminar, errar pouco e fazer sem erro nenhum.
 const estrelas=erros=>erros===0?3:erros<=3?2:1;
 function guardar(S,id,nivel,n){
   S.estrelas48??={};
   const l=S.estrelas48[id]??=[0,0,0,0,0],antes=l[nivel-1]||0;
   l[nivel-1]=Math.max(antes,n);return n>antes;
 }
 function validar(v){
   const out={};
   if(!v||typeof v!=='object'||Array.isArray(v))return out;
   for(const [id,l] of Object.entries(v))
     if(Object.hasOwn(PESO,id)&&Array.isArray(l)&&l.length===5&&l.every(n=>Number.isInteger(n)&&n>=0&&n<=3))out[id]=l.slice();
   return out;
 }
 return {PESO,plano,estrelas,guardar,validar,peso};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Partida48;
