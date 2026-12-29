/* Câmera ortográfica fixa. X para a direita, Y para o jogador, Z para cima.
   As malhas viram imagens RGBA com profundidade por pixel. O mesmo cálculo
   funciona no WebView offline, inclusive sem um contexto WebGL. */
const Volume=((Math)=>{
 const pi=Math.PI,tau=pi*2,sin=Math.sin,cos=Math.cos;
 const color=s=>typeof s==='number'?s:parseInt(s.replace('#',''),16);
 function mix(a,b,t){
   a=color(a);b=color(b);
   const f=k=>Math.round(((a>>k)&255)*(1-t)+((b>>k)&255)*t);
   return (f(16)<<16)|(f(8)<<8)|f(0);
 }
 const css=n=>'#'+color(n).toString(16).padStart(6,'0');
 const shade=(c,t)=>mix(c,t<0?0x362140:0xfff4da,Math.abs(t));
 const proj=([x,y,z])=>[x,.60*y-.80*z,.80*y+.60*z];
 function unit(a){const l=Math.hypot(...a)||1;return a.map(x=>x/l)}
 function cross([a,b,c],[d,e,f]){return [b*f-c*e,c*d-a*f,a*e-b*d]}
 function mesh(angle=0){
   const tris=[],ca=cos(angle),sa=sin(angle);
   let transform=([x,y,z])=>[x*ca-y*sa,x*sa+y*ca,z];
   function group(x,y,z,yaw,fn,scale=1,pitch=0,roll=0){
     const parent=transform,ca=cos(yaw),sa=sin(yaw),cp=cos(pitch),sp=sin(pitch),cr=cos(roll),sr=sin(roll);
     transform=([u,v,w])=>{
       const q=u*cr-w*sr,h=u*sr+w*cr,b=v*cp-h*sp;
       return parent([x+scale*(q*ca-b*sa),y+scale*(q*sa+b*ca),z+scale*(v*sp+h*cp)]);
     };
     fn();transform=parent;
   }
   function face(points,c,light=0){
     const p=points.map(v=>proj(transform(v))),a=p[0],col=color(c);
     for(let i=2;i<p.length;i++){
       const b=p[i-1],d=p[i],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],
         vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2],det=ux*vy-uy*vx;
       if(Math.abs(det)<.00001)continue;
       let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=det;
       const k=Math.sign(nz)/Math.sqrt(nx*nx+ny*ny+nz*nz);
       nx*=k;ny*=k;nz*=k;
       const z=.6*nz-.8*ny,shine=Math.max(0,-.52*nx-.64*ny+.55*nz);
       let f=.676+.372*shine+.119*z+.113*nz+light;
       const cool=Math.max(0,1-f),warm=Math.max(0,f-1)*26;
       const tone=(n,l)=>Math.min(255,Math.max(0,Math.round(n*f+l*cool+warm)));
       tris.push([a,b,d,0xff000000|(tone(col&255,57)<<16)|(tone(col>>8&255,21)<<8)|tone(col>>16,39)]);
     }
   }
   function sides(a,b,col){
     for(let i=0;i<a.length;i++){
       const j=(i+1)%a.length;
       face([a[i],a[j],b[j],b[i]],Array.isArray(col)?col[i%col.length]:col);
     }
   }
   function loft(rings,col,cap){
     const lid=cap??(Array.isArray(col)?col[0]:col);
     face(rings[0],lid);
     for(let i=1;i<rings.length;i++)sides(rings[i-1],rings[i],col);
     face(rings[rings.length-1],lid);
   }
   function box(x,y,z,w,d,h,col,e=0,top){
     const a=w*.5,b=d*.5,m=Math.min(e,a*.8,b*.8,h*.48);
     function ring(s,k){
       const i=a-s,j=b-s;
       const q=m?[[i-m,-j],[i,-j+m],[i,j-m],[i-m,j],[-i+m,j],[-i,j-m],[-i,-j+m],[-i+m,-j]]:[[i,-j],[i,j],[-i,j],[-i,-j]];
       return q.map(([u,v])=>[x+u,y+v,z+k]);
     }
     loft(m?[ring(m*.45,0),ring(0,m*.65),ring(0,h-m),ring(m*.62,h)]:[ring(0,0),ring(0,h)],col,top);
   }
   function circle(x,y,z,rx,ry,n,a){
      const r=[];for(let i=0;i<n;i++){const t=a+tau*i/n;r.push([x+rx*cos(t),y+ry*sin(t),z]);}return r;
   }
   function cone(x,y,z,r,R,h,col,n=10,ratio=1,cap){
     const a=pi/n;
     loft([circle(x,y,z,r,r*ratio,n,a),circle(x,y,z+h,R,R*ratio,n,a)],col,cap);
   }
   const post=(x,y,z,r,h,c,n,ratio)=>cone(x,y,z,r,r,h,c,n,ratio);
   function ball(x,y,z,rx,ry,rz,c,n=8,l=5){
     const rings=[];
     for(let i=0;i<=l;i++){
       const a=pi*(i/l-.5);
       rings.push(circle(x,y,z+rz*sin(a),rx*cos(a),ry*cos(a),n,pi/n+(i%2)*.39*pi/n));
     }
     loft(rings,c);
   }
   function rod(a,b,r,c,n=6,end=r){
     const u=unit(b.map((x,i)=>x-a[i])),v=unit(cross(u,Math.abs(u[2])<.95?[0,0,1]:[0,1,0])),w=cross(u,v);
     function ring(p,s){return Array.from({length:n},(_,j)=>p.map((x,k)=>x+s*(v[k]*cos(tau*j/n)+w[k]*sin(tau*j/n))))}
     loft([ring(a,r),ring(b,end)],c);
   }
   function arch(x,y,z,w,h,d,c){
     const r=w/2,points=[[-r,0],[r,0]];
     for(let i=0;i<=10;i++)points.push([r*cos(i*pi/10),h-r+r*sin(i*pi/10)]);
     loft([y-d,y].map(t=>points.map(([a,b])=>[x+a,t,z+b])),c);
   }
   return {tris,face,group,box,ball,cone,post,rod,arch,loft};
 }
 // A profundidade é interpolada dentro de cada triângulo. O buffer é reutilizado.
 let depth=new Float32Array(0);
 function render(m,s=4,side=0){
   const cv=document.createElement('canvas');
   let x0=0,x1=0,y0=0,y1=0;
   for(const tri of m.tris)for(let i=0;i<3;i++){const [x,y]=tri[i];x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1)}
   if(side)s=Math.max(s,Math.min(68,side/Math.max(1,x1-x0,y1-y0)));
   x0=Math.floor(x0*s)-1;y0=Math.floor(y0*s)-1;
   const w=cv.width=Math.ceil(x1*s)-x0+2,h=cv.height=Math.ceil(y1*s)-y0+2;
   cv.ox=-x0/s;cv.oy=-y0/s;cv.w=w/s;cv.h=h/s;
   const ctx=cv.getContext('2d'),im=ctx.createImageData(w,h),out=new Uint32Array(im.data.buffer);
   if(depth.length<w*h)depth=new Float32Array(w*h);
   depth.fill(-1e5,0,w*h);
   for(const [a,b,d,col] of m.tris){
     const x=a[0]*s-x0-.5,y=a[1]*s-y0-.5,ux=(b[0]-a[0])*s,uy=(b[1]-a[1])*s,vx=(d[0]-a[0])*s,vy=(d[1]-a[1])*s;
     if(Math.abs(ux*vy-uy*vx)<1e-7)continue;
     const inv=1/(ux*vy-uy*vx),du=vy*inv,dv=-uy*inv;
     const left=Math.ceil(x+Math.min(0,ux,vx)),right=Math.floor(x+Math.max(0,ux,vx));
     const top=Math.ceil(y+Math.min(0,uy,vy)),bottom=Math.floor(y+Math.max(0,uy,vy));
     const uz=b[2]-a[2],vz=d[2]-a[2];
     for(let j=top;j<=bottom;j++){
       let u=(left-x)*du-(j-y)*vx*inv,v=(left-x)*dv+(j-y)*ux*inv,idx=w*j+left;
       for(let i=left;i<=right;i++,u+=du,v+=dv,idx++){
         if(u<-.000001||v<-.000001||u+v>1.000001)continue;
         const z=a[2]+u*uz+v*vz;
         if(z>=depth[idx]-.00001){out[idx]=col;depth[idx]=z}
       }
     }
   }
   ctx.putImageData(im,0,0);
   if(m.pick&&!side){
     // Máscara compacta, sem precisar ler o canvas na hora de tocar.
     const mask=new Uint8Array(Math.ceil(out.length/8));
     for(let i=0;i<out.length;i++)if(out[i])mask[i>>3]|=1<<(i&7);
     cv.hit=(x,y)=>{const i=Math.floor(x*s)+w*Math.floor(y*s);return mask[i>>3]&(1<<(i&7))};
   }
   if(m.sun&&!side){
     // Reprojetar os vértices sobre o plano horizontal na direção do sol.
     const ground=([x,y,d])=>{
       const h=.6*d-.8*y;
       return [x+h*.72,(.6*y+.8*d)*.6+h*.185,0];
     };
     cv.sun=render({tris:m.tris.map(([a,b,c])=>[ground(a),ground(b),ground(c),0xff4b3b15])},1.65);
   }
   return cv;
 }
 // As oficinas ampliam a geometria original, nunca uma miniatura do mapa.
 // Limite separado para evitar expulsar prédios da memória ao abrir a galeria.
 const prints=new Map();let printPixels=0;
 function large(key,make,s,goal){
   const size=goal<=196?196:goal<=320?320:goal<=480?480:680;
   const prev=prints.get(key);
   if(prev){
     prints.delete(key);
     if(prev.side>=size){prints.set(key,prev);return prev}
     printPixels-=prev.width*prev.height;
   }
   const im=render(make(),s,size);
   im.side=size;prints.set(key,im);printPixels+=im.width*im.height;
   while(printPixels>2450000&&prints.size>1){
     const k=prints.keys().next().value,v=prints.get(k);printPixels-=v.width*v.height;prints.delete(k);
   }
   return im;
 }
 const cache=new Map();let pixels=0,leves=0;
 // O mapa mostra tudo pequeno: guarda cópias leves à parte e não expulsa os desenhos da vila.
 function leve(fn){leves++;try{return fn()}finally{leves--}}
 function get(key,fn,s=4){
   if(leves){key='mapa~'+key;s=Math.min(s,1.6)}
   let cv=cache.get(key);
   if(cv){cache.delete(key);cache.set(key,cv);return cv}
   const geometry=fn();if(!geometry)return null;cv=render(geometry,s);
   cv.large=goal=>large(key,fn,s,goal);
   cache.set(key,cv);pixels+=cv.width*cv.height+(cv.sun?cv.sun.width*cv.sun.height:0);
   while(pixels>6500000&&cache.size>1){
     const oldest=cache.keys().next().value,v=cache.get(oldest);
     cache.delete(oldest);pixels-=v.width*v.height+(v.sun?v.sun.width*v.sun.height:0);
   }
   return cv;
 }
 function put(c,im,x,y,size=1){
   c.drawImage(im,x-im.ox*size,y-im.oy*size,im.w*size,im.h*size);
 }
 function shadow(c,x,y,w,d,alpha=.19){
   c.save();
   for(let i=0;i<3;i++){
     c.fillStyle='rgba(67,40,76,'+alpha*(.22+.13*i)+')';
     c.beginPath();c.ellipse(x+1.3-i*.45,y,w*(1.16-i*.18),d*(1.22-i*.22),0,0,tau);c.fill();
   }
   c.restore();
 }
 return {mesh,render,get,tem:k=>cache.has(k),leve,put,shadow,shade,css,mix,pi,tau,proj};
})(Math);

