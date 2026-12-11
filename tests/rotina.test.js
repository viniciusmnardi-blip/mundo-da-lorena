const test = require('node:test');
const assert = require('node:assert/strict');
const {sleeping, valid, check} = require('../js/rotina');
const routine = {enabled:true, bed:'20:30', wake:'07:00'};
const at = (h,m)=>new Date(2026,11,11,h,m);
test('A noite começa na hora marcada e termina no minuto de acordar', ()=>{
  for(const [h,m,expected] of [[20,29,false],[20,30,true],[23,59,true],[0,0,true],[6,59,true],[7,0,false],[12,0,false]]){
    assert.equal(sleeping(routine,at(h,m)),expected);
  }
});
test('Soneca diurna e intervalo desativado', ()=>{
  const nap={enabled:true,bed:'12:10',wake:'13:05'};
  assert.equal(sleeping(nap,at(12,9)),false);
  assert.equal(sleeping(nap,at(12,10)),true);
  assert.equal(sleeping(nap,at(13,5)),false);
  assert.equal(sleeping({...nap,enabled:false},at(12,30)),false);
});
test('Recusa horários iguais, ausentes e inválidos', ()=>{
  for(const wake of [null,{},'','24:01','20:30','20:61','9:00','00:00:00']){
    assert.equal(valid({...routine,wake}),false);
  }
});
test('Recusa senha incorreta ou incompleta',async()=>{
  assert.equal(await check('012345'),false);
  assert.equal(await check(''),false);
  if(process.env.LORENA_TEST_PIN)assert.equal(await check(process.env.LORENA_TEST_PIN),true);
});

const fs = require('node:fs');
const vm = require('node:vm');
function simulated(h,m) {
  let clock=at(h,m), time=0, pauses=0, resumes=0, tick;
  const events={}, storage=new Map();
  storage.set('lorena.rotina.v1',JSON.stringify(routine));
  function dialog(){
    const items={};
    return {
      open:false,
      showModal(){this.open=true;},close(){this.open=false;},
      querySelector(key){return items[key]??={getContext:()=>({}),focus(){}};}
    };
  }
  const night=dialog(), panel=dialog();
  const context={
    module:{},performance:{now:()=>time},
    Date:class extends Date {constructor(){super(clock.getTime());}},
    document:{querySelector:id=>id==='#night'?night:panel,addEventListener:(id,f)=>events[id]=f},
    window:{addEventListener:(id,f)=>events[id]=f},
    setInterval:f=>{tick=f;},clearTimeout(){},
    localStorage:{getItem:key=>storage.get(key)}
  };
  vm.runInNewContext(fs.readFileSync(require.resolve('../js/rotina'),'utf8'),context);
  const state=context.module.exports.mount({
    pause:()=>pauses++,resume:()=>resumes++,saved(){},draw(){}
  });
  return {night,panel,state,events,tick,
    change(h,m){clock=at(h,m);},
    frame(ms){time+=ms;state.frame(time);},
    counts:()=>[pauses,resumes]};
}
test('Reabrir de madrugada bloqueia antes de jogar e Esc não desbloqueia',()=>{
  const s=simulated(1,25);
  assert.equal(s.state.paused,true);
  let prevented=false;
  s.night.oncancel({preventDefault(){prevented=true;}});
  assert.equal(prevented,true);
  s.night.close(); // fechamento nativo mesmo após preventDefault
  s.night.onclose();
  assert.equal(s.night.open,true);
  s.frame(8*60*60*1000);
  assert.equal(s.night.open,true);
  s.night.querySelector('button').onclick();
  assert.equal(s.panel.open,true);
  s.panel.oncancel({preventDefault(){}});
  assert.equal(s.panel.open,false);
  assert.equal(s.night.open,true);
});
test('Trocar de aba, atravessar a noite e acordar só no horário real',()=>{
  const s=simulated(20,29);
  assert.equal(s.night.open,false);
  s.change(20,30);s.events.visibilitychange();
  assert.equal(s.night.open,true);
  s.change(6,59);s.events.focus();s.frame(180000);
  assert.deepEqual(s.counts(),[1,0]);
  s.change(7,0);s.tick();s.frame(1300);
  assert.equal(s.night.open,false);
  assert.deepEqual(s.counts(),[1,1]);
});
test('O relógio é revalidado ao despertar',()=>{
  const s=simulated(20,30);
  s.change(7,0);s.tick();s.frame(900);
  s.change(20,30);s.frame(500);
  assert.equal(s.state.paused,true);
  assert.deepEqual(s.counts(),[1,0]);
});
