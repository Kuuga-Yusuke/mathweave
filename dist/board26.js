'use strict';
// 2026 National I. Sort each datum along its own path to display the median.
specialChalk.median26=(f,t,kind)=>{
 const raw=[6,8,4,5,12],sorted=raw.slice().sort((a,b)=>a-b);
 raw.forEach((n,i)=>{
  const j=sorted.indexOf(n),s=kind==='raw'?0:t,x=i+1+(j-i)*s;
  const y=3.8-2.0*s;
  const c=n===6?sea:royal;
  if(s>0){
   f.line(i+1,3.8,x,y,c+'6e',1.8,dashGap);
   f.dot(i+1,3.8,''+n,c,'n',true)
  }
  f.dot(x,y,''+n,c,s===0?'n':'s')
 })
};
specialChalk.towers26=(f,t)=>{
 const heights=[1,3,3,5,5,7,9,11,13,15,17,19];
 heights.forEach((n,i)=>{
  const c=i<5?royal:violetInk;
  const y=12-i;
  for(let j=0;j<n;j++){
   const r=Math.min(f.ux*.27,f.uy*.29,7);
   if(i+j/n<12*t)circ(f.X(j-(n-1)/2),f.Y(y),r,c,c,1)
  }
  boundedLabel(String(n),f.X(11),f.Y(y),f.ux*2,c,f.small?12:15,'center',600)
 })
};


function gap26(k){
 const first=Math.ceil((k-1)/3)+1,last=Math.floor((k+8)/3);
 return {first,last,aligned:last-first===2}
}
liveLabs.blocks26={
 label:['移动九项窗口','Slide the nine-term window'],key:'k',min:1,max:10,step:1,value:2,
 read:k=>{
  const {first:n,aligned}=gap26(Math.round(k));
  return aligned?L('三组完整，两个比值不同','Three blocks, unequal ratios'):'q³ = '+(n+1)+' / '+n+' ≈ '+pretty((n+1)/n,4)
 },
 paint(f,k){
   k=Math.round(k);
   const {first:n,last,aligned}=gap26(k);
   for(let j=1;j<=6;j++){
     const mid=3*j-1,full=n<=j&&j<=last,c=full?(aligned?berry:sea):'#99a7bf';
     const y=3.2;
     f.region([[mid-1.42,y-.56],[mid+1.42,y-.56],[mid+1.42,y+.56],[mid-1.42,y+.56]],c,1.6,c+'14');
     for(let col=mid-1;col<=mid+1;col++)f.dot(col,y,'',col>=k&&col<k+9?royal:'#cfdae9');
     boundedLabel(String(2*j),f.X(mid),f.Y(4.4),f.ux*2.7,c,f.small?12:16,'center',600)
   }
   f.line(k-.37,2.18,k+8.37,2.18,royal,3.6);
   f.line(k-.37,2.18,k-.37,2.53,royal,2.5);f.line(k+8.37,2.18,k+8.37,2.53,royal,2.5);
   f.at(k,2.18,''+k,royal,'s');f.at(k+8,2.18,''+(k+8),royal,'s');
   const txt=aligned?(n+1)+' / '+n+' ≠ '+(n+2)+' / '+(n+1):'q³ = '+(2*n+2)+' / '+2*n+' = '+(n+1)+' / '+n;
   boundedLabel(txt,f.X(9.5),f.Y(.78),f.ux*17,aligned?berry:sea,17,'center',600)
 }
};


liveLabs.shots26={
 label:['改变命中率（N = 4）','Vary the hit rate (N = 4)'],key:'p',min:.01,max:.99,step:.01,value:1/3,
 snap:p=>Math.abs(p-1/3)<.006?1/3:p,
 read:p=>'P(X > 3 | X > 1) = '+pretty((1-p)**2,4)+' = P(X > 2)',
 paint(f,p){
   const miss=1-p;
   const masses=[p,miss*p,miss*miss*p,miss**3];
   plotStrokes(f,'bars b 1 1 0 '+masses.map((v,i)=>v+[':s',':b',':b',':g'][i]).join(' '));
   for(let i=0;i<4;i++)f.at(i+1,masses[i],pretty(masses[i],3),i===3?sea:indigoInk,'n');
   f.line(1.6,1.15,4.4,1.15,royal,2.5);
   f.line(1.6,1.15,1.6,1.09,royal,2.5);f.line(4.4,1.15,4.4,1.09,royal,2.5);
   f.at(3,1.15,'X > 1',royal,'n')
 }
};


