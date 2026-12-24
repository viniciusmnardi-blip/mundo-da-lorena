// O nome da folha é o identificador salvo. O vestido original mantém a tintura comprada.
const Trajes19 = {
  lorena:'Lacinhos', rosas:'Princesa das Rosas', lua:'Princesa da Lua',
  mar:'Princesa do Mar', conchas:'Conchinhas', jardineira:'Jardineira', pijama:'Pijama',
 coral:'Praia de coral',marinheira:'Marinheira',lima:'Sol de verão',moletom:'Moletom',jeans:'Passeio de jeans',
 jardim:'Macacão floral',simples:'Blusa de linho',poa:'Short de poá',bailarina:'Bailarina',gala:'Terninho',
 aurora:'Basquete',nevasca:'Casaco de neve',bosque:'Exploradora',capa:'Capa de chuva'
};
function trajeAtual(look) {
  return Object.hasOwn(Trajes19,look?.traje) ? look.traje : 'lorena';
}
function criarArte18({state,RP,shadowE,hexHsl,rgb2hsl,hsl2rgb,itemSprite,running,fw,fh,ih,iw}){
/* Uma textura por família, recortes em pixels inteiros e apoio sempre nos pés. */
const folhas18={
 lorena:[5,112,108],amigos:[6,112,116],bichos:[4,112,104],assentos:[4,160,160],
 casas:[3,296,320],moveis:[5,144,144],natureza:[4,208,224],icones:[5,96,96]
};
const extras = new Set([...Object.keys(Trajes19).slice(1,7),'detalhes']);
for(const k of extras)folhas18[k]=k==='detalhes'?[5,160,160]:[5,112,108];
const recortes18=new Map();
for(const [nome,folha] of Object.entries(folhas18)){
 const img=new Image();folha.push(img);img.src=(extras.has(nome)?'assets/v6/':'assets/v5/')+nome+'.webp';
}
function atlasFrame(name,i,w,h){
 const [cols,sw,sh,img]=folhas18[name];
 if(!img.naturalWidth)return null;
 const key=name+'_'+i+'_'+w+'_'+h;
 if(recortes18.has(key))return recortes18.get(key);
 const el=document.createElement('canvas');
 el.width=sw;el.height=sh;el.w=w||sw/4;el.h=h||sh/4;
 el.getContext('2d').drawImage(img,i%cols*sw,Math.floor(i/cols)*sh,sw,sh,0,0,sw,sh);
 recortes18.set(key,el);return el;
}
function stamp(c,name,i,x,y,w,h,flip=false){
 const f=atlasFrame(name,i);
 if(!f)return false;
 c.save();c.translate(x,y);if(flip)c.scale(-1,1);
 c.drawImage(f,-w/2,-h,w,h);c.restore();return true;
}
const social18=['rosa','lua','maestro','flora'];
function treeIndex(tr){
 if(tr.kind==='cherry')return 1;
 if(tr.kind==='pine')return 2;
 // O mesmo lote continua dando frutos ao voltar de uma casa ou reabrir a partida.
 if((tr.x*43+tr.y*17+tr.id*7)%15===0)return 0;
 return [3,4,5,6,7][(tr.x*13+tr.y*7+tr.id)%5];
}
function animal18(tp,f,dir){
 const row=['coelho','galinha','gato','pato','vaca'].indexOf(tp);
 const id=row<0?{coruja:20,unicornio:21,raposa:22,cervo:23}[tp]:
   4*row+(dir==='up'?3:dir==='side'?1+Number(!!f&&f%2===1):0);
 return id==null?null:atlasFrame('bichos',id);
}
function amigo18(c,id,x,y,dir,flip,walk,t){
 const row=social18.indexOf(id);
 if(row<0||!folhas18.amigos[3].naturalWidth)return false;
 const f=walk?Math.floor(t*8)%4:0;
 const bx=RP(x*16),by=RP(y*16)+3;
 shadowE(c,bx,by,5.8,1.8,.18);
 return stamp(c,'amigos',row*6+(dir==='up'?4:dir==='side'?2:0)+f%2,bx,by-(f%2)*.7,28,29,dir==='side'?flip:f===3);
}
const icons18=['amora','cogumelo','concha','flor','ovo','maca','cenoura','abobora','morango','girassol'];
function brilho18(c,x,y,k,t){
 const i=icons18.indexOf(k);
 if(i<0||!folhas18.icones[3].naturalWidth)return false;
 const b=Math.sin(t*2+x);
 shadowE(c,x+8,y+14,5,1,.16);
 stamp(c,'icones',10+i,x+8,y+13+b,11,11);
 if(b>.1){c.fillStyle='#fffccd';c.fillRect(x+12,y+1,1,4);c.fillRect(x+10.5,y+2.5,4,1)}
 return true;
}
// As poses têm os mesmos pontos de apoio. O traje temporário não altera a roupa salva.
const roupas18=new Map();
function lorena18(L,row,f){
 const {DEFLOOK,DRESSC,HAIRC}=state();
 const i=row>=100?row-100:row>=15&&row<=17?24:row===0&&f===5?19:
  row===4?[10,11,10,12][f%4]:row===5?[5,6,5,7][f%4]:row===3?[0,2,0,3][f%4]:row===1?10:row===2?5:0;
 const selected=trajeAtual(L);
 const sheet=folhas18[selected]?.[3].naturalWidth?selected:'lorena';
 const src=atlasFrame(sheet,i);if(!src)return null;
 const d=sheet==='lorena'?L?.dressColor:null,h=L?.hairColor,key=[sheet,d,h,i].join('|');
 if(roupas18.has(key))return roupas18.get(key);
 const el=document.createElement('canvas');el.width=128;el.height=160;
 const c=el.getContext('2d');c.drawImage(src,8,44);
 const dress=d&&d!==DEFLOOK.lorena.dressColor?hexHsl(DRESSC[d]||'#ff94bb'):null;
 const hair=h&&h!==DEFLOOK.lorena.hairColor?hexHsl(HAIRC[h]||'#9e6339'):null;
 if(dress||hair){
  const pix=c.getImageData(0,0,128,160),p=pix.data;
  for(let z=0;z<p.length;z+=4){
   if(p[z+3]<10)continue;
   const [a,s,l]=rgb2hsl(p[z],p[z+1],p[z+2]),y=z>>9;
   const cloth=sheet==='lorena'&&(a>323||a<6)&&s>.28&&l<.84;
   const target=cloth?dress:a>8&&a<39&&s<.8&&l<.56&&y<((i>=20&&i<=22)?127:112)?hair:null;
   if(!target||l<.12)continue;
   const hue=cloth&&d==='arcoiris'?y*7:target[0];
   p.set(hsl2rgb(hue,Math.min(1,target[1]*(.48+s)),Math.max(.09,Math.min(.94,target[2]*.8+(l-(cloth?.32:.23))*.96))),z);
  }
  c.putImageData(pix,0,0);
 }
 if(roupas18.size>=210)roupas18.delete(roupas18.keys().next().value);
 roupas18.set(key,el);return el;
}
function pose18(t,walk,carry,lift){
 const {P,TT,FISH}=state();
 const side=P.dir==='side',up=P.dir==='up',u=P.act;
 if(P.pose)return P.pose.k==='lie'?24:[15,16,17,16][P.pose.it?.rot||0];
 if(P.pullT&&TT-P.pullT<.85)return 23;
 if(FISH)return 9;
 if(P.jz>0&&lift>0)return up?13:side?8:4;
 if(u&&u.u>TT&&u.s!=null&&!walk){
   const seq=({0:[9,20,21,21,21,20,9],1:[9,20,22,22,4],3:[4,1,4],4:[4,23,23,4],5:[9,20,20,20,9],6:[5,9,9,5]})[u.k];
   if(seq)return seq[Math.min(seq.length-1,Math.floor((TT-u.s)/u.d*seq.length))];
 }
 if(carry&&!walk)return side?9:up?13:4;
 if(!walk)return up?10:side?5:t%4.3<.16?1:0;
 const step=Math.floor(P.wd/(running()?.25:.34))%4;
 return (up?[10,11,10,12]:side?[5,6,5,running()?8:7]:[0,2,0,3])[step];
}
const assento18={cadeira:0,trono:1,sofa:2,poltrona:3};
function mobilia18(id,rot=0){
 if(id in assento18){
  const size={cadeira:22,trono:38,sofa:35,poltrona:23}[id];
  return atlasFrame('assentos',assento18[id]*4+rot,size,size);
 }
 const piece=Palacio.details[id];
 if(piece)return atlasFrame('detalhes',piece.frame,piece.size,piece.size);
 const i=Palacio.furnishings.findIndex(a=>a[0]===id);
 if(i<0)return null;
 const size=[31,32,32,32,36,34,26,20,25,18,34,26,24,37,21,31,32,18,32,27,35,31,31,16,38][i];
 return atlasFrame('moveis',i,size,size);
}
function bedTransform(c,it){
 const x=(it.gx+fw(it)/2)*16,y=(it.gy+1)*16-1;
 c.translate(x,y-fh(it)*8);c.rotate(-(it.rot||0)*Math.PI/2);c.translate(-x,-y+ih(it.id)*8);
}
function drawFurniture18(c,id,tx,ty,t,wig,placed){
 const {ITEMS}=state();
 const r=placed?.rot||0,side=r%2;
 let f=mobilia18(id,r);
 if(!f&&!r)return false;
 if(!f)f=itemSprite(id);
 if(!f)return false;
 const n=placed?fw(placed):iw(id),x=(tx+n/2)*16+(wig?Math.sin(t*40)*wig:0),y=(ty+1)*16-1;
 c.save();
 if(Palacio.details[id]?.rug){
  c.translate(x,y+1-fh(placed)*8);c.rotate(-r*Math.PI/2);
  c.drawImage(f,-f.w/2,-f.h/2,f.w,f.h);
 }else if(id==='cama'||ITEMS[id]?.flat){
  bedTransform(c,placed);
  if(id==='cama')shadowE(c,x,y,16,2,.15);
  c.drawImage(f,x-f.w/2,y-f.h,f.w,f.h);
 }else{
  const direct=id in assento18;
  const w=direct||!side?f.w:Math.max(15,f.w*.68);
  const dy=side&&!direct&&iw(id)>1?6:0;
  shadowE(c,x,y-1,n*6+1,2,.15);
  c.translate(x,y-dy);if(!direct&&(r===3||r===2))c.scale(-1,1);
  if(!direct&&side){c.transform(1,-.14,0,1,0,0);c.globalAlpha=.7;c.drawImage(f,-w/2-2,-f.h-1,w,f.h);c.globalAlpha=1}
  c.drawImage(f,-w/2,-f.h,w,f.h);
  // Painel traseiro dos móveis altos de madeira.
  if(r===2&&['estante','guardaroupa','louceiro','livros','toalhas','piano','fliper','geladeira'].includes(id)){
   const l=-w*.35,h=f.h*.68;
   c.fillStyle='#834351';c.fillRect(l,-h,w*.7,h-2);
   for(let j=0;j<5;j++){c.fillStyle=j%2?'#d38864':'#dfa178';c.fillRect(l+.6+j*w*.135,-h+.65,w*.13,h-3.4)}
   c.fillStyle='#ffcf88';c.fillRect(l+1,-h+1,w*.7-2,.6);
  }
 }
 c.restore();return true;
}
return {assento18,atlasFrame,stamp,treeIndex,animal18,amigo18,brilho18,lorena18,pose18,mobilia18,bedTransform,drawFurniture18,folhas18};}
