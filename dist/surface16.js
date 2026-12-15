'use strict';
// A single continuous scale for the surface, thumbnails and the legend.
// Equal heights have the same base colour. Soft light describes the slope.
const surfaceStops=[
 [44,39,111],[54,63,158],[53,87,190],[41,115,201],[23,141,194],
 [15,162,179],[31,179,161],[84,194,150],[146,207,144],[207,216,144],[250,222,144]
];
const surfaceColors=(()=>{
 const map=new Uint8ClampedArray(1024*3);
 for(let j=0;j<=1023;j++){
  const q=j/1023*(surfaceStops.length-1),k=Math.min(surfaceStops.length-2,Math.floor(q));
  for(let i=0;i<3;i++)map[3*j+i]=surfaceStops[k][i]*(1-q+k)+surfaceStops[k+1][i]*(q-k)
 }
 return map
})();
function surfaceRGB(z,light=1){
 const i=Math.round(clamp(z,0,1)*1023)*3;
 return 'rgb('+[0,1,2].map(n=>Math.round(clamp(surfaceColors[i+n]*light,0,255))).join(',')+')'
}
function surfaceNormals(model){
 if(model.normalsReady)return;
 for(const p of model.samples)p.N=[0,0,0];
 for(const {pts} of model.faces){
  const [a,b,c,d]=pts,n=cross3(sub3(c,a),sub3(d,b));
  const len=Math.hypot(...n);
  if(!finite(len)||len<1e-17)continue;
  for(const p of pts)for(let k=0;k<3;k++)p.N[k]+=n[k]/len
 }
 for(const p of model.samples){
  const norm=Math.hypot(...p.N)||1;
  p.N=p.N.map(x=>x/norm)
 }
 model.normalsReady=true
}
// An offline CPU depth buffer avoids painter-order seams on overhanging parametric
// surfaces. Interpolate height and vertex light separately, never across gaps.
// A complex graph supplies phase colours and a linear upper clipping plane.
function drawSmoothSurface(model,unit,phase=null){
 const {pitch,yaw,mesh}=phase||S;
 const active=S.spin||drag?.camera||rangeFinger!=null||!!anim||phase?.active;
 const density=Math.min(active?1:Math.max(1.6,dpr),Math.sqrt((active?400000:1750000)/(W*H)));
 const width=Math.max(1,Math.round(W*density)),height=Math.max(1,Math.round(H*density));
 const sx=width/W,sy=height/H;
 const key=[W,H,width,height,pitch,yaw,S.offX,S.offY,unit,mesh,phase?phase.key:contourMode()].join('|');
 let raster=cache.surfaceRaster;
 if(!raster||raster.width!==width||raster.height!==height){
  const el=document.createElement('canvas');el.width=width;el.height=height;
  const ctx=el.getContext('2d');
  raster=cache.surfaceRaster={el,ctx,width,height,image:ctx.createImageData(width,height),depth:new Float32Array(width*height)}
 }
 if(raster.key!==key||raster.model!==model){
  surfaceNormals(model);
  const depth=raster.depth,pixels=raster.image.data;
  const sn=Math.sin(yaw),cs=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
  const delta=model.max-model.min||1;
  const lines=!phase&&contourMode()==='both',opacity=mesh?(lines?.12:.235):0;
  depth.fill(-Infinity);pixels.fill(0);
  for(const p of model.samples){
   const [nx,ny,nz]=p.N;
   const vx=cs*nx-sn*ny,t=sn*nx+cs*ny,vy=sp*t+cp*nz,vz=sp*nz-cp*t;
   const facing=vz<0?-1:1;
   const diffuse=Math.max(0,(-.42*vx+.55*vy+.72*vz)*facing);
   const shine=Math.max(0,(-.225*vx+.295*vy+.929*vz)*facing)**18;
   const light=.79+.222*diffuse+.04*abs(vz),gloss=shine*14;
   const [x,y,z]=p.screen;
   p.paint=[x*sx,y*sy,z,1023*((p[2]-model.min)/delta),light,gloss,p.row,p.col];
   if(phase)p.paint.push(...p.rgb)
  }
  // Shade equal-modulus bands at the pixel height. Sampling the abrupt
  // colour change at the mesh corners would leave jagged rings.
  const bandOffset=phase?.rings?Math.log2(model.ceiling/1023):null;
  function triangle(a,b,c){
   const x0=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),x1=Math.min(width-1,Math.ceil(Math.max(a[0],b[0],c[0])));
   const y0=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),y1=Math.min(height-1,Math.ceil(Math.max(a[1],b[1],c[1])));
   if(x1<x0||y1<y0)return;
   // a-c is the internal diagonal. A mesh line is only painted on a-b or b-c.
   const ax=a[0]-b[0],ay=a[1]-b[1],cx=c[0]-b[0],cy=c[1]-b[1],det=ax*cy-ay*cx;
   if(abs(det)<1e-9||!finite(det))return;
   const du=cy/det,dv=-ay/det,dx=x0+.5-b[0];
   const sideA=(b[6]===c[6]?b[6]:b[7])%2===0,sideC=(a[6]===b[6]?a[6]:a[7])%2===0;
   const altA=opacity&&sideA?Math.abs(det)/(Math.hypot(cx,cy)*density):0;
   const altC=opacity&&sideC?Math.abs(det)/(Math.hypot(ax,ay)*density):0;
   const za=a[2]-b[2],zc=c[2]-b[2],ha=a[3]-b[3],hc=c[3]-b[3];
   for(let y=y0;y<=y1;y++){
    const dy=y+.5-b[1];
    let u=(dx*cy-dy*cx)/det,v=(ax*dy-ay*dx)/det,index=y*width+x0;
    for(let x=x0;x<=x1;x++,u+=du,v+=dv,index++){
     if(u< -1e-7||v< -1e-7||u+v>1.0000001)continue;
     const z=b[2]+za*u+zc*v;
     if(z<depth[index])continue;
     const heightIndex=b[3]+ha*u+hc*v;
     if(phase&&heightIndex>1023.00001)continue;
     depth[index]=z;
     const w=1-u-v,shade=a[4]*u+b[4]*w+c[4]*v;
     const line=opacity?opacity*Math.max(0,1-Math.min(sideA?u*altA:1,sideC?v*altC:1)):0;
     let light=shade*(1-line),gloss=a[5]*u+b[5]*w+c[5]*v;
     const k=index*4;
     if(phase){
      if(bandOffset!==null&&heightIndex>0){
       const exponent=Math.log2(heightIndex)+bandOffset;
       const cycle=exponent-Math.floor(exponent);
       const t=Math.abs(cycle-.5)*2;
       light*=.94+.12*cycle;
       gloss+=35*t**14
      }
      pixels[k]=(a[8]*u+b[8]*w+c[8]*v)*light+gloss;
      pixels[k+1]=(a[9]*u+b[9]*w+c[9]*v)*light+gloss;
      pixels[k+2]=(a[10]*u+b[10]*w+c[10]*v)*light+gloss
     }else{
      const i=3*Math.max(0,Math.min(1023,Math.round(heightIndex)));
      pixels[k]=surfaceColors[i]*light+gloss;
      pixels[k+1]=surfaceColors[i+1]*light+gloss;
      pixels[k+2]=surfaceColors[i+2]*light+gloss
     }
     pixels[k+3]=255
    }
   }
  }
  for(const f of model.faces){
   const [a,b,c,d]=f.pts;
   triangle(a.paint,b.paint,c.paint);triangle(c.paint,d.paint,a.paint)
  }
  raster.ctx.putImageData(raster.image,0,0);
  Object.assign(raster,{key,sx,sy,model,unit})
 }
 g.drawImage(raster.el,0,0,W,H);
 return raster
}
function visibleOnSurface(raster,x,y,z){
 const {sx,sy,unit,width,height,depth}=raster;
 const u=Math.floor(x*sx),v=Math.floor(y*sy);
 if(u<0||v<0||u>=width||v>=height)return false;
 const k=v*width+u,delta=1.65/(unit*sx);
 if(finite(depth[k])&&depth[k]<=z+delta)return true;
 // A grazing triangle may rise by more than one depth pixel across a sample.
 for(const j of [k-1,k+1,k-width,k+width]){
  if(finite(depth[j])&&depth[j]<=z+delta)return true
 }
 return false
}