// Parametrise a chord by the displacement u=x+1 from the left focus.
const areaSlope26=Math.sqrt(5)/2, angleSlope26=Math.sqrt(3)/2;
function ellipse26(m){
 const A=3+4*m*m,h=Math.sqrt(1+m*m);
 const u=3*(1+2*h)/A,v=-3/(2*h+1);
 const P=[u-1,m*u],Q=[v-1,m*v],R=[1-u,-m*u];
 return {P,Q,R,u,v,ratio:2*(u-v)/u,tan:4*m+3/m}
}
function drawChord26(f,m,mode,t=1){
 const {P,Q,R,u,v}=ellipse26(m),F=[-1,0],O=[0,0];
 const K=[-1+1/(1+m*m),m/(1+m*m)],H=K.map((x,j)=>2*x-P[j]);
 const chord=(p,q,c,w=2.3,dash=[],s=1)=>f.line(...p,...p.map((x,j)=>x+s*(q[j]-x)),c,w,dash);
 const label=(p,l,c,where)=>f.dot(...p,l,c,where);
 f.circle(0,0,2,Math.sqrt(3),royal,2.55);
 if(mode==='area'||mode==='halves'||mode==='compare'){
  f.region([P,Q,R],violetInk,1.65,violetInk+'17');
  f.region([P,F,O],sea,1.9,sea+'3c');
  if(mode==='halves'||mode==='compare'){
   chord(F,R,berry,2.4,[],mode==='halves'?t:1);
   f.region([F,O,R],sea,1.6,sea+'24');
   if(mode==='compare')f.region([F,R,Q],berry,1.8,berry+'2e')
  }
 }
 if(mode==='coords'){
  for(let [A,dist,name] of [[P,u,'u₁'],[Q,v,'u₂']]){
   chord(A,[A[0],0],sea,1.6,dashGap,t);
   chord(F,[A[0],0],berry,3,[],t);
   f.at(-1+dist/2,0,name,berry,dist>0?'s':'n')
  }
 }
 chord(Q,P,indigoInk,2.5,[],mode==='line'?t:1);
 if(mode!=='line'){
  chord(P,R,violetInk,2.45,[],mode==='diameter'?t:1);
  if(t>.48||mode!=='diameter')label(R,'R',violetInk,R[0]<0?'s':'se')
 }
 if(mode==='angle'||mode==='live'){
  chord(Q,R,berry,2.65,[],t);
  const a=Math.atan(m),b=Math.atan(-.75/m);
  const zoom=.29*Math.min(1.8,Math.hypot(R[0]-Q[0],R[1]-Q[1]));
  f.param(s=>[Q[0]+zoom*Math.cos(s),Q[1]+zoom*Math.sin(s)],b,b+(a-b)*t,sea,2.9,[],76);
  f.at(Q[0]+(zoom+.12)*Math.cos((a+b)/2),Q[1]+(zoom+.12)*Math.sin((a+b)/2),'θ',sea,'e')
 }
 if(mode==='halves'){
  for(let a of [.25,.75]){
    const x=P[0]+a*(R[0]-P[0]),y=P[1]+a*(R[1]-P[1]);
    f.line(x-.074*P[1],y+.074*P[0],x+.074*P[1],y-.074*P[0],violetInk,2.6)
  }
 }
 label(F,'F',berry,'nw');label(O,'O',indigoInk,'ne');
 label(P,'P',royal,'n');label(Q,'Q',royal,'sw')
}
specialChalk.chord26=(f,t,mode)=>drawChord26(f,areaSlope26,mode,t);
for(const [id,angle] of [['area26',false],['angle26',true]]){
 const target=angle?angleSlope26:areaSlope26;
 liveLabs[id]={
  label:angle?['转动弦，找最小正切值','Rotate to minimise tan θ']:['转动弦，找面积比 3','Rotate for an area ratio of 3'],
  key:'m',min:.18,max:3.5,step:.005,value:target,
  snap:m=>Math.abs(m-target)<.026?target:m,
  read:m=>angle?'tan θ ≈ '+pretty(ellipse26(m).tan,5)+'  ≥  4√3':L('面积比  ','Area ratio  ')+pretty(ellipse26(m).ratio,5)+'   ·   PF / FQ = '+pretty(-ellipse26(m).u/ellipse26(m).v,4),
  paint:(f,m)=>drawChord26(f,m,angle?'live':'compare')
 }
}


liveLabs.increment26={
 label:['移动起点，观察位移集合','Move the starting point'],key:'x₀',min:-2.5,max:2.5,step:.05,value:1,
 snap:x=>Math.abs(x)<.025?.05:x,
 read:x=>x<0?'D = (0, '+pretty(-x,2)+')':'D = (−∞, '+pretty(-x,2)+'] ∪ (0, ∞)',
 paint(f,x){
  const h=x<0?2**x:-(2**(-x));
  plotStrokes(f,'f 2^x -3.2 0 b;f -2^(-x) 0 3.2 b;o 0 1 - b;o 0 -1 - b;d 0 0 - b');
  f.dot(x,h,'A',berry,x<0?'nw':'se');f.line(-3.2,h,3.2,h,berry,1.55,dashGap);
  if(x<0)f.curve(z=>2**z,x,0,sea,4);
  else{f.curve(z=>-(2**(-z)),x,3.2,sea,4);f.curve(z=>2**z,-3.2,0,sea,4);f.dot(0,0,'',sea)}
  const y=-1.69;
  f.line(-3.22,y,3.22,y,'#8b99b5',1.4);f.at(3.16,y,'d',indigoInk,'s');
  f.line(0,y,x<0?-x:3.22,y,sea,4);
  if(x>0)f.line(-3.22,y,-x,y,sea,4);
  f.dot(0,y,'0',sea,'s',true);f.dot(-x,y,'−x₀',sea,'n',x<0)
 }
};