// A inclinação do terreno é a mesma que a das malhas. Só o chão recebe
// a matriz plana. Modelos, pessoas e placas são projetados a partir dos pés.
const Vista=(()=>{
 const angle=.493,a=Math.cos(angle),b=Math.sin(angle),pitch=.60;
 const point=(x,y)=>({x:a*x-b*y,y:(b*x+a*y)*pitch});
 const inverse=(x,y)=>({x:a*x+b*y/pitch,y:-b*x+a*y/pitch});
 function ground(c,x,y){
   c.translate(x,y);c.transform(a,b*pitch,-b,a*pitch,0,0);c.translate(-x,-y);
 }
 function bounds(l,t,w,h,cx,cy){
   const mid=inverse(l+w*.5-cx,t+h*.5-cy),dx=a*w+b*h/pitch,dy=b*w+a*h/pitch;
   return [cx+mid.x-dx*.5-4,cy+mid.y-dy*.5-4,dx+8,dy+8];
 }
 function fence(c,x,y,dirs,wood){
   const key='poste26'+dirs.join('')+wood;
   const im=Volume.get(key,()=>{
     const m=Volume.mesh(angle),paint=wood?0xbc6b36:0xfff4d7,cap=wood?0xe5ae68:0xffffff;
     for(const [k,[u,v]]of [[-1,0],[1,0],[0,-1],[0,1]].entries())if(dirs[k]){
       for(const h of [2.4,6.4])m.box(u*4,v*4,h,u?8.25:1.2,v?8.25:1.2,1.74,paint,.16);
       if(!wood)m.box(5*u,5*v,0,u?1.7:1,v?1.7:1,9.25,cap,.26);
     }
     m.box(0,0,0,2.5,2.5,10,paint,.22);
     m.box(0,0,9.4,3.02,3.02,1.2,cap,.24);
     m.cone(0,0,10.48,1.65,.36,1.45,cap,6);
     return m;
   },3);
   Volume.put(c,im,x,y);
 }
 return {point,inverse,ground,bounds,fence,angle};
})();
