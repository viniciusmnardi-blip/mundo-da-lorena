const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

function village(){
  const src=['planta51','volume','familia','passeios','bairro','vida36'].map(f=>fs.readFileSync('js/'+f+'.js','utf8')).join('\n');
  const {F,P,B,V,Vista}=vm.runInNewContext(src+';({F:Familia,P:Passeios,B:Bairro,V:Vida36,Vista})');
  const ground=Array.from({length:86},()=>Array(92).fill('s'));
  const s={light:'auto',day34:1200},n=Object.fromEntries(F.residents.map(a=>[a.id,{...a,fx:a.hx+.5,fy:a.hy+.5,talk:0}]));
  const actors=Object.values(n),block=new Set(),a=B.schedule(ground,block,actors,P.create(),{},s);
  const vida=V.create(ground,block,actors,s,a);
  function at(t,mix=0){
    s.day34=t+1200;a.sync(t);vida.sync(.04,t,{event:'chuva',mix});
  }
  return {F,P,B,V,Vista,at,n,a,vida};
}

test('Visitas • o espaço projetado permite escolher os dois lados da conversa',()=>{
  const {at,n,Vista}=village();
  for(const [t,id,friend] of [[57,'vini','airton'],[172,'ro','airton'],[168,'vitorio','vi'],[245,'vi','juh'],[358,'vitorio','vi'],[372,'airton','vini'],[425,'ro','juh'],[697,'ro','airton'],[770,'vi','juh'],[972,'vini','airton']]){
    at(t);
    const u=n[id],v=n[friend],p=Vista.point((u.fx-v.fx)*16,(u.fy-v.fy)*16);
    assert.ok(u.chat&&v.chat,id+' '+friend+' '+t);
    assert.notEqual(u.flip,v.flip);
    assert.ok(Math.abs(p.x)>30&&Math.abs(p.y)<7);
    assert.ok(!u.walk&&!v.walk);
  }
});
test('Visitas • após a conversa as visitas voltam ao trabalho, mesmo após salto do relógio',()=>{
  const {at,n}=village();
  at(425);assert.ok(n.ro.chat&&n.juh.chat);at(946);assert.ok(n.vini.chat||n.vini.walk);at(425);
  at(473);
  for(const id of ['airton','vini','vitorio','ro','juh','vi']){
    assert.ok(!n[id].chat);
    assert.equal(n[id].fx,n[id].hx+.5);assert.equal(n[id].fy,n[id].hy+.5);
  }
});
test('Clima • uma pequena oscilação de chuva mantém os pais no castelo',()=>{
  const {at,vida}=village();
  at(130,1);assert.equal(vida.indoors.length,2);
  at(130.04,.14);assert.equal(vida.indoors.length,2);
  at(130.08,.17);assert.equal(vida.indoors.length,2);
  at(130.12,0);assert.equal(vida.indoors.length,0);
});
test('Conversa • só quem tem a palavra gesticula e ambos descansam entre falas',()=>{
  const {F}=village();
  const le={id:'le',chat:true,flip:false},deb={id:'debs',chat:true,flip:true};
  const poses=t=>[F.gesture(le,t),F.gesture(deb,t)];
  assert.deepEqual(poses(.3),['nod','speak']);
  assert.deepEqual(poses(2),['','']);
  assert.deepEqual(poses(3.7),['speak','nod']);
  le.talk=9;assert.equal(F.gesture(le,3.8),'');
});
test('Pausa • os pilotos baixam os controles em repouso e sob o guarda-chuva',()=>{
  const {F}=village();
  for(const id of ['alexandre','max']){
    assert.equal(F.gesture({id},0),'');
    assert.equal(F.gesture({id},6),'pilot');
    assert.equal(F.gesture({id,cover:true},6),'');
    assert.equal(F.gesture({id,walk:true},6),'');
  }
});
test('Noite • a pessoa que recebeu o toque espera a aproximação da Lolo',()=>{
  const {a,at}=village();
  at(1664);const n=a.walkers.find(v=>v.id==='airton');
  const px=n.fx,py=n.fy;
  n.talk=999;
  for(let j=1;j<48;j++)at(1664+j*.04);
  assert.ok(!n.walk&&Math.hypot(n.fx-px,n.fy-py)<1e-5);
  n.talk=0;
  at(1664+48*.04);
  assert.ok(n.walk&&Math.hypot(n.fx-px,n.fy-py)<.1);
});
test('Passeio • as duas tias mantêm as mãos juntas no caminho e se viram ao conversar',()=>{
  const {a,at}=village();
  at(218);
  const [deb,le]=a.trips.group;
  assert.ok(le.walk&&deb.walk&&Math.abs(deb.fx-le.fx)<1.5);
  at(236);
  assert.ok(!deb.walk&&!le.walk&&deb.chat&&le.chat);
  assert.ok(deb.flip&&!le.flip&&deb.fx-le.fx>=2);
  assert.ok(deb.dog&&!deb.dog.walk);
  at(260);assert.ok(deb.walk&&le.walk&&!deb.chat&&!le.chat);
});
test('Guarda-chuva • Max fica ao lado do tio e continua visível na chuva',()=>{
  const {at,n,Vista}=village();
  at(400,1);
  const a=n.alexandre,b=n.max;
  const p=Vista.point((b.fx-a.fx)*16,(b.fy-a.fy)*16);
  assert.ok(a.cover&&b.cover&&p.x>20&&Math.abs(p.y)<1);
});
