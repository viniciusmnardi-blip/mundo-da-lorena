// Monta a lista de gravação: tudo o que o jogo pode falar.
const fs=require('fs'),V='/home/claude/voz/',R='/home/claude/proj/Projeto/',Z=require(R+'js/voz53.js');
const D=JSON.parse(fs.readFileSync(V+'dados.json')),L=JSON.parse(fs.readFileSync(V+'literais.json'));
const out=new Map();
const add=(t,g='geral')=>{if(t==null)return;for(const f of Z.frases(t)){const k=Z.chave(f);if(k&&!out.has(k))out.set(k,[f,g])}};
const cap=t=>t[0].toUpperCase()+t.slice(1);
// 1. o que foi ouvido jogando (a captura tem a forma mais natural da frase)
for(const f of fs.readdirSync(V+'cap'))if(f.endsWith('.json')&&f!=='desafios.json'){const j=JSON.parse(fs.readFileSync(V+'cap/'+f)),F=j.F||j;for(const [t,id] of Object.entries(F))add(t,id==='vila'?'vila':'jogos')}
for(const t of JSON.parse(fs.readFileSync(V+'cap/desafios.json')))add(t,'desafios');
for(const t of Object.values(JSON.parse(fs.readFileSync(V+'falas_antigas.json'))))add(t,'geral');
// 2. frases inteiras do código
const lixo=/^(ABCDEF|\(prefers|wide|screen|shop|intro18|gira51|left|transform|translate|Arrow|Enter|Lorena-|planta vasos|regador cesto|presente pilha|coroaReal|espelho tv|louceiro|.*\b(aria|button|canvas|solid|serif)\b)/;
const adulto=/^[\dA-Fa-f ]{3,}$|#?[0-9a-f]{6}|^Bush$|^HABCDEF|aparelho|cópia|senha|internet|arquivo|aplicativo|atualiza|conexão segura|horários diferentes|Versão|versão/i;
for(const [t,f,colado] of L){
  if(colado||lixo.test(t)||adulto.test(t)||!/[aeiouáéíóúâêôãõ]/i.test(t))continue;
  if(!/[À-Úà-ú ]/.test(t.trim())&&!/^[A-Z][A-Z]+$/.test(t)&&!/^[A-Z][a-z]+$/.test(t))continue;
  if(/^[a-z]/.test(t)&&!/^um[a]? /.test(t))continue;
  if(t.length>220)continue;
  add(t,f==='index'?'vila':'jogos');
}
for(const t of ['Você já tem a versão mais nova!','Versão nova pronta! Abra Ajustes.','Procurando uma versão nova.','Tudo pronto! O progresso da Lolo continua guardado.','Atualizar o jogo.','Não consegui falar com a internet. Confira a conexão e tente de novo.','Progresso.','Ajustes.'])add(t,'vila');
for(const [t,f,colado] of L)if(colado&&!adulto.test(t))for(const q of Z.frases(t))if(/^[A-ZÀ-Ú].*[.!?]$/.test(q)&&t.includes(q))add(q,'vila');
add('Meu álbum. Desafio surpresa.','vila');
// 3. modelos com nome, letra ou número
const m=t=>t.toLowerCase(),itens=[...new Set(D.itens)],bens=[...new Set(D.bens)];
for(const n of itens){add(n,'nomes');add(`Uau! ${Z.um(n)}! Use pegar para mudar de lugar.`,'vila');add(`Comprou ${m(n)}! Vai chegar numa caixa de presente no castelo. Vai chegar numa caixa de presente na frente do castelo.`,'vila');add(`${cap(m(n))}. Agora toque no chão.`,'vila');add(`${cap(m(n))}!`,'nomes')}
for(const n of bens){add(n,'nomes');add(`${n} na mochila.`,'vila');add(`Vamos pegar ${m(n)}!`,'vila');add(`Procure: ${m(n)}`,'vila');add(`Vender 1 ${m(n)}?`,'vila');add(`Entregue ${m(n)}`,'vila')}
for(const w of ['cenoura','trigo','leite','ovo','suco','mel','farinha','pera','laranja','maçã','pão','torta'])add(cap(w)+' na mochila!','vila');
for(let i=2;i<=5;i++)for(const w of ['peras','laranjas','maçãs','ovos'])add(`${i} ${w} na mochila!`,'vila');
for(const [a,b] of D.colheita){add(`Você colheu ${b}! Leve para o empório.`,'vila');add(`Plantou ${b}! Agora regue.`,'vila');add(`Comprou sementes de ${m(a)}! Plante na terra da fazenda.`,'vila');add(a+'. Toque na terra.','vila')}
for(const t of ['um cogumelo','uma amora','uma flor','uma concha','um ovo'])add(`Você achou ${t}! Foi para a mochila.`,'vila');
for(const [,t] of D.peixes)add(t+'!','vila');
for(const [n,h] of D.doces){add(`Comprou ${m(n)}! Coma pela mochila para ganhar o poder.`,'vila');add(h,'vila');add(n,'nomes')}
for(const n of D.mist)add(n+'!','vila');
for(const n of [...D.regioes,...D.salas,...D.chars,...D.dt,...Object.values(D.tab)])add(n,'nomes');
for(const [id,n,th,t,d] of D.jogos){add(n,'nomes');add(t+'. '+(d||''),'jogos');add(th,'jogos');add(`Vamos brincar de ${n}?`,'vila');for(let i=5;i<=8;i++)add((d||'').replace('de 1 a 4','de 1 a '+i),'jogos')}
for(const [id,n,...x] of D.npcs)x.forEach(t=>add(t,'vila'));
for(const n of [...D.perfis,'Una','Kurt','Joe','Otto','Aila','Teslinha']){add(n,'nomes');add(`${n} volta de manhã. Boa noite, ${n}! Aqui dorme ${n}.`,'vila');add(`Boa noite, ${n}!`,'vila');add(`Bem-vinda à casa ${n}`,'vila');add(`${n} vai com você!`,'vila');add(`${n} está de banho tomado!`,'jogos')}
(function anda(o){if(typeof o==='string'){if(/ /.test(o)&&/[a-zà-ú]/.test(o)&&!/#|px|=/.test(o))add(o,'vila')}else if(o&&typeof o==='object')for(const k in o)if(['line','greet','voice','tip','text','n','name','label','ask','hint','title'].includes(k)||typeof o[k]==='object')anda(o[k])})([JSON.parse(D.perfis2),JSON.parse(D.lojas),JSON.parse(D.loja2),JSON.parse(D.staff),D.paradas]);
for(const v of Object.values(JSON.parse(D.lojas))){add(v.n,'nomes');add(v.label,'nomes');add(v.greet,'vila')}
for(const v of Object.values(JSON.parse(D.loja2)))add(v[1],'nomes');
for(const [,n] of D.figuras){add(n,'nomes');add('Figurinha nova: '+n,'vila')}
for(const v of D.vila47)add(v[3],'vila');
for(const c of Object.values(D.clima)){add(c[1],'nomes');add('Isso! '+c[2],'vila')}
for(const d of D.dia)add(`Hoje é ${d}!`,'vila');
for(const c of ['rosa','azul','laranja','amarela','verde','lilás']){add(`A borboleta ${c} vai passear com você!`,'vila');add(`Toque na borboleta ${c}.`,'vila');add(`A ${c} acompanha você ao ar livre!`,'vila');add(cap(c)+'.','nomes')}
for(let i=1;i<=60;i++){const mo=i===1?'moeda':'moedas';add(`${i} ${mo}`,'numeros');if(i<=20)add(`Você ganhou ${i} ${mo}!`,'numeros');if(i<=12)add(`No empório, cada unidade vale ${i} ${mo}.`,'numeros')}
for(let i=0;i<=100;i++)add(String(i),'numeros');for(const t of ['200','300','400','500','600','700','800','900','mil','e','moedas','moeda','Você tem','Você ganhou','coisas','Você vendeu','e ganhou','Quer vender tudo por','ganhe'])add(t,'numeros');
for(let i=1;i<=20;i++)add(`${i} ${i===1?'coisa':'coisas'}`,'numeros');
for(let i=1;i<=5;i++){add(`Nível ${i}.`,'numeros');add(`Termine o nível ${i} para abrir o ${i+1}.`,'vila');add(`Você já passou! O nível ${i} está livre.`,'vila');add(`Passe do nível ${i} para liberar o ${i+1}.`,'vila')}
add('Faltam','numeros');add('jogos para ganhar','numeros');add('Quer vender tudo por','numeros');add('Falta um jogo para ganhar','numeros');
for(const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'){add(`Arraste a carta até a letra ${c}.`,'jogos');add(`Procure ${c}.`,'jogos');add(`Onde vai ${c}?`,'jogos');add(`Letra ${c}.`,'jogos')}
const H=fs.readFileSync(R+'js/historias.js','utf8');const words=eval(H.match(/const words=(\[[\s\S]*?\]);\n/)[1]);
const longas=eval(H.match(/const longWords=(\[[\s\S]*?\n?\s*\]);/)[1]);
for(const [,...q] of longas){const p=q.join('');add(`Monte ${p}. Quantas sílabas tem ${p}?`,'jogos');add(p+'!','jogos');for(const x of [...q,...p]){add(`Procure ${x}.`,'jogos');add(`Onde vai ${x}?`,'jogos')}}
for(const w of words){const p=w[0]+w[1];add(`Monte ${p}. Procure ${w[0]}.`,'jogos');add(`Quantas sílabas tem ${p}?`,'jogos');add(p+'!','jogos');for(const s of [w[0],w[1]])if(s){add(`Procure ${s}.`,'jogos');add(`Onde vai ${s}?`,'jogos')}for(const s of p){add(`Procure ${s}.`,'jogos');add(`Onde vai ${s}?`,'jogos')}}
for(let a=1;a<=10;a++)for(let b=1;b<=10;b++){if(a+b<=10)add(`Quanto é ${a} mais ${b}?`,'jogos');if(a>b||a===b)add(`Quanto é ${a} menos ${b}?`,'jogos')}
for(let i=1;i<=10;i++){add(`Estoure a bolha ${i}.`,'jogos');add(`Colha ${i} frutas. Você já pegou ${i}. Já pegou ${i}.`,'jogos');add(`Leve a jarra até o copo ${i}.`,'jogos');add(`Arraste o ursinho até o ${i}.`,'jogos');add(`Guarde ${i} na caixa.`,'jogos');add(`Deslize do ${i} até o ${i+1}.`,'jogos');add(`Puxe a linha até o ${i}.`,'jogos');add(`Leve ${i} caixas para a caçamba.`,'jogos');add(`Os dois lados têm ${i}.`,'jogos');add(`Cada um ganhou ${i}!`,'jogos');add(`Faltam ${i}!`,'jogos');add(`Falta completar ${i} ${i===1?'espaço':'espaços'}.`,'jogos');add(`${i} de ${i} gotas.`,'jogos');add(`Siga as estrelas até a bandeira ${i}.`,'jogos');add(`Siga as estrelas até o arco ${i}.`,'jogos');add(`Procure o ${i}.`,'jogos')}
add('Falta 1!','jogos');
for(let a=0;a<=5;a++)for(let b=1;b<=5;b++)if(a<=b)add(`${a} de ${b} gotas.`,'jogos');
for(const f of ['maçãs','laranjas','peras'])add(`Colha cinco ${f}. Colha 5 ${f}.`,'jogos');
for(const c of ['vermelha','azul','amarela','branca','verde','laranja','roxa','pêssego','verde-água','lilás']){add(`Pegue a tinta ${c}.`,'jogos');for(const d of ['laranja','verde','roxa','pêssego','verde-água','lilás'])if(['vermelha','azul','amarela','branca'].includes(c)&&['laranja','verde','roxa'].includes(d))add(`Toque na tinta ${c} para fazer ${d}.`,'jogos')}
for(const n of ['a raposinha','o coelhinho','o gatinho','a corujinha','o cachorrinho'])add(`Ilumine ${n} até completar o círculo.`,'jogos');
for(const n of ['o patinho','o barco','a estrela','a bola'])add(`Leve ${n} até a água.`,'jogos');
for(const n of ['o Kurt','o Joe','o Otto','a Aila','a Una','o Teslinha'])add(`Em qual casinha entrou ${n}? Onde está ${n}? Achou ${n}! Passe a esponja nas manchas d${n}. Muito bem, ${n.slice(2)}!`,'jogos');
for(const s of ['morango','chocolate','creme','pera','uva']){add(`Agora, uma bola de ${s}.`,'jogos');add(`Cubra a rosquinha com a calda de ${s}.`,'jogos')}
for(const c of ['rosa','azul','dourado','verde','roxo','laranja','vermelho','amarelo','lilás','branco']){add(`Puxe para cima o foguete ${c}.`,'jogos');add(`Segure o foguete ${c}. Solte quando a luz chegar à estrela.`,'jogos');add(`Passe o fio ${c} até a seta.`,'jogos')}
const FR=['maçãs','peras','laranjas','morangos','uvas','bananas'];for(const a of FR){add(`Pegue ${a} com a cesta.`,'jogos');for(const b of FR)if(a!==b)add(`Pegue ${a} e ${b} com a cesta.`,'jogos')}
for(const n of [...bens,...D.doces.map(d=>d[0])]){add(`${cap(m(n))} na mesa!`,'vila');add(`Já temos tudo para fazer ${m(n)}!`,'vila')}
for(let x=0;x<6;x++)for(let y=x+1;y<6;y++)for(let z=y+1;z<6;z++)add(`Pegue ${FR[x]}, ${FR[y]} e ${FR[z]} com a cesta.`,'jogos');
for(const n of ['o coração','a flor','a estrela'])add(`Arraste ${n}.`,'jogos');
for(const n of ['lâmpada','lanterna','tomada','abajur','vela','poste','pilha','interruptor'])add(cap(n)+'!','jogos');
for(const n of itens)add(`presente para o castelo ${m(n)}`.length?n:'' ,'nomes');
// a pergunta e a afirmação iguais: fica a que veio primeiro
// ---- texto que vai para a voz
const FALA={Joe:'Djôu',Lolo:'Lôlo',Airton:'Aírton',DJ:'dí-djei',closet:'clôset',cupcake:'câpi-quêiqui',Cupcake:'Câpi-quêiqui',Max:'Méquis',Debs:'Débs',Kurt:'Cúrti',kurt:'Cúrti',look:'luk',Look:'Luk',short:'xórti',Short:'Xórti',hatch:'rétchi',Hatch:'Rétchi',Shhh:'Xiiu'};
function dita(f,k){
  let t=f.replace(/−/g,'-').trim();
  t=f.replace(/(?<=[A-ZÀ-Ý]{2,},? )([AOEÀ])(?= [A-ZÀ-Ý]{2,})/gu,w=>m(w)).replace(/−/g,'-').trim().replace(/[A-ZÀ-Ý][A-ZÀ-Ý-]+/g,w=>/^(DJ)$/.test(w)?w:m(w)); // ARRUMAR A SALA: o A não é letra
  t=cap(t).replace(/\?{2,}$/,'?');
  for(const [n,p] of Object.entries({joe:'Joe',max:'Max',lolo:'Lolo',airton:'Airton',debs:'Debs'}))t=t.replace(new RegExp('\\b'+n+'\\b','g'),p);
  // um/dois no feminino
  t=t.replace(/\b([12])\s+([a-zà-ú]+)/g,(x,n,w)=>/^(moedas?|frutas|caixas?|peras?|laranjas?|maçãs?|coisas?|gotas?|sementes?|pessoas|torta|cenoura|abóbora|farinha|amora|flor|concha|cereja|pizza|bota|casas?|rosquinhas?|tábuas?|estrelas?|flores)$/.test(w)?(n==='1'?'uma ':'duas ')+w:x);
  for(const [n,p] of Object.entries(FALA))t=t.replace(new RegExp('(?<![\\p{L}])'+n+'(?![\\p{L}])','gu'),p);
  t=t.replace(/\bcloset\b/gi,'clôset').replace(/^Procure ([A-Z])\.$/,'Procure a letra $1.');
  if(!/[.!?]$/.test(t))t+='.';
  return t;
}
const lista=[...out].map(([k,[f,g]])=>({k,g,f,t:dita(f,k)}));
fs.writeFileSync(V+'lista.json',JSON.stringify(lista,null,0));
const c={};lista.forEach(x=>c[x.g]=(c[x.g]||0)+1);console.log(lista.length,c,'letras',lista.reduce((a,x)=>a+x.t.length,0));
