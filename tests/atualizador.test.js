const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto');
const {spawn,execFileSync,spawnSync}=require('node:child_process');
const semJava=spawnSync('javac',['-version']).status!==0||spawnSync('python3',['--version']).status!==0;
const raiz=path.join(__dirname,'..');
// ZIP feito pelo Python, com nomes escolhidos aqui, inclusive os maliciosos.
function zip(lista){
 const f=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'lz-')),'a.zip');
 execFileSync('python3',['-I','-c','import sys,json,zipfile\nz=zipfile.ZipFile(sys.argv[1],"w",8)\nfor n,c in json.loads(sys.argv[2]):z.writestr(n,c)\nz.close()',f,JSON.stringify(lista)]);return fs.readFileSync(f);
}
test('Atualização • baixa, aplica, confirma, desfaz e recusa pacotes ruins',{skip:semJava},async()=>{
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'lorena-')),classes=path.join(tmp,'c');
 execFileSync('javac',['--release','8','-encoding','UTF-8','-d',classes,path.join(raiz,'android/Atualizador.java'),path.join(__dirname,'java/Prova.java')],{stdio:'ignore'});
 let info=null,dados=null,curto=false;
 const server=http.createServer((q,r)=>{
   if(q.url==='/latest/download/atualizacao.txt'){if(!info){r.writeHead(404);return r.end()}r.writeHead(302,{location:'/x.txt'});return r.end()}
   if(q.url==='/x.txt')return r.end(Object.entries(info).map(e=>e.join('=')).join('\n'));
   if(q.url==='/download/'+info.arquivo){if(curto){r.writeHead(200,{'content-length':dados.length});r.write(dados.subarray(0,40));return setTimeout(()=>r.destroy(),30)}return r.end(dados)}
   r.writeHead(404);r.end();
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const publicar=(numero,arqs,muda={})=>{dados=zip([['index.html','jogo '+numero],['versao.txt','numero='+numero+'\nversao=4.'+numero],...arqs]);
   info={numero,versao:'4.'+numero,nativo:1,notas:'Olá, ação!',arquivo:'v4.'+numero+'/atualizacao.zip',tamanho:dados.length,sha256:crypto.createHash('sha256').update(dados).digest('hex'),...muda}};
 let p,fila,resto;
 const ligar=()=>{fila=[];resto='';p=spawn('java',['-cp',classes,'br.lorena.mundo.Prova',path.join(tmp,'pacotes'),'http://127.0.0.1:'+server.address().port+'/']);
   p.stdout.on('data',d=>{resto+=d;const l=resto.split('\n');resto=l.pop();for(const x of l)fila.shift()(x)})};
 const c=t=>new Promise(r=>{fila.push(r);p.stdin.write(t+'\n')});
 const fechar=()=>new Promise(r=>{p.on('close',r);p.stdin.end()});
 try{
   ligar();assert.equal(await c('abrir 10 1'),'ok 10');
   assert.equal(await c('consultar'),'falha vazio');
   publicar(10,[]);assert.equal(await c('consultar'),'atual');
   publicar(11,[['js/a.js','novo'],['assets/ui/x.webp','img']]);
   assert.equal(await c('consultar'),'nova 4.11 Olá, ação!');
   assert.equal(await c('ler js/a.js'),'apk');assert.equal(await c('baixar'),'baixou 100');
   assert.equal(await c('ler js/a.js'),'apk','baixar não troca o jogo que está aberto');
   assert.equal(await c('aplicar'),'ok 11');assert.equal(await c('ler js/a.js'),'pacote novo');assert.equal(await c('ler js/b.js'),'apk');assert.equal(await c('versao'),'4.11');
   assert.equal(await c('confirmar'),'ok false');await fechar();
   // Fica depois de fechar o aplicativo. Um pacote que não abre volta ao anterior.
   ligar();assert.equal(await c('abrir 10 1'),'ok 11');assert.equal(await c('consultar'),'atual');
   publicar(12,[]);await c('consultar');await c('baixar');assert.equal(await c('aplicar'),'ok 12');await fechar();
   ligar();assert.equal(await c('abrir 10 1'),'ok 12');await fechar();
   ligar();assert.equal(await c('abrir 10 1'),'ok 11');assert.equal(await c('ler index.html'),'pacote jogo 11');
   await c('consultar');await c('baixar');await c('aplicar');assert.equal(await c('reverter'),'ok 11');
   // Conteúdo adulterado, incompleto, fora da pasta ou de tipo estranho nunca entra.
   publicar(13,[],{sha256:'0'.repeat(64)});await c('consultar');assert.equal(await c('baixar'),'falha pacote');
   publicar(13,[]);curto=true;await c('consultar');assert.equal(await c('baixar'),'falha rede');curto=false;
   for(const ruim of ['../fora.js','js/../../fora.js','/js/a.js','js/a.dex','lib/x.js','assets/a.html']){
     publicar(13,[[ruim,'x']]);await c('consultar');assert.equal(await c('baixar'),'falha pacote',ruim);
   }
   assert.equal(fs.existsSync(path.join(tmp,'fora.js')),false);
   publicar(13,[],{arquivo:'../../outro/a.zip'});assert.equal(await c('consultar'),'falha pacote');
   publicar(13,[],{nativo:2});assert.match(await c('consultar'),/^apk 4\.13/);assert.equal(await c('baixar'),'falha apk');
   assert.equal(await c('ler index.html'),'pacote jogo 11');
   for(const n of ['../index.html','js/..%2f','assets//a.png','estado.txt'])assert.equal(await c('permitido '+n),'false');
   await fechar();
   // Um APK mais novo que o pacote manda no conteúdo.
   ligar();assert.equal(await c('abrir 20 1'),'ok 20');assert.equal(await c('ler index.html'),'apk');await fechar();
 }finally{server.close();p.kill();fs.rmSync(tmp,{recursive:true,force:true})}
});
test('Publicação • todo arquivo do jogo é aceito pelo aplicativo',{skip:semJava},()=>{
 const pasta=path.join(raiz,'android/bases'),base=fs.readdirSync(pasta).flatMap(f=>fs.readFileSync(path.join(pasta,f),'utf8').trim().split('\n').map(l=>l.slice(66)));
 assert.ok(base.length>300);for(const n of base)assert.match(n,/^(index\.html|estilo\.css|versao\.txt|js\/[\w.-]+\.(js|css)|assets\/[\w./-]+\.(webp|png|mp3))$/,n);
});
