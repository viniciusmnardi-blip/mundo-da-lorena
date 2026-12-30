// Carrinho e drone 5.2: quem dirige é a criança. Os testes jogam pelos mesmos
// comandos da cabine (alavanca, acelera/turbo, ré/soltar).
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const P=require('../js/pilotos.js'),Motor52=require('../js/motor52.js');
const volta=a=>Math.atan2(Math.sin(a),Math.cos(a));
const criar=(id,level,v=0)=>{const q=[v&1?.2:.8,v&2?.2:.8];return P.create(id,()=>q.shift()??.5,level)};
const passar=(g,s,hz=60)=>{let r;for(let i=0;i<s*hz&&!g.won;i++)r=P.step(g,1/hz)||r;return r};
const tocar=(g,p,fim='end')=>{P.input(g,...p[0],'start',4);for(const q of p.slice(1))P.input(g,...q,'move',4);P.input(g,...p.at(-1),fim,4)};
function preparar(g){
  for(let i=0;i<60&&g.fase==='preparo';i++){const p=P.gesto(g);if(p)tocar(g,p);passar(g,.2)}
  assert.equal(g.fase,'corrida');return g;
}
// Piloto de prova. "torto" imita a mão de uma criança: balança o rumo.
function dirigir(g,{torto=0,hz=60,ate=100,quando}={}){
  let re=0,wins=0;const t0=g.t;
  while(!g.won&&g.t-t0<ate){
    const m=g.mission44;
    if(m){const d=m.stage==='flight'?m.targetX-m.wind-m.x:0;P.comandar(g,{x:Math.abs(d)>18?Math.sign(d):0,y:0,acel:false,re:m.stage==='flight'&&Math.abs(d)<18})}
    else{
      const r=P.rumo(g),a=r.a+torto*Math.sin(g.t*2.3),e=volta(r.a-g.angle),d=Math.hypot(r.x-g.x,r.y-g.y);
      if(!g.car)P.comandar(g,{x:Math.cos(a),y:Math.sin(a),acel:false,re:false});
      else if(g.fase==='vaga'){const tras=Math.abs(e)>Math.PI/2,b=tras?r.a+Math.PI:r.a;P.comandar(g,{x:Math.cos(b),y:Math.sin(b),re:tras&&d>24,acel:!tras&&d>24})}
      else{
        if(g.dica==='re'&&g.t>re)re=g.t+.9;
        P.comandar(g,{x:Math.cos(a),y:Math.sin(a),acel:g.t>=re&&Math.abs(e)<1.1,re:g.t<re});
      }
    }
    if(P.step(g,1/hz)==='win')wins++;
    quando?.(g);
  }
  return wins;
}
test('Percurso • curvas dirigíveis, marcos separados e sempre dentro do tabuleiro',()=>{
  for(const id of ['pista','voo'])for(let level=1;level<=5;level++)for(let v=0;v<4;v++){
    const g=criar(id,level,v);assert.equal(g.pts.length,level+4);
    for(const [i,l] of g.lanes.entries()){assert.deepEqual(l[0],g.pts[i]);assert.deepEqual(l.at(-1),g.pts[i+1])}
    for(const [x,y] of g.track)assert.ok(g.car?x-g.meia>38&&x+g.meia<682&&y-g.meia>34&&y+g.meia<446:x>58&&x<662&&y>=80&&y<=392,id+level);
    for(let i=1;i<g.pts.length-Number(g.car);i++)for(let j=0;j<i;j++)assert.ok(Math.hypot(g.pts[i][0]-g.pts[j][0],g.pts[i][1]-g.pts[j][1])>105,id+level+' marcos '+i+','+j);
    if(g.car)for(let i=0;i<g.track.length;i++)for(let j=0;j<i;j++)if(Math.min(i-j,g.track.length-1-i+j)*g.passo>200)
      assert.ok(Math.hypot(g.track[i][0]-g.track[j][0],g.track[i][1]-g.track[j][1])>g.meia*2+20,'dois trechos da pista não se encostam');
  }
});
test('Um controle só nunca completa: vermelho, ré, alavanca parada em um lado ou toques na pista',()=>{
  const lados=[0,.785,1.571,2.356,3.142,-2.356,-1.571,-.785];
  const tentativas=[{acel:true},{re:true},{acel:true,re:true},...lados.map(a=>({x:Math.cos(a),y:Math.sin(a)})),...lados.map(a=>({x:Math.cos(a),y:Math.sin(a),acel:true}))];
  for(const id of ['pista','voo'])for(let level=1;level<=5;level++)for(let v=0;v<4;v++)for(const [k,c] of tentativas.entries()){
    const g=preparar(criar(id,level,v));
    for(let s=0;s<20;s++){P.comandar(g,c);passar(g,1,30)}
    assert.equal(g.won,false,id+level+JSON.stringify(c));assert.ok(g.n<g.pts.length-1);
    if(k<3)assert.equal(g.n,0,'só o pedal não ganha nem uma bandeira: '+id+level+JSON.stringify(c));
  }
  for(const id of ['pista','voo']){
    const g=preparar(criar(id,1)),onde=[g.x,g.y];
    for(let i=0;i<40;i++){tocar(g,[g.pts[1]]);passar(g,.3)}
    assert.deepEqual([g.x,g.y],onde,'tocar no desenho não dirige');assert.equal(g.n,0);
  }
});
test('Carrinho • sem pedal não anda, soltar para, a alavanca vira e sem ela segue reto',()=>{
  const g=preparar(criar('pista',1)),a=g.angle,x0=g.x,y0=g.y;
  passar(g,1);assert.deepEqual([g.x,g.y],[x0,y0]);
  P.comandar(g,{acel:true});passar(g,.1);const lento=g.speed;assert.ok(lento>2,'responde em menos de 0,1 s');
  passar(g,.5);assert.ok(g.speed>lento*2,'acelera aos poucos');assert.equal(g.angle,a,'segue reto');
  P.comandar(g,{acel:false});passar(g,1.4);assert.equal(g.speed,0);
  const h=preparar(criar('pista',2));P.comandar(h,{x:Math.cos(h.angle+1.2),y:Math.sin(h.angle+1.2)});
  const p=[h.x,h.y],antes=h.angle;passar(h,.1);const giro=Math.abs(volta(h.angle-antes));
  assert.ok(giro>.05&&giro<.6,'giro suave');passar(h,2);assert.ok(Math.abs(volta(h.angle-antes)-1.2)<.05);
  assert.ok(Math.hypot(h.x-p[0],h.y-p[1])<1,'virar não anda');
});
test('Ré • anda para trás com luz e bipe, mais devagar; os dois pedais juntos freiam',()=>{
  const g=preparar(criar('pista',3)),a=g.angle,x=g.x,y=g.y;g.sons=[];
  P.comandar(g,{re:true});passar(g,.9);
  assert.ok((g.x-x)*Math.cos(a)+(g.y-y)*Math.sin(a)<-25);assert.ok(g.f<-60&&g.f>=-82);
  assert.ok(g.sons.filter(s=>s[0]==='bipe').length>=2);
  P.comandar(g,{acel:true,re:false});passar(g,.9);const v=g.f;assert.ok(v>30);
  P.comandar(g,{re:true});passar(g,.35);assert.ok(Math.abs(g.f)<2,'freia');
});
test('Mureta, pneus e grama • nunca prendem: a dica pede a ré e a ré resolve',()=>{
  for(let level=1;level<=5;level++){
    const g=preparar(criar('pista',level));P.comandar(g,{acel:true});passar(g,9);
    assert.ok(g.x>=48&&g.x<=672&&g.y>=44&&g.y<=436);assert.equal(g.dica,'re');assert.match(P.prompt(g),/RÉ/);
    assert.equal(P.gesto(g).alvo,'re');
    const p=[g.x,g.y];P.comandar(g,{acel:false,re:true});passar(g,1.2);
    assert.ok(Math.hypot(g.x-p[0],g.y-p[1])>25,'saiu do canto');assert.equal(g.dica,null);
  }
  const g=preparar(criar('pista',1));[g.x,g.y]=[60,60];g.angle=0;P.comandar(g,{acel:true,x:1,y:0});passar(g,1);assert.ok(g.off&&g.speed<=65&&g.speed>30,'grama deixa lento, mas anda');
  const h=preparar(criar('pista',3)),o=h.props.find(o=>o.type==='cone');
  h.x=o.x-60;h.y=o.y;h.angle=0;h.vx=150;P.comandar(h,{acel:true,x:1,y:0});passar(h,.6);assert.ok(o.solto,'o cone sai voando');assert.ok(h.speed>40);
});
test('Cinco níveis • criança com a mão torta vence os dois jogos, inclusive em telas lentas',()=>{
  for(const id of ['pista','voo'])for(let level=1;level<=5;level++)for(let v=0;v<4;v++)for(const [torto,hz] of [[0,60],[.7,60],[.45,24]]){
    const g=preparar(criar(id,level,v));let n=0;
    const wins=dirigir(g,{torto,hz,quando:g=>{assert.ok(g.n>=n&&g.n<=n+1,'na ordem');n=g.n}});
    assert.equal(wins,1,id+level+' '+v+' '+torto+' parou em '+g.fase+g.n);assert.ok(g.won);assert.equal(P.step(g,.05),undefined);
    if(level===1)assert.ok(g.t<45,'nível 1 em até 45 s: '+g.t);
  }
});
test('Um dedo só • os gestos da mãozinha levam até o fim em todos os níveis',()=>{
  for(const id of ['pista','voo'])for(let level=1;level<=5;level++)for(let v=0;v<4;v++){
    const g=preparar(criar(id,level,v));let n=0;
    while(!g.won&&n++<260){
      const q=P.gesto(g);if(!q){passar(g,.1);continue}
      assert.ok(q.ms>=80&&q.ms<=2600);
      P.comandar(g,q.alvo==='alavanca'?{x:q.x,y:q.y}:{[q.alvo==='re'?'re':'acel']:true});passar(g,q.ms/1000);
      P.comandar(g,{x:0,y:0,acel:false,re:false});passar(g,.09);
    }
    assert.ok(g.won,id+level+' '+v+' '+g.fase+g.n);
  }
});
test('Preparo • a bateria e o presente ficam prontos antes; no meio do caminho só se dirige',()=>{
  for(let level=1;level<=5;level++)for(let v=0;v<4;v++){
    const g=criar('pista',level,v),m=g.mission44;assert.equal(m.stage,'plug');
    P.comandar(g,{acel:true,x:1,y:0});const x=g.x;passar(g,1);assert.equal(g.x,x,'não anda antes de carregar');P.comandar(g,{acel:false,x:0,y:0});
    const [cabo,tomada]=P.gesto(g);
    if(m.choices>1){const j=(m.correct+1)%m.choices;tocar(g,[[324+(j-(m.choices-1)/2)*155,399],tomada]);assert.equal(m.stage,'plug')}
    tocar(g,[cabo,tomada],'cancel');assert.equal(m.stage,'plug');
    tocar(g,[cabo,tomada]);assert.equal(m.stage,'spin');
    P.input(g,522,228,'start',4);for(let i=0;i<30;i++)P.input(g,522+i%2,228,'move',4);assert.ok(m.energy<.2,'tremer não carrega');P.input(g,522,228,'end',4);
    tocar(g,P.gesto(g));
    if(level>2){assert.equal(m.stage,'latch');tocar(g,[[483,290],[483,250]]);assert.equal(m.stage,'latch');tocar(g,P.gesto(g))}
    assert.equal(m.stage,'charged');passar(g,1.1);assert.equal(g.fase,'corrida');
    dirigir(g,{quando:g=>assert.equal(g.mission44,null)});assert.ok(g.won);
    const d=criar('voo',level,v),k=d.mission44,[a,b]=P.gesto(d);assert.equal(k.stage,'prende');
    if(k.choices>1){const j=(k.correct+1)%k.choices;tocar(d,[[360+(j-(k.choices-1)/2)*190,392],b]);assert.equal(k.stage,'prende');assert.equal(new Set(k.icones).size,k.choices)}
    assert.equal(k.icones[k.correct],k.icon);tocar(d,[a,b]);assert.equal(k.stage,'preso');
    passar(d,1);P.entregar(d);assert.equal(d.mission44.icon,k.icon,'o presente preso é o da casa certa');
  }
});
test('Vaga • a partir do nível 3 a ré estaciona em linha reta; passar correndo não vale',()=>{
  for(let level=1;level<=5;level++)assert.equal(!!criar('pista',level).vaga,level>2);
  for(let level=3;level<=5;level++)for(let v=0;v<4;v++){
    const g=preparar(criar('pista',level,v));
    dirigir(g,{quando:q=>{if(q.fase==='vaga'&&!q.visto){q.visto=true;q.antes=q.t}}});
    assert.ok(g.visto&&g.won);
    const h=preparar(criar('pista',level,v)),n=h.lanes.length;
    h.n=n;h.fase='vaga';h.x=h.vaga.x;h.y=h.vaga.y;h.angle=h.vaga.a;h.vx=170*Math.cos(h.angle);h.vy=170*Math.sin(h.angle);P.comandar(h,{acel:true});passar(h,.5);assert.equal(h.fase,'vaga');
    P.comandar(h,{acel:false});passar(h,1.5);assert.match(P.prompt(h),/RÉ/);
    assert.equal(P.gesto(h).alvo,'re');
  }
});
test('Entrega • SOLTAR só vale na casa do desenho e a criança precisa levar o drone até lá',()=>{
  for(let level=1;level<=5;level++)for(let v=0;v<4;v++){
    const g=preparar(criar('voo',level,v));P.entregar(g);const m=g.mission44;
    assert.equal(m.lots,Math.min(3,level));assert.equal(m.total,level<4?1:2);
    P.comandar(g,{re:true});passar(g,4);assert.equal(m.delivered,0,'soltar no lugar errado não entrega');assert.match(P.prompt(g),/casa/);
    P.comandar(g,{re:false,acel:true});passar(g,4);assert.equal(m.delivered,0,'turbo sozinho não leva a lugar nenhum');
    const x=m.targetX;P.comandar(g,{acel:false});
    for(let i=0;i<900&&m.delivered<1;i++){const d=x-m.wind-m.x;P.comandar(g,{x:Math.abs(d)>16?Math.sign(d):0,re:Math.abs(d)<=16});P.step(g,1/60)}
    assert.equal(m.delivered,1);P.comandar(g,{x:0,re:false});passar(g,1.4);assert.equal(g.won,level<4);
    if(!g.won){dirigir(g);assert.ok(g.won);assert.equal(new Set(m.opened).size,2)}
  }
});
test('Drone • só a alavanca move, solta desliza e para, o turbo é mais rápido e o vento não empurra parado',()=>{
  const g=preparar(criar('voo',4)),x=g.x,y=g.y;
  P.comandar(g,{acel:true});passar(g,2);assert.deepEqual([g.x,g.y],[x,y]);assert.equal(g.dica,'vira');
  const vel=acel=>{const g=preparar(criar('voo',1));g.x=100;g.y=300;P.comandar(g,{x:1,y:0,acel});passar(g,1);return g.speed};
  assert.ok(vel(true)>vel(false)*1.35);
  P.comandar(g,{x:1,acel:false});passar(g,.1);assert.ok(g.speed>15,'responde na hora');passar(g,.6);P.comandar(g,{x:0});const p=g.x;passar(g,.2);assert.ok(g.x>p,'inércia');passar(g,2);assert.equal(g.speed,0);
  const w=g.props.find(o=>o.type==='vento');g.x=w.x;g.y=w.y;passar(g,1);assert.deepEqual([g.x,g.y],[w.x,w.y]);
});
test('Ajuda leve • só nos níveis 1 e 2 e só para quem já está dirigindo no rumo',()=>{
  const lado=(level,c)=>{const g=preparar(criar('pista',level)),i=6,[x,y]=g.track[i],[a,b]=g.track[i+1],t=Math.atan2(b-y,a-x);
    g.props=[];g.angle=t;g.x=x-18*Math.sin(t);g.y=y+18*Math.cos(t);g.vx=100*Math.cos(t);g.vy=100*Math.sin(t);
    P.comandar(g,{x:Math.cos(t)*(c.x||0),y:Math.sin(t)*(c.x||0),acel:c.acel});const s=[g.x,g.y];passar(g,.35);return Math.abs(-(g.x-s[0])*Math.sin(t)+(g.y-s[1])*Math.cos(t))};
  assert.ok(lado(1,{x:1,acel:true})>3);assert.ok(lado(1,{acel:true})<.01,'sem a alavanca não há empurrão');assert.ok(lado(3,{x:1,acel:true})<.01);
});
test('Aula • alavanca, depois pedal, depois o caminho; a voz tem uma chave por assunto',()=>{
  const g=preparar(criar('pista',1));
  assert.match(P.prompt(g),/alavanca/);assert.equal(P.gesto(g).alvo,'alavanca');
  P.comandar(g,{x:Math.cos(g.angle),y:Math.sin(g.angle)});passar(g,.6);assert.match(P.prompt(g),/ACELERA/);
  P.comandar(g,{acel:true});passar(g,.9);assert.match(P.prompt(g),/bandeira 1/);
  const k=P.chave(g);g.n=2;assert.equal(P.chave(g),k,'mudar o número não repete a voz');
  for(const id of ['pista','voo'])for(let level=1;level<=5;level++){const q=criar(id,level);for(let i=0;i<400;i++){assert.ok(P.prompt(q).length<=60,P.prompt(q));assert.doesNotMatch(P.prompt(q),/botão vermelho/);if(q.fase==='preparo')P.apertar(q);P.step(q,.05)}}
});
test('Pausa • parar solta tudo, no preparo e na direção',()=>{
  for(const id of ['pista','voo']){
    const g=preparar(criar(id,2));P.comandar(g,{x:1,y:0,acel:true,re:id==='voo'});passar(g,.5);P.stop(g);
    assert.equal(g.speed,0);assert.deepEqual(g.cmd,{x:0,y:0,acel:false,re:false});const p=[g.x,g.y];passar(g,1);assert.deepEqual([g.x,g.y],p);
  }
  const g=criar('pista',5);P.input(g,...P.gesto(g)[0],'start',1);P.stop(g);assert.equal(g.mission44.pointer,null);assert.equal(g.mission44.stage,'plug');
});
// Áudio simulado: guarda o volume agendado e quem foi parado.
function audio(){
  const nos=[],ctx={currentTime:0,sampleRate:8000};
  const param=v=>({value:v,fila:[],cancelScheduledValues(){this.fila=[]},setValueAtTime(x){this.value=x},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(x,t){this.fila.push([x,t])}});
  const no=tipo=>{const n={tipo,frequency:param(0),gain:param(1),Q:param(1),connect(){},start(){n.ligado=true},stop(t){n.fim=t}};nos.push(n);return n};
  for(const k of ['Oscillator','Gain','BiquadFilter','BufferSource'])ctx['create'+k]=()=>no(k);
  return {ctx,nos,bus:{ctx,sfx:{},noise:{}}};
}
test('Som • motor sobe com a velocidade, cala sozinho sem quadros e respeita SONS desligado',()=>{
  const a=audio();let ligado=true;
  const m=Motor52.criar({contexto:()=>a.ctx,barramento:()=>a.bus,ligado:()=>ligado});
  const g=preparar(criar('pista',1));m.tocar(g);m.quadro(g);assert.ok(m.ativo);
  const osc=a.nos.filter(n=>n.tipo==='Oscillator'&&!n.fim),grave=osc[0].frequency.fila.at(-1)[0];
  P.comandar(g,{acel:true});passar(g,1);m.quadro(g);assert.ok(osc[0].frequency.fila.at(-1)[0]>grave*1.8);
  // O último valor agendado é sempre o silêncio: se a aba sumir, o motor não fica preso.
  const ganhos=a.nos.filter(n=>n.tipo==='Gain').map(n=>n.gain.fila).filter(f=>f.length);assert.ok(ganhos.length>=2);
  for(const f of ganhos)assert.ok(f.at(-1)[0]===0&&f.at(-1)[1]<=.3);
  ligado=false;m.quadro(g);assert.equal(m.ativo,false);assert.ok(osc.every(o=>o.fim<=.2));const n=a.nos.length;m.evento('bandeira');assert.equal(a.nos.length,n);
  ligado=true;m.quadro(g);assert.ok(m.ativo);m.calar();assert.equal(m.ativo,false);
  g.won=true;m.quadro(g);assert.equal(m.ativo,false);
});
test('Som • tudo que a física anota tem um som próprio',()=>{
  const a=audio(),m=Motor52.criar({contexto:()=>a.ctx,barramento:()=>a.bus,ligado:()=>true}),vistos=new Set();
  const fonte=fs.readFileSync('js/pilotos.js','utf8');
  for(const [,s] of fonte.matchAll(/toca\(g,'(\w+)'/g))vistos.add(s);
  for(const s of ['bandeira','arco','buzina','alo'])vistos.add(s);
  assert.ok(vistos.size>=20);for(const s of vistos)assert.ok(m.nomes.includes(s),s);
  for(const s of m.nomes){const n=a.nos.length;m.evento(s);assert.ok(a.nos.length>n,s)}
});
test('Ligação • módulos e estilo carregados, e o roteiro antigo não aparece mais',()=>{
  const h=fs.readFileSync('index.html','utf8');
  for(const s of ['js/motor52.js?v=53','js/cabine52.js?v=53','js/pilotos52.css?v=53'])assert.ok(h.includes(s),s);
  assert.ok(h.indexOf('js/pilotos.js')<h.indexOf('js/cabine52.js'));
  for(const f of ['js/pilotos.js','js/cabine52.js','js/oficinas29.js'])assert.doesNotMatch(fs.readFileSync(f,'utf8'),/[Bb]otão vermelho até/);
});
