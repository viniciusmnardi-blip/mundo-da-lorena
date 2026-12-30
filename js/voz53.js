// A narradora do jogo. Uma voz só: toda frase falada sai de uma gravação de
// Falas53 (js/falas53.js). A voz do aparelho nunca é usada, porque muda de um
// celular para outro.
const Voz53=(()=>{
 // Tira o que é desenho: etiquetas, figurinhas, contadores e setas.
 function limpo(texto){
   return String(texto??'').replace(/(\d+)\s*🪙/gu,(_,n)=>n+(n==='1'?' moeda':' moedas')).replace(/<br\s*\/?>/gi,'. ').replace(/<[^>]+>/g,' ')
    .replace(/\bz{2,}\b/gi,' ')
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u20E3★☆✓✔🪙]/gu,' ')
    .replace(/\s*[•·→←↑↓|]\s*/g,'. ').replace(/…/g,'.')
    .replace(/\b(\d+)\/(\d+)\b/g,'$1 de $2')
    .replace(/\s+/g,' ').replace(/(?:\s*\.)+(?=\s|$)/g,'.').replace(/([!?])\s*\./g,'$1').replace(/^[\s.,]+|\s+$/g,'');
 }
 // Avisos da tela: sem o placar nem o prêmio em moedas, que já aparecem escritos.
 const aviso=t=>limpo(String(t??'').replace(/[+-]\s*\d+\s*🪙/gu,' ').replace(/\d+\s*\/\s*\d+/g,' ').replace(/\+\s*(\d+)/g,' '));
 const frases=t=>limpo(t).split(/(?<=[.!?])\s+/).filter(f=>/[\p{L}\d]/u.test(f));
 // Maiúsculas e pontos não mudam a gravação. Só a pergunta tem outro tom.
 function chave(f){
   const c=f.toLowerCase().normalize('NFC').replace(/[^\p{L}\d?]+/gu,' ').replace(/ ?\?/g,'?').trim();
   return c.replace(/\?(?=.)/g,' ').replace(/\s+/g,' ');
 }
 // Uma frase com nome ou número sorteado pode juntar trechos: "Você ganhou" + "7 moedas".
 function juntar(k,tem){
   if(tem(k))return [k];
   const base=k.replace(/\?$/,'');
   if(tem(base))return [base];
   if(tem(base+'?'))return [base+'?'];
   const p=base.split(' '),melhor=Array(p.length+1).fill(null);melhor[p.length]=[];
   for(let i=p.length-1;i>=0;i--)for(let j=p.length;j>i;j--){
     const resto=melhor[j];if(!resto)continue;
     const pedaco=p.slice(i,j).join(' ');
     if(tem(pedaco)&&(!melhor[i]||resto.length+1<melhor[i].length))melhor[i]=[pedaco,...resto];
   }
   return melhor[0]&&melhor[0].length<=4?melhor[0]:null;
 }
 function roteiro(texto,tem){
   const partes=[],faltam=[];
   for(const f of frases(texto)){
     const r=juntar(chave(f),tem);
     if(!r){faltam.push(f);continue}
     r.forEach((k,i)=>partes.push([k,i<r.length-1?.02:.16]));
   }
   return {partes,faltam};
 }
 // "uma cama", "um tapete rosa", "flores": quem manda é a primeira palavra.
 function um(nome){
   const n=nome.toLowerCase(),p=n.split(/[\s-]/)[0];
   if(/s$/.test(p)&&!/^(arco|lápis|ônibus)$/.test(p))return n;
   return (/a$|^(caminhonete|árvore|fonte|flor|luz|torre|estante|ponte)$/.test(p)&&!/^(guarda|porta|fliperama)$/.test(p)?'uma ':'um ')+n;
 }
 function criar({falas,ctx,buscar,ligada,volume,fim,falta}){
   const tem=k=>Object.hasOwn(falas.i,k),bancos=new Map();
   let vez=0,nos=[],ate=0,espera=null,relogio=null;
   // Cada banco é um arquivo com várias gravações em sequência. Só o trecho pedido é decodificado.
   function banco(n){
     let b=bancos.get(n);
     if(b)bancos.delete(n);
     else{
       b=buscar('assets/sons/'+falas.b[n]+'.mp3').then(r=>{if(!r.ok)throw Error('voz');return r.arrayBuffer()});
       b.catch(()=>{if(bancos.get(n)===b)bancos.delete(n)});
     }
     bancos.set(n,b);
     if(bancos.size>5)bancos.delete(bancos.keys().next().value);
     return b;
   }
   function calar(){
     ++vez;espera=null;ate=0;clearTimeout(relogio);
     for(const n of nos){n.onended=null;try{n.stop()}catch(_){}n.disconnect()}
     nos=[];
   }
   const falando=()=>nos.length>0||ate===Infinity;
   function acabou(){
     nos=[];ate=0;const e=espera;espera=null;
     if(e&&performance.now()-e.t<6000)falar(e.texto);else fim?.();
   }
   function falar(texto){
     const {partes,faltam}=roteiro(texto,tem);
     if(faltam.length)falta?.(faltam);
     if(!partes.length)return false;
     calar();
     const turno=vez,ac=ctx();
     if(!ligada()||!ac?.decodeAudioData)return false;
     ate=Infinity;
     Promise.all(partes.map(([k])=>{
       const [n,ini,tam]=falas.i[k];
       return banco(n).then(b=>ac.decodeAudioData(b.slice(ini,ini+tam)));
     })).then(sons=>{
       if(turno!==vez)return;
       if(!ligada()){ate=0;return}
       let t=ac.currentTime+.02;const t0=t;
       sons.forEach((s,i)=>{
         const no=ac.createBufferSource();no.buffer=s;no.connect(ac.destination);no.start(t);
         t+=s.duration+(i<sons.length-1?partes[i][1]:0);nos.push(no);
         if(i===sons.length-1)no.onended=()=>{if(turno===vez)acabou()};
       });
       ate=t;volume?.(t-t0);
     }).catch(()=>{if(turno===vez){calar();fim?.()}});
     return true;
   }
   // Espera a fala atual terminar. Só a última fica na fila.
   function depois(texto){
     if(!falando())return falar(texto);
     espera={texto,t:performance.now()};return true;
   }
   return {falar,depois,calar,falando,tem:t=>roteiro(t,tem).faltam.length===0};
 }
 return {limpo,aviso,frases,chave,juntar,roteiro,um,criar};
})();
if(typeof module!=='undefined')module.exports=Voz53;
