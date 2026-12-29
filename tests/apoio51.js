// Abre a vila inteira em memória com o mesmo apoio de mundo.test.js, sem repetir os testes dele.
const fs=require('node:fs');
const fonte=fs.readFileSync(__dirname+'/mundo.test.js','utf8');
const preparo=fonte.slice(0,fonte.indexOf("suite('As 24 entradas"));
module.exports=()=>new Function('require',preparo+';return {test,game,S,P,ids,timers,runTimer,context,vm}')(require);
