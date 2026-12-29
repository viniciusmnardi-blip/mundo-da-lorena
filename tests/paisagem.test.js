const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const land=require('../js/paisagem');
const vila=require('../js/vila');
const base=path.resolve(__dirname,'..');

test('um recorte contínuo e o mesmo desenho em quatro blocos dão os mesmos pixels',()=>{
  const size=128;
  for(const [x,y] of [[6,6],[24,12],[36,18],[24,30],[42,30],[54,48],[48,18]]){
    const left=x*64-size,top=y*64-size;
    const whole=land.raster(left,top,2*size,2*size);
    assert.ok(whole.every(p=>p>>>24===255));
    for(const v of [0,size])for(const u of [0,size]){
      const part=land.raster(left+u,top+v,size,size);
      for(let j=0;j<size;j++){
        const start=(v+j)*2*size+u;
        assert.deepEqual(part.subarray(j*size,j*size+size),whole.subarray(start,start+size));
      }
    }
  }
});

test('o lago tem areia em toda a costa seca e se une ao rio',()=>{
  for(let d=0;d<360;d++){
    const a=d*Math.PI/180,x=42.5+11.5*Math.cos(a),y=40+6*Math.sin(a);
    assert.ok(Math.abs(land.lake(x,y))<1e-9);
    assert.ok(land.fields(x,y)[1]<-.7);
  }
  // Do meio do lago até a borda de baixo o rio nunca seca nem encosta nas casas.
  const {rio}=require('../js/planta51');
  for(const [x,y] of rio)assert.ok(land.water(x,y)<0,x+','+y);
  assert.ok(land.lake(rio[0][0],rio[0][1])<0&&rio.at(-1)[1]>85);
  for(const [x,y] of [[42.5,32.5],[41.5,33.5],[49.5,80],[53.6,80],[38,10]])assert.ok(land.water(x,y)>0);
  for(const [x,y] of [[42.5,34.5],[31.5,40],[52.5,52],[51.5,80]])assert.ok(land.water(x,y)<0);
});

test('geometria, âncoras e arquivos da vila correspondem às folhas de animação',()=>{
  const meta={},hd=new Set(),src=vila.register(meta,hd);
  assert.equal(vila.residents.length,10);
  assert.equal(Object.keys(vila.keys).length,8);
  assert.equal(vila.carts.length,0);
  assert.equal(Object.keys(vila.newDoors).length,9);
  for(const [key,file] of Object.entries(src)){
    const png=fs.readFileSync(path.join(base,file));
    const [w,h,fw,fh,ax,ay]=meta[key];
    if(file.endsWith(".webp")){
      assert.equal(png.toString("ascii",8,12),"WEBP");
      assert.deepEqual([png.readUIntLE(24,3)+1,png.readUIntLE(27,3)+1],[w,h]);continue;
    }
    assert.equal(png.readUInt32BE(16),w,file);
    assert.equal(png.readUInt32BE(20),h,file);
    assert.ok(hd.has(key));
    assert.deepEqual([fw/2,fh],[ax,ay]);
    assert.equal(w/fw,key.startsWith('personagens/')?6:1);
  }
  const bar=fs.readFileSync(path.join(base,'assets/v4/acoes.png'));
  assert.deepEqual([bar.readUInt32BE(16),bar.readUInt32BE(20)],[14*64,64]);
  assert.ok(meta['moveis/cama_princesa'][3]>meta['moveis/cama_princesa'][2]*1.5);
});

test('o centro da ponte não recebe travessas nem cercas nas entradas',()=>{
  for(const vertical of [false,true]){
    const length=vertical?82:48,passes=[];
    const c={save(){},translate(){},restore(){},fillRect(x,y,w,h){
      const [a,b,l,d]=vertical?[y,x,h,w]:[x,y,w,h];
      if(b<=16&&b+d>=16)passes.push([a,l,this.fillStyle]);
    }};
    vila.bridge(c,0,0,length,vertical);
    const boards=passes.filter(([,l,k])=>l>2&&l<5&&['#dc945f','#ebb272'].includes(k));
    assert.ok(boards[0][0]<1);
    assert.ok(boards.at(-1)[0]+boards.at(-1)[1]>=length-1);
    assert.ok(boards.length>=12);
  }
});

test('a luz noturna respeita o formato das janelas, inclusive sob os telhados azuis',()=>{
  for(const name of ['escola','moveis']){
    assert.equal(vila.hasGlass(name,.33,.46),false);
    assert.equal(vila.hasGlass(name,.7,.34),false);
    assert.equal(vila.hasGlass(name,.5,.76),true);
  }
  assert.equal(vila.hasGlass('escola',.21,.51),true);
  assert.equal(vila.hasGlass('moveis',.78,.426),true);
});
