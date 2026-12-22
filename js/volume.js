/* Câmera ortográfica fixa. X para a direita, Y para o jogador, Z para cima.
   As malhas viram imagens RGBA com profundidade por pixel. O mesmo cálculo
   funciona no WebView offline, inclusive sem um contexto WebGL. */
const Volume=(()=>{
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
   const tris=[];
   let transform=([x,y,z])=>[x*cos(angle)-y*sin(angle),x*sin(angle)+y*cos(angle),z];
   function group(x,y,z,yaw,fn,scale=1,pitch=0,roll=0){
     const parent=transform,ca=cos(yaw),sa=sin(yaw),cp=cos(pitch),sp=sin(pitch),cr=cos(roll),sr=sin(roll);
     transform=([u,v,w])=>{
       const q=u*cr-w*sr,h=u*sr+w*cr,b=v*cp-h*sp;
       return parent([x+scale*(q*ca-b*sa),y+scale*(q*sa+b*ca),z+scale*(v*sp+h*cp)]);
     };
     fn();transform=parent;
   }
   function face(points,c,light=0){
     const p=points.map(v=>proj(transform(v))),a=p[0];
     for(let i=2;i<p.length;i++){
       const b=p[i-1],d=p[i],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],
         vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2],det=ux*vy-uy*vx;
       if(Math.abs(det)<.00001)continue;
       let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=det;
       const k=Math.sign(nz)/Math.sqrt(nx*nx+ny*ny+nz*nz);
       nx*=k;ny*=k;nz*=k;
       const z=.6*nz-.8*ny,shine=Math.max(0,-.52*nx-.64*ny+.55*nz);
       let f=.84+.25*shine+.115*z+.08*nz+light;
       const col=color(c),tone=(n,l)=>Math.min(255,Math.max(0,Math.round(n*f+l*Math.max(0,1-f)+Math.max(0,f-1)*26)));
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
 function render(m,s=4){
   const cv=document.createElement('canvas');
   let x0=0,x1=0,y0=0,y1=0;
   for(const tri of m.tris)for(let i=0;i<3;i++){const [x,y]=tri[i];x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1)}
   x0=Math.floor(x0*s)-1;y0=Math.floor(y0*s)-1;
   const w=cv.width=Math.ceil(x1*s)-x0+2,h=cv.height=Math.ceil(y1*s)-y0+2;
   cv.ox=-x0/s;cv.oy=-y0/s;cv.w=w/s;cv.h=h/s;
   const ctx=cv.getContext('2d'),im=ctx.createImageData(w,h),out=new Uint32Array(im.data.buffer);
   if(depth.length<w*h)depth=new Float32Array(w*h);
   depth.fill(-1e5,0,w*h);
   for(const [a,b,d,col] of m.tris){
     const x=a[0]*s-x0-.5,y=a[1]*s-y0-.5,ux=(b[0]-a[0])*s,uy=(b[1]-a[1])*s,vx=(d[0]-a[0])*s,vy=(d[1]-a[1])*s;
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
   ctx.putImageData(im,0,0);return cv;
 }
 const cache=new Map();let pixels=0;
 function get(key,fn,s=4){
   let cv=cache.get(key);
   if(cv){cache.delete(key);cache.set(key,cv);return cv}
   const geometry=fn();if(!geometry)return null;cv=render(geometry,s);
   cache.set(key,cv);pixels+=cv.width*cv.height;
   while(pixels>6500000&&cache.size>1){
     const oldest=cache.keys().next().value,v=cache.get(oldest);
     cache.delete(oldest);pixels-=v.width*v.height;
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
 return {mesh,render,get,put,shadow,shade,css,mix,pi,tau,proj};
})();
