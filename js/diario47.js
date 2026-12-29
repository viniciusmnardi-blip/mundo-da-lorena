// Missões do dia. Três convites curtos, sorteados pela data, que misturam a vila
// com as brincadeiras. Cada um vale uma figurinha do álbum, sem prazo nem perda.
const Diario47=(()=>{
 const FIGURAS=[
  ['p:lorena','Lolo'],['b:una','Una'],['b:kurt','Kurt'],['b:joe','Joe'],['b:otto','Otto'],['b:aila','Aila'],['b:teslinha','Teslinha'],
  ['b:unicornio','Unicórnio'],['b:coelho','Coelhinho'],['b:gato','Gatinho'],['b:coruja','Corujinha'],['b:raposa','Raposinha'],['b:pato','Patinho'],
  ['o:castelinho','Castelo'],['o:casinha','Casinha'],['o:sorvete','Sorvete'],['o:bolo','Bolo'],['o:morango','Morango'],['o:cogumelo','Cogumelo'],
  ['o:girassol','Girassol'],['o:trem','Trenzinho'],['o:estrela','Estrela'],['o:lua','Lua'],['o:sol','Sol'],['o:presente','Presente'],
  ['o:ursinho','Ursinho'],['o:piano','Piano'],['o:coroaReal','Coroa'],['o:flor','Flor'],['o:trofeu43','Troféu']
 ];
 const VILA=[
  ['achar',2,'cesta','Ache 2 coisas pelo caminho da vila.'],['falar',2,'💬','Converse com 2 pessoas da família.'],
  ['carinho',1,'osso','Faça carinho em um cachorrinho.'],['regar',1,'regador','Regue uma plantinha da horta.']
 ];
 const inteiro=(v,m)=>Number.isInteger(v)&&v>=0&&v<=m;
 function semente(texto){let h=2166136261;for(const c of texto){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return ()=>{h=Math.imul(h^(h>>>15),2246822507);h^=h>>>13;return (h>>>0)/4294967296}}
 // Dois jogos (de preferência um ainda não feito) e um passeio a pé.
 function sortear(dia,jogos,feitos,cor=true){
   const r=semente('lolo'+dia),novos=jogos.filter(id=>!feitos?.[id]),um=l=>l[Math.floor(r()*l.length)];
   const a=um(novos.length?novos:jogos),b=um(jogos.filter(id=>id!==a));
   return [['jogo',a,1],['jogo',b,1],['vila',Math.floor(r()*VILA.length),0]];
 }
 function hoje(S,dia,jogos){
   if(S.hoje47?.dia!==dia)S.hoje47={dia,m:sortear(dia,jogos,S.done),n:[0,0,0]};
   S.figuras47??=[];return S.hoje47;
 }
 const meta=m=>m[0]==='vila'?VILA[m[1]][1]:1;
 const feita=(h,i)=>h.n[i]>=meta(h.m[i]);
 // Devolve as figurinhas recém-ganhas. Um mesmo gesto pode cumprir duas missões.
 function evento(S,tipo,valor,sorte=Math.random){
   const h=S.hoje47;if(!h)return [];
   const ganhou=[];
   h.m.forEach((m,i)=>{
     if(feita(h,i))return;
     if(!(m[0]==='jogo'?tipo==='jogo'&&m[1]===valor:VILA[m[1]][0]===tipo))return;
     if(++h.n[i]<meta(m))return;
     const falta=FIGURAS.map((_,k)=>k).filter(k=>!S.figuras47.includes(k));
     const k=falta.length?falta[Math.floor(sorte()*falta.length)]:-1;
     if(k>=0)S.figuras47.push(k);
     ganhou.push({missao:i,figura:k});
   });
   if(ganhou.length&&h.m.every((_,i)=>feita(h,i))&&!h.bonus){h.bonus=true;S.stars+=5;ganhou.bonus=true}
   return ganhou;
 }
 // Usada ao abrir uma cópia de progresso: só passa o que tem o formato certo.
 function validar(figuras,h,arte,jogos){
   const out={figuras47:[],hoje47:null,arte47:{}};
   if(Array.isArray(figuras))out.figuras47=[...new Set(figuras.filter(k=>inteiro(k,FIGURAS.length-1)))];
   if(h&&typeof h.dia==='string'&&h.dia.length<16&&Array.isArray(h.m)&&h.m.length===3&&Array.isArray(h.n)&&h.n.length===3&&
     h.n.every(n=>inteiro(n,9))&&h.m.every(m=>Array.isArray(m)&&(m[0]==='jogo'?jogos.includes(m[1]):m[0]==='vila'&&inteiro(m[1],VILA.length-1))))
     out.hoje47={dia:h.dia,m:h.m.map(m=>[m[0],m[1],Number(m[2])||0]),n:h.n.slice(),...(h.bonus===true?{bonus:true}:{})};
   if(arte&&typeof arte==='object')for(let l=1;l<=5;l++)if(Array.isArray(arte[l])&&arte[l].length<=40&&arte[l].every(k=>k===null||inteiro(k,9)))out.arte47[l]=arte[l].slice();
   return out;
 }
 return {FIGURAS,VILA,sortear,hoje,evento,feita,meta,validar};
})();
if(typeof module!=='undefined')module.exports=Diario47;
