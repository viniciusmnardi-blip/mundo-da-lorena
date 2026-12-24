const test=require('node:test');
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');

function room(){
  const context={scale(){},setTransform(){},clearRect(){}};
  const document={createElement:()=>({getContext:()=>context,addEventListener(name,fn){this[name]=fn}})};
  const Vista={point:(x,y)=>({x,y}),bounds:(x,y,w,h)=>[x,y,w,h]};
  return vm.runInNewContext(fs.readFileSync('js/interiores.js','utf8')+';Interiores',{document,Vista,Volume:{shadow(){}}});
}

test('Sombras • arrastar acompanha o móvel sem refazer o desenho a cada quadro',()=>{
  const I=room(),chair={w:15},seen=[];
  const c={drawImage:(...args)=>seen.push(args)};
  I.shadow(c,chair,8,12,1);
  I.shadow(c,chair,21,30,.75);
  I.shadow(c,chair,26,38,1);
  const [[one,x,y],[half],[same,x2,y2]]=seen;
  assert.notEqual(one,half);
  assert.equal(one,same);
  assert.equal(x2-x,18);assert.equal(y2-y,26);
  one.contextrestored();
  I.shadow(c,chair,26,38,1);
  assert.notEqual(seen[3][0],one);
});

test('Janelas • o plano do interior é reconstruído após perda da superfície ou mudança do clima',()=>{
  const I=room();
  let paints=0,canvas;
  const frame=(key,x)=>I.layer({drawImage:cv=>{canvas=cv}},0,key,x,0,380,200,2,()=>paints++);
  frame('trono|sol',0);frame('trono|sol',12);assert.equal(paints,1);
  frame('trono|chuva',12);assert.equal(paints,2);
  canvas.contextrestored();
  frame('trono|chuva',12);assert.equal(paints,3);
});
