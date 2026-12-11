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
