// Retratos da família. Um arquivo por rosto, lido na abertura e guardado na memória.
// O desenho vai para um canvas: não some se o aparelho descartar imagens nem espera
// a decodificação. Se o arquivo falhar, tenta de novo e mostra o boneco enquanto isso.
const Retratos48=(()=>{
 const IDS=['lorena','vini','ro','jo','airton','vitorio','juh','vi','debs','matheus','barbara','romeu','japa','alexandre','max','mariana','eduarda','le','tiajo','una','joe','kurt','otto','aila','teslinha'];
 const LADO=320,TENTATIVAS=7,fotos=new Map();
 const caminho=id=>'assets/ui/rosto/'+id+'.webp';
 let fonte=caminho;
 function carregar(id){
   let f=fotos.get(id);
   if(f)return f;
   f={img:null,ok:false,vezes:0,espera:new Set()};fotos.set(id,f);
   const tentar=()=>{
     const img=new Image();f.vezes++;
     img.onload=()=>{f.img=img;f.ok=true;for(const fn of f.espera)fn();f.espera.clear()};
     img.onerror=()=>{if(f.vezes<TENTATIVAS)setTimeout(tentar,220*2**f.vezes);else f.fim=true};
     const src=fonte(id);
     img.src=f.vezes>1&&!src.startsWith('data:')?src+'?r='+f.vezes:src;
   };
   tentar();return f;
 }
 function pintar(cv,f,boneco){
   const c=cv.getContext('2d');c.clearRect(0,0,LADO,LADO);
   if(f.ok){c.drawImage(f.img,0,0,LADO,LADO);return true}
   c.fillStyle='#fff3e4';c.fillRect(0,0,LADO,LADO);
   const im=boneco?.();
   if(im){const k=LADO*.98/Math.max(im.width,im.height*.62);c.drawImage(im,(LADO-im.width*k)/2,LADO*.06,im.width*k,im.height*k)}
   return false;
 }
 function foto(n,boneco){
   const id=n.ani||n.id;
   if(!IDS.includes(id))return null;
   let f=carregar(id);
   // Depois de desistir, um novo pedido do mesmo rosto recomeça a leitura.
   if(f.fim){fotos.delete(id);f=carregar(id)}
   const cv=document.createElement('canvas');cv.width=cv.height=LADO;cv.className='rosto43';
   cv.setAttribute('role','img');cv.setAttribute('aria-label',n.name||id);
   if(!pintar(cv,f,boneco))f.espera.add(()=>pintar(cv,f));
   return cv;
 }
 function busto(n,boneco){
   const cv=document.createElement('canvas');cv.width=cv.height=LADO;cv.className='rosto43';cv.setAttribute('role','img');cv.setAttribute('aria-label',n.name||n.id);
   const c=cv.getContext('2d'),im=boneco();c.fillStyle='#fff3e4';c.fillRect(0,0,LADO,LADO);
   if(im){const k=LADO*.94/(im.height*.6);c.drawImage(im,(LADO-im.width*k)/2,LADO*.04,im.width*k,im.height*k)}
   return cv;
 }
 return {IDS,foto,busto,caminho,preparar:()=>IDS.forEach(carregar),definirFonte(fn){fonte=fn},pronto:id=>!!fotos.get(id)?.ok,imagem:id=>fotos.get(id)?.ok?fotos.get(id).img:null};
})();
// Tela dos minijogos. O cenário do próprio tabuleiro, bem desfocado, ocupa a tela inteira
// e a coluna lateral guarda só o necessário: sair, ajuda, quem convida, instrução e nível.
const Tela48=(()=>{
 // Quem convida para cada jogo mora em js/familia.js, junto com o que cada um faz.
 const anfitriao=(id,pet)=>Familia.anfitriao(id,pet);
 function montar(tela,foto,nome,ouvir){
   const fundo=document.createElement('canvas');fundo.id='fundo48';fundo.width=36;fundo.height=20;fundo.setAttribute('aria-hidden','true');
   tela.prepend(fundo);
   if(foto){
     const b=document.createElement('button');b.type='button';b.id='quem48';b.setAttribute('aria-label','Ouvir a dica de '+nome);
     b.appendChild(foto);b.onclick=ouvir;tela.querySelector('.shead').appendChild(b);
   }
 }
 // O cenário continua além do tabuleiro: uma cópia pequena, com as beiradas esticadas
 // e suavizada pelo desfoque do CSS. Atualiza poucas vezes por segundo.
 let vez=0,dono=null,pintadas=0,area=null,folha=null;
 function cenario(tela,agora){
   const fundo=tela.querySelector('#fundo48');
   if(!fundo)return;
   const quadro=tela.querySelector('#gbody canvas:not(.rosto43)'),cv=quadro?.lugar52?.()||quadro;
   if(quadro!==dono){dono=quadro;pintadas=0;vez=0;area=null}
   if(!cv||!cv.width||agora-vez<(pintadas<4?60:520))return;
   vez=agora;
   if(!area||pintadas<4||pintadas%8===0){
     const r=quadro.getBoundingClientRect(),f=fundo.getBoundingClientRect();
     if(!r.width||!f.width)return;
     const w=Math.max(40,Math.round(200*Math.min(1,f.width/f.height))),h=Math.max(40,Math.round(w*f.height/f.width));
     if(fundo.width!==w||fundo.height!==h){fundo.width=w;fundo.height=h}
     const k=w/f.width;area=[(r.left-f.left)*k,(r.top-f.top)*k,r.width*k,r.height*k];
   }
   const c=fundo.getContext('2d'),[x,y,w,h]=area,W=cv.width,H=cv.height,e=Math.max(2,Math.round(W*.006)),f=2;
   c.globalAlpha=pintadas<4?1:.45;pintadas++;
   // Só a beirada é esticada: céu, chão e parede continuam, sem repetir personagens.
   const colunas=[[0,e,0,x+1],[0,W,x,w],[W-e,e,x+w-1,fundo.width-x-w+1]],linhas=[[0,f,0,y+1],[0,H,y,h],[H-f,f,y+h-1,fundo.height-y-h+1]];
   for(const [sx,sw,dx,dw] of colunas)for(const [sy,sh,dy,dh] of linhas)if(dw>0&&dh>0)c.drawImage(cv,sx,sy,sw,sh,dx,dy,dw,dh);
   espelho(c,cv,fundo,x,y,w,h);
 }
 // Junto da emenda o cenário continua como num espelho: cerca, azulejo e parede seguem
 // no mesmo passo. Mais longe some na cor esticada, para não repetir personagens.
 function espelho(c,cv,fundo,x,y,w,h){
   const LW=fundo.width,dir=LW-x-w;
   if(x<1&&dir<1)return;
   folha??=document.createElement('canvas');
   if(folha.width!==LW||folha.height!==fundo.height){folha.width=LW;folha.height=fundo.height}
   const g=folha.getContext('2d'),k=cv.width/w;
   g.globalCompositeOperation='source-over';g.clearRect(0,0,LW,folha.height);
   for(const [lado,vao] of [[0,x],[1,dir]]){
     if(vao<1)continue;
     g.save();g.translate(lado?x+w:x,y);g.scale(-1,1);
     g.drawImage(cv,lado?cv.width-vao*k:0,0,vao*k,cv.height,lado?-vao:0,0,vao,h);g.restore();
   }
   const luz=g.createLinearGradient(0,0,LW,0),t=v=>Math.max(0,Math.min(1,v/LW));
   luz.addColorStop(t(x*.3),'#0000');luz.addColorStop(t(x*.66),'#0005');luz.addColorStop(t(x*.93),'#000');luz.addColorStop(t(x+w+dir*.12),'#000');luz.addColorStop(1,'#0003');
   g.globalCompositeOperation='destination-in';g.fillStyle=luz;g.fillRect(0,0,LW,folha.height);
   c.drawImage(folha,0,0);
 }
 return {anfitriao,montar,cenario};
})();
if(typeof module!=='undefined'&&module.exports)module.exports={Retratos48,Tela48};
