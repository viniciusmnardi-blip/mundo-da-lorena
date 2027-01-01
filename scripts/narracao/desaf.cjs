// Todas as frases possíveis dos 28 desafios, tiradas dos próprios dados do jogo.
const R='/home/claude/proj/Projeto/js/',M=require(R+'mundos52.js').M,A=require(R+'acervo52.js');
const F=new Set(),em=([a,n])=>'n'+a+' '+n,de=([a,n])=>'d'+a+' '+n;
for(const m of Object.values(M)){
 const [,a,n]=m.copo||[];
 if(m.copo){F.add(`Siga ${a} ${n} com os olhos!`);F.add(`${a==='a'?'Esta':'Este'} ${n} está vazi${a}!`);F.add(`Tente outr${a}.`);for(const i of m.itens){F.add(`Olhe onde está ${A.um(i)}.`);F.add(`Em qual ${n} está ${A.um(i)}?`)}}
 for(const i of (m.conta||m.itens)){const [x,,p]=A.nome(i),c=m.caixa;if(!c||!m.tipos.includes('conta'))continue;F.add(`Quant${x}s ${p} ficaram ${em(c)}?`);F.add(`Conte ${x}s ${p} que entram e saem ${de(c)}.`);F.add(`Conte ${x}s ${p} que entram ${em(c)}.`)}
 const g=m.grupos;for(const p of g)for(const q of g)if(p!==q)F.add(`Separe: ${p.nome} de um lado, ${q.nome} do outro.`);
 for(const p of g){F.add('Ali ficam '+p.nome+'.')}
 if(m.pergunta)F.add(m.pergunta);if(m.vez)F.add(m.vez);
 for(const t of Object.values(m.titulos))F.add('Desafio surpresa: '+t.toLowerCase());
}
F.add('Ficou 1.');for(let i=2;i<=12;i++)F.add(`Ficaram ${i}.`);
require('fs').writeFileSync('/home/claude/voz/cap/desafios.json',JSON.stringify([...F]));console.log(F.size,[...F].slice(0,12));
