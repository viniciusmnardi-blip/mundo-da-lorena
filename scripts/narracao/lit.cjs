// Toda frase escrita entre aspas no código, com os pedaços fixos dos modelos.
const fs=require('fs');const out=new Map();
const R='/home/claude/proj/Projeto/';
let arqs=fs.readdirSync(R+'js').filter(f=>f.endsWith('.js')&&!['oficinas.js','brincar.js','falas53.js','voz53.js'].includes(f)).map(f=>'js/'+f);
const acha=(s,f)=>{const re=/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g;let m;
 while(m=re.exec(s)){const t=(m[1]??m[2]??m[3]).replace(/\\'/g,"'").replace(/\\u2212/g,'−');
  if(/[<>{}=;#]|\$\{|^\.|assets|px|rgba|function|\\/.test(t))continue;
  if(!/[a-zà-ú]{2}/i.test(t))continue;
  const antes=s.slice(Math.max(0,m.index-12),m.index),depois=s.slice(re.lastIndex,re.lastIndex+6);
  const colado=/[+]\s*$/.test(antes)||/^\s*\+/.test(depois);
  if(!/\s/.test(t.trim())&&!/^[A-ZÀ-Ú]/.test(t))continue;
  if(!out.has(t))out.set(t,{f,colado});}};
for(const f of arqs)acha(fs.readFileSync(R+f,'utf8'),f);
const h=fs.readFileSync(R+'index.html','utf8');acha(h.slice(h.indexOf('<script>')),'index');
fs.writeFileSync('/home/claude/voz/literais.json',JSON.stringify([...out].map(([t,o])=>[t,o.f,o.colado]),null,0));
const frase=[...out].filter(([t,o])=>/\s/.test(t.trim())&&/[a-zà-ú]/.test(t)&&/[.!?]$/.test(t.trim()));
console.log(out.size,'frases inteiras',frase.filter(x=>!x[1].colado).length,'colados',[...out].filter(x=>x[1].colado).length);
