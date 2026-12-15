'use strict';
// Diagrams whose geometry needs a dedicated construction.
specialChalk.lunes=(f,t,stage)=>{
  const arc=(cx,cy,r,a,b)=>Array.from({length:91},(_,i)=>f.p(cx+r*Math.cos(a+i*(b-a)/90),cy+r*Math.sin(a+i*(b-a)/90)));
  const left=arc(-1,1,Math.SQRT2,PI/4,PI*5/4),right=arc(1,1,Math.SQRT2,-PI/4,PI*3/4);
  const big=arc(0,0,2,0,PI),li=arc(0,0,2,PI,PI/2),ri=arc(0,0,2,PI/2,0);
  g.globalAlpha*=t;
  const moon=c=>{for(let pts of [[...left,...li],[...right,...ri]])poly(pts,c,1.4,c+'36')};
  if(stage==='base'){
    moon(indigoInk);for(let arc of [left,right,big])poly(arc,royal,2.3);
    f.region([[-2,0],[0,2],[2,0]],indigoInk,2,'#ffffff00');
    for(let [x,y,txt,l] of [[0,2,'A','n'],[-2,0,'B','sw'],[2,0,'C','se']])f.dot(x,y,txt,indigoInk,l);
    for(let [x,y,s] of [[0,.72,'Ⅰ'],[-1.68,1.51,'Ⅱ'],[1.68,1.51,'Ⅱ'],[.98,1.32,'Ⅲ'],[-.98,1.32,'Ⅲ']])boundedLabel(s,f.X(x),f.Y(y),28,indigoInk,15,'center',650)
  }
  if(stage==='legs'){poly(left,berry,3.5,berry+'24');poly(right,berry,3.5,berry+'24')}
  if(stage==='hyp')poly(big,royal,3.5,royal+'27');
  if(stage==='common'){poly(li,sea,1.9,sea+'4a');poly(ri,sea,1.9,sea+'4a')}
  if(stage==='end'){moon(berry);f.region([[-2,0],[0,2],[2,0]],royal,2.7,royal+'3a')}
};

// Original sketches of the qualitative alternatives. No external image requests.
const choiceVisuals={
 'h19l-5':i=>{
   const ff=x=>(Math.sin(x)+x)/(Math.cos(x)+x*x);
   const y=[x=>x<0?(-.9*Math.sin(1.25*x+.5)-.2)*Math.min(1,-3*x):.8*ff(x),x=>.38*ff(x),x=>-ff(x),ff][i];
   const d=Array.from({length:111},(_,j)=>{let x=(j/55-1)*PI;return (j?'L':'M')+(74+x*19.7).toFixed(2)+' '+(41-y(x)*24).toFixed(2)}).join('');
   return `<svg class="small-graph" viewBox="0 0 148 86" aria-hidden="true"><path d="M5 41H143M74 8V78M71 17H77M12 39V43M136 39V43" stroke="#718199" fill="none"/><g font-size="10" fill="#526885"><text x="63" y="19">1</text><text x="5" y="53">−π</text><text x="133" y="53">π</text></g><path d="${d}" stroke="#235dde" stroke-width="2.2" fill="none"/></svg>`
 }
};


// Optional independent experiment at the end of a proof. Pan and zoom never change its parameter.
const liveLabs={
  circle19:{
    label:['圆心纵坐标','Centre height'],key:'y',min:-3.4,max:3.4,step:.02,value:2,
    read:y=>'MA − MP = '+pretty(y*y/4+2,2)+' − '+pretty(y*y/4+1,2)+' = 1',
    paint(f,y){
      const x=y*y/4,rad=x+2,r=Math.hypot(x,y),a=r>.0001?Math.atan2(x,-y):0,dx=2*Math.cos(a),dy=2*Math.sin(a);
      plotStrokes(f,'u -2 -6.5 -2 6.5 k;u -1 -6.5 -1 6.5 g;p x^2/4 x -6 6 b;d 1 0 P g se');
      f.circle(x,y,rad,rad,violetInk,2.5);
      f.line(-2,y,x,y,berry,2.8);
      f.line(dx,dy,-dx,-dy,royal,2.3);
      f.line(x,y,dx,dy,berry,2.5);
      f.line(x,y,1,0,sea,3.2);
      f.dot(x,y,'M',violetInk,'ne');f.dot(dx,dy,'A',royal,'nw');f.dot(-dx,-dy,'B',royal,'se');
      f.dot(-2,y,'T',berry,'w');f.dot(-1,y,'',sea);
      f.at(-1.5,y,'1',berry,'s');
    }
  },
  chord18:{
    label:['转动焦点弦','Rotate chord'],key:'k',min:-3,max:3,step:.01,value:.5,
    read:k=>'x = 1 '+(k<0?'− ': '+ ')+pretty(abs(k),2)+'y',
    paint(f,k){
      plotStrokes(f,'e 0 0 sqrt(2) 1 b;d 0 0 O k sw;d 1 0 F p s;d 2 0 M k e;l 0 0 2 0 g');
      const pts=[1,-1].map(sign=>{let y=(-k+sign*Math.sqrt(2+2*k*k))/(k*k+2);return [1+k*y,y]});
      f.line(...pts[0],...pts[1],violetInk,2.6);
      for(let [j,[x,y]] of pts.entries()){f.line(2,0,x,y,berry,2.6);f.dot(x,y,j?'B':'A',berry,j?'sw':'ne')}
      const a=Math.atan2(pts[0][1],2-pts[0][0]);
      f.param(t=>[2-.47*Math.cos(t),.47*Math.sin(t)],-a,a,sea,3,[],70)
    }
  },
  parab18:{
    label:['转动过 A 的弦','Rotate chord'],key:'k',min:-1.6,max:1.6,step:.01,value:1.5,
    read:k=>'x = 2 '+(k<0?'− ': '+ ')+pretty(abs(k),2)+'y',
    paint(f,k){
      plotStrokes(f,'p x^2/2 x -4.45 4.45 b;d 2 0 A p s;d -2 0 B k w;l -2 0 2 0 g');
      const pts=[1,-1].map(sign=>{let y=k+sign*Math.sqrt(k*k+4);return [2+k*y,y]});
      f.line(...pts[0],...pts[1],violetInk,2.5);
      for(let [j,[x,y]] of pts.entries()){f.line(-2,0,x,y,berry,2.75);f.dot(x,y,j?'N':'M',berry,j?'sw':'ne')}
      const a=Math.atan2(pts[0][1],2+pts[0][0]);
      f.param(t=>[-2+Math.cos(t),Math.sin(t)],-a,a,sea,3,[],70)
    }
  },
  near19:{
    label:['移动椭圆上的点','Move along the ellipse'],key:'t',min:-7,max:7,step:.01,value:-Math.sqrt(3),
    read:t=>'d ≈ '+pretty((2*(1-t*t)/(1+t*t)+Math.sqrt(3)*4*t/(1+t*t)+11)/Math.sqrt(7),5),
    paint(f,t){
      plotStrokes(f,'e 0 0 1 2 b;o -1 0 - r;f (-11-2*x)/sqrt(3) -6.5 1 p;a -4.9 -.693 ℓ p sw;F (-4-2*x)/sqrt(3) -4 2 g');
      const x=(1-t*t)/(1+t*t),y=4*t/(1+t*t),d=(11+2*x+Math.sqrt(3)*y)/7,u=x-2*d,v=y-Math.sqrt(3)*d;
      f.line(x,y,u,v,sea,3.2);f.dot(x,y,'P',sea,'ne');f.dot(u,v,'H',sea,'sw');f.at((u+x)/2,(v+y)/2,'d',sea,'w')
    }
  }
};
function labFor(q){
  const id=q?.frames?.[S.walkPos-1]?.ink.match(/special live (\w+)/)?.[1];
  return id&&liveLabs[id]
}
function labValue(spec){return finite(S.walkParam)?clamp(S.walkParam,spec.min,spec.max):spec.value}
specialChalk.live=(f,t,id)=>{
  const lab=liveLabs[id];
  lab.paint(f,labValue(lab))
};
function setLabValue(value){
  const spec=labFor(currentQuestion());if(!spec)return;
  walkStop();S.walkParam=value;
  $('labSlider').style.setProperty('--v',100*(value-spec.min)/(spec.max-spec.min)+'%');
  $('labNumber').textContent=spec.key+' = '+pretty(value,4);
  $('labResult').textContent=spec.read(value);requestDraw();persist()
}
function fillWalkLab(q){
  const lab=labFor(q),zone=$('walkLab');
  if(!lab){zone.innerHTML='';return}
  const val=labValue(lab);
  zone.innerHTML=`<label for="labSlider">${L(...lab.label)}</label><span id="labNumber">${specNumber(lab,val)}</span><input type="range" id="labSlider" min="${lab.min}" max="${lab.max}" step="any" value="${val}" aria-label="${L(...lab.label)}"><span id="labResult">${lab.read(val)}</span>${ib('labReset','rotate-ccw',L('还原题图','Restore example'),'tiny',15)}`;
  $('labSlider').style.setProperty('--v',100*(val-lab.min)/(lab.max-lab.min)+'%');
  $('labSlider').oninput=ev=>{const n=+ev.target.value;const v=clamp(Math.round(n/lab.step)*lab.step,lab.min,lab.max);const value=lab.snap?lab.snap(v):v;if(value!==v)ev.target.value=value;setLabValue(value)};
  function specNumber(spec,x){return spec.key+' = '+pretty(x,4)}
}
actions.labReset=()=>{const spec=labFor(currentQuestion());if(spec){$('labSlider').value=spec.value;setLabValue(spec.value)}};


specialChalk.f20inverse=(f,t)=>{
  let a=1,b=2;
  for(let j=0;j<50;j++){let m=(a+b)/2;if(2**m+Math.log2(m)<4)a=m;else b=m}
  f.dot(a,4,'F(a)',berry,'nw');f.line(a,4,a,4*(1-t),berry,1.7,dashGap);f.dot(a,0,'a',berry,'s');f.dot(2,0,'2b',sea,'s')
};
liveLabs.fixed20={
 label:['移动 P','Move P'],key:'t',min:-3.5,max:3.5,step:.01,value:1,
 read:t=>'P(6, '+pretty(t,2)+')  ·  Q(1.5, 0)',
 paint(f,t){
   const p=[6,t],a=[-3,0],b=[3,0],d=[3*(t*t-1)/(1+t*t),-2*t/(1+t*t)],c=[3*(9-t*t)/(9+t*t),6*t/(9+t*t)];
   plotStrokes(f,'e 0 0 3 1 b;u 6 -4 6 4 s;d -3 0 A k sw;d 3 0 B k se');
   f.line(...a,...p,royal,2.1);f.line(...(t===0?d:b),...p,royal,2.1);
   f.line(...b,...d,royal,2.1,dashGap);f.line(...c,...d,sea,3.2);
   f.dot(...p,'P',violetInk,'ne');f.dot(...c,'C',sea,t>0?'n':'s');f.dot(...d,'D',sea,t>0?'s':'n');
   f.dot(1.5,0,'Q',berry,'e')
 }
};


specialChalk.part20=(f,t,stage)=>{
  const r=Math.sqrt(8),o=f.p(5,5),arc=Array.from({length:91},(_,j)=>f.p(5+r*Math.cos(PI/4+j*PI/120),5+r*Math.sin(PI/4+j*PI/120)));
  g.globalAlpha*=t;
  if(stage==='base'){
    poly([...arc,f.p(9,5)],null,0,royal+'24');
    plotStrokes(f,'L k 0 2 0 0 12 0 12 2 7 7;l 0 2 12 2 k;l 5-sqrt(8) 2 5-sqrt(8) 5 k;arc 5 5 sqrt(8) sqrt(8) pi/4 pi b;u 5-sqrt(8) 5 9 5 s;d 0 2 D k w;d 0 0 E k s;d 12 0 F k s;d 12 2 G k e;d 5-sqrt(8) 2 C k s;d 5-sqrt(8) 5 B b w;d 5 5 O k s;d 9 5 H k ne;d 7 7 A b ne')
  }
  if(stage==='sector')poly([o,...arc,o],royal,2,royal+'3c');
  if(stage==='triangle')plotStrokes(f,'R g 5 5 7 7 9 5;L g 6.7 6.7 7 6.4 7.3 6.7');
  g.fillStyle='#fff';g.beginPath();g.arc(...o,f.ux,0,TAU);g.fill();
  f.circle(5,5,1,1,indigoInk,1.9);
  if(stage==='triangle')plotStrokes(f,'arc 5 5 1 1 0 pi r;l 4 5 6 5 r')
};
liveLabs.foot20={
 label:['转动直角的两边','Rotate the right angle'],key:'θ',min:-.68,max:.68,step:.01,value:0,
 read:z=>{const {d}=foot20(z);return 'DQ = '+pretty(Math.hypot(d[0]-4/3,d[1]-1/3),5)+'  ≈  2√2 / 3'},
 paint(f,z){
   const {a,m,n,d}=foot20(z);
   plotStrokes(f,'e 0 0 sqrt(6) sqrt(3) b;E 4/3 1/3 2*sqrt(2)/3 2*sqrt(2)/3 g;d 4/3 1/3 Q g w');
   f.line(...m,...a,violetInk,2.2);f.line(...n,...a,violetInk,2.2);f.line(...m,...n,royal,2.3);
   f.line(...a,...d,berry,2.5,dashGap);f.line(4/3,1/3,...d,sea,3);
   for(let [p,name,loc,c] of [[a,'A','ne',violetInk],[m,'M','nw',royal],[n,'N','se',royal],[d,'D','sw',berry]])f.dot(...p,name,c,loc)
 }
};
function foot20(z){
  const a=[2,1],get=u=>{let x=Math.cos(u),y=Math.sin(u),s=-4*(x+y)/(x*x+2*y*y);return [2+s*x,1+s*y]};
  const m=get(z),n=get(z+PI/2),u=n[0]-m[0],v=n[1]-m[1],k=((2-m[0])*u+(1-m[1])*v)/(u*u+v*v);
  return {a,m,n,d:[m[0]+k*u,m[1]+k*v]}
}


liveLabs.foci21={
 label:['沿椭圆移动 M','Move M on the ellipse'],key:'θ',min:0,max:TAU,step:.01,value:PI/2,
 read:t=>'|MF₁| × |MF₂| = '+pretty(9-5*Math.cos(t)**2,4),
 paint(f,t){
  const c=Math.sqrt(5),m=[3*Math.cos(t),2*Math.sin(t)];
  f.circle(0,0,3,2,royal,2.8);
  for(let [i,s] of [[-1,'F₁'],[1,'F₂']]){
   const x=i*c,ink=i<0?berry:sea;f.line(x,0,...m,ink,2.9);f.dot(x,0,s,ink,'s');
   f.at((x+m[0])/2,m[1]/2,pretty(3-i*c*Math.cos(t),3),ink,i<0?'w':'e')
  }
  f.dot(...m,'M',royal,m[1]>=0?'n':'s')
 }
};
function expContacts(b){
 if(b>1)return [];
 if(b===1)return [0];
 function root(lo,hi,up){
   for(let i=0;i<64;i++){let x=(lo+hi)/2;if((Math.exp(x)*(1-x)<b)===up)lo=x;else hi=x}
   return (lo+hi)/2
 }
 return b<=0?[root(0,3,false)]:[root(-20,0,true),root(0,1,false)]
}
liveLabs.tangent21={
 label:['移动外点（a = 0）','Move P (a = 0)'],key:'b',min:-.8,max:1.38,step:.01,value:.6,
 read:b=>L('切线条数','Tangents')+'  '+expContacts(b).length,
 paint(f,b){
  f.curve(Math.exp,-4,1.6,royal,2.7);
  f.dot(0,1,'1',royal,'nw');
  for(let [i,x] of expContacts(b).entries()){
    const y=Math.exp(x),c=i?sea:berry;
    f.line(-4,b-4*y,1.6,b+1.6*y,c,2.4);
    f.dot(x,y,i?'T₂':'T₁',c,i?'nw':'n')
  }
  f.dot(0,b,'P',violetInk,'se')
 }
};
specialChalk.grid21=(f,t,mode)=>{
  const is=(i,j)=>[i===1,j===2,i+j===8,i+j===7];
  let pair=[[0,2],[0,3],[1,2],[2,3]][+mode];
  g.globalAlpha*=t;
  for(let i=1;i<=6;i++)for(let j=1;j<=6;j++){
    const [a,b]=pair?pair.map(idx=>is(i,j)[idx]):[false,false],ink=a&&b?sea:a?royal:b?berry:'#9eacc0';
    rounded(f.X(i)-f.ux*.43,f.Y(j)-f.uy*.43,f.ux*.86,f.uy*.86,4,ink+(a&&b?'d6':a||b?'29':'0f'),ink+'95');
    boundedLabel(String(i+j),f.X(i),f.Y(j),f.ux*.64,a&&b?'#fff':ink,f.small?11:15,'center',600)
  }
};


specialChalk.fold21=(f,t,k)=>{
  k=+k;
  const count=k+1,cols=count>3?3:count;
  for(let i=0;i<count;i++){
    const y=count>3?3.46-2.34*Math.floor(i/3):2.33,x=1.5+3*(i%cols)+(count>3&&i>=3?1.5:0);
    g.save();g.globalAlpha*=clamp(t*count-i,0,1);
    const w=20/2**i,h=12/2**(k-i),scale=Math.min(2.5/20*f.ux,1.47/12*f.uy);
    const cx=f.X(x),cy=f.Y(y),ink=[royal,sea,violetInk,berry,'#008eae'][i];
    g.fillStyle=ink+'24';g.strokeStyle=ink;g.lineWidth=1.8;
    g.fillRect(cx-w*scale/2,cy-h*scale/2,w*scale,h*scale);g.strokeRect(cx-w*scale/2,cy-h*scale/2,w*scale,h*scale);
    boundedLabel(w+' × '+h,cx,f.Y(y-.95),f.ux*2.84,ink,f.small?12:15,'center',600);g.restore()
  }
};
liveLabs.chords21={
 label:['两条割线的倾斜程度','Change the two secants'],key:'k',min:4.45,max:4.616,step:.001,value:4.58,
 read:k=>'k₁ + k₂ = 0   ·   TA × TB = TP × TQ ≈ '+pretty(12*(1+k*k)/(k*k-16),3),
 paint(f,k){
   plotStrokes(f,'p sqrt(1+x^2/16) x -16 16 b;u .5 -16 .5 16 s;d .5 0 T k w');
   const a=k*k-16,r=Math.sqrt(64-12*a);
   for(let j of [1,-1]){
     const c=j>0?berry:sea;
     f.line(.5,0,.5+16/k,j*16,c,2.7);
     for(let h of [-1,1]){
       const u=(8+h*r)/a;
       f.dot(.5+u,j*k*u,j===1?h===1?'B':'A':h===1?'Q':'P',c,h>0?'e':'w')
     }
   }
 }
};
function pair21(x){
 let f=u=>u*(1-Math.log(u)),lo=1,hi=Math.E;
 for(let j=0;j<65;j++){let m=(lo+hi)/2;if(f(m)>f(x))lo=m;else hi=m}
 return {y:hi,level:f(x)}
}
liveLabs.bounds21={
 label:['移动左侧交点','Move the left intersection'],key:'u',min:.005,max:.98,step:.005,value:.32,
 read:u=>'2 < '+pretty(u,3)+' + '+pretty(pair21(u).y,4)+' = '+pretty(u+pair21(u).y,5)+' < e',
 paint(f,x){
  const {y,level}=pair21(x);plotStrokes(f,'f x*(1-ln(x)) .001 2.94 b;d 1 1 (1,1) b n;d e 0 e k s');
  f.line(x,level,y,level,sea,3);
  for(let [z,name,loc] of [[x,'u','sw'],[y,'v','se']]){
    f.line(z,0,z,level,sea,1.75,dashGap);f.dot(z,level,name,sea,loc)
  }
  f.line(2-x,-.21,Math.E-x,-.21,berry,3);
  f.dot(2-x,-.21,'2−u',berry,'sw',true);f.dot(Math.E-x,-.21,'e−u',berry,'se',true);f.dot(y,-.21,'v',sea,'n')
 }
};


specialChalk.coprime22=(f,t,stage)=>{
 g.globalAlpha*=t;
 for(let x=2;x<=8;x++){
   f.at(x,1.38,''+x,indigoInk,'s');f.at(1.38,x,''+x,indigoInk,'w');
   for(let y=x+1;y<=8;y++){
     const even=(x%2===0&&y%2===0),other=x===3&&y===6,flag=(even&&stage>=1||other&&stage>=2);
     const col=flag?berry:stage>=3?sea:royal;
     const r=Math.min(f.ux,f.uy)*.78;
     rounded(f.X(x)-r/2,f.Y(y)-r/2,r,r,3,col+'1e',col+'99');
     boundedLabel(flag?'×':stage>=3?'✓':'•',f.X(x),f.Y(y),r*.8,col,f.small?13:17,'center',650)
   }
 }
};


liveLabs.secant22={
 label:['转动割线（正斜率）','Rotate the secant (positive slope)'],key:'k',min:2.001,max:2.81,step:.001,value:2.5,
 read:k=>'OP × OQ = '+pretty(k,3)+'   ·   BP × BQ = '+pretty(k*k+1,4),
 paint(f,k){
   plotStrokes(f,'f x^2 -2.6 2.6 b;d 0 -1 B k sw;d 0 0 O k nw;d 1 1 A p se;F 2*x-1 -.25 2.6 p');
   f.line(-.19,-1-k*.19,2.74,2.74*k-1,sea,2.6);
   for(let s of [1,-1]){
    const x=(k+s*Math.sqrt(k*k-4))/2;f.line(0,0,x,x*x,berry,2);f.dot(x,x*x,s===1?'Q':'P',sea,s===1?'e':'nw')
   }
 }
};
liveLabs.delta22={
 label:['改变平移参数','Vary the parameter'],key:'a',min:-5.3,max:1.6,step:.05,value:1,
 read:a=>{let d=a*(a+4);return 'Δ = '+pretty(d,3)+'  ·  '+L('切线条数 ','Tangents ')+(d>0?2:d===0?1:0)},
 paint(f,a){
   const d=a*(a+4);f.curve(x=>x*x+a*x-a,-2.65,4.63,royal,2.8);
   if(d>=0){const pts=d===0?[0]:[-1,1];for(let s of pts){
    const x=(-a+s*Math.sqrt(d))/2;f.dot(x,0,pretty(x,3),sea,s>0?'se':'sw')
   }}
   f.dot(-a/2,-d/4,d===0?'':L('顶点','Vertex'),berry,'s')
 }
};
liveLabs.slope22={
 label:['改变 AP 的斜率','Vary the slope of AP'],key:'k',min:1.22,max:2.85,step:.005,value:Math.SQRT2,
 read:k=>'kPQ = −1    ·   tan ∠PAQ ≈ '+pretty(2*k/(k*k-1),4),
 paint(f,k){
  const s=4*(k-1)/(1-2*k*k),t=-4*(k+1)/(1-2*k*k),a=[2,1],p=[2+s,1+k*s],q=[2+t,1-k*t];
  plotStrokes(f,'p sqrt(2+2*x^2) x -5.5 3.5 b');
  f.line(...a,...p,berry,2.5);f.line(...a,...q,violetInk,2.5);
  f.line(...p,...q,sea,3);f.dot(...a,'A',indigoInk,'ne');f.dot(...p,'P',berry,'w');f.dot(...q,'Q',violetInk,'se');
 }
};
const common22=.5274472679802111,level22=common22-Math.log(common22);
function roots22(b){
 let f=x=>Math.exp(x)-x;
 return [-1,1].map(sign=>{let lo=0,hi=2;for(let j=0;j<62;j++){const mid=(lo+hi)/2;if(f(sign*mid)<b)lo=mid;else hi=mid}return sign*hi})
}
liveLabs.level22={
 label:['移动水平线，吸附到公共点','Move level, snap to the shared point'],key:'b',min:1.025,max:1.42,step:.001,value:level22,
 snap:b=>Math.abs(b-level22)<.004?level22:b,
 read:b=>b===level22?L('3 个交点 · 两段等长','3 points · equal spacing'):L('4 个交点','4 points'),
 paint(f,b){
  plotStrokes(f,'f exp(x)-x -1.53 1.26 b;f x-ln(x) .04 2.8 p');
  const [u,v]=roots22(b),m=Math.exp(u),n=Math.exp(v);f.line(-1.4,b,2.8,b,sea,2);
  f.dot(u,b,'ln c',royal,'nw');f.dot(n,b,'eᵈ',violetInk,'se');
  if(b===level22){
    f.dot(v,b,'c = d',sea,'n');
    plotStrokes(f,'u -.6397063845 1.167153653 -.6397063845 .84 s;u .527447268 1.167153653 .527447268 .84 s;u 1.69460092 1.167153653 1.69460092 .84 s;w -.6397063845 .527447268 .84 [] b;w .527447268 1.69460092 .84 [] p;a -.056 .84 b b s;a 1.111 .84 b p s')
  }else{f.dot(v,b,'d',royal,'ne');f.dot(m,b,'c',violetInk,'sw')}
 }
};


function box23(t){
 const point=x=>[x,x*x+.25];
 const b=point(t),a=point(Math.SQRT2-t),c=point(-Math.SQRT1_2-t),d=a.map((v,i)=>v+c[i]-b[i]);
 const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 return {a,b,c,d,length:2*(length(a,b)+length(b,c))}
}
liveLabs.box23={
 label:['移动直角顶点 B','Move corner B'],key:'t',min:-.31,max:.707,step:.0005,value:0,
 read:t=>'L = '+pretty(box23(t).length,5)+'  >  3√3 ≈ 5.19615',
 paint(f,t){
  const {a,b,c,d}=box23(t);
  f.curve(x=>x*x+.25,-1.94,1.94,royal,2.6);
  f.region([a,b,c,d],sea,2.25,sea+'1a');
  f.line(...a,...b,berry,2.8);f.line(...c,...b,violetInk,2.8);
  for(let [x,l,loc,col] of [[a,'A','ne',berry],[b,'B','se',indigoInk],[c,'C','w',violetInk],[d,'D','n',sea]])f.dot(...x,l,col,loc)
 }
};


function permutations24(a){return a.length?a.flatMap((k,i)=>permutations24(a.filter(n=>n!==k)).map(b=>[k,...b])):[[]]}
const rounds24=permutations24([2,4,6,8]);
function cardScore24(b){return b.reduce((n,v,i)=>n+(2*i+1>v),0)}
function flip24(b){return [0,3,2,1].map(i=>10-b[i])}
specialChalk.card24=(f,t,k,step)=>{
 const b=rounds24[+k-1],c=flip24(b),stage=+step;
 const row=(arr,y,ink,color=false)=>{
   const str=arr.map((v,i)=>v+(!color?'':2*i+1>v?':g':':r')).join(' ');
   plotStrokes(f,`cells ${ink} 2 1 ${y} ${str}`)
 };
 const score=(a,y)=>boundedLabel(cardScore24(a)+' / 3',f.X(6),f.Y(y),f.ux*1.45,sea,f.small?13:16,'center',660);
 g.globalAlpha*=t;
 plotStrokes(f,'t .8 5 甲|A b;t .8 4 乙|B p');
 row([1,3,5,7],5,'b');row(b,4,'p',stage>0);
 if(stage>0){score(b,4);plotStrokes(f,'u 2.5 3.5 2.5 5.5 s')}
 if(stage>1){
   plotStrokes(f,'t .8 2 甲|A b;t .8 1 乙′|B′ p;u 2.5 .54 2.5 2.5 s;v 3 3.58 5 2.41 p;v 5 3.58 3 2.41 p;v 4 3.58 4 2.41 s');
   row([1,3,5,7],2,'b');row(c,1,'p',true);score(c,1)
 }
 if(stage>2)plotStrokes(f,`t 6 2.5 ${cardScore24(b)}+${cardScore24(c)}=3 k 14 1.8`)
};
liveLabs.card24={
 label:['逐个配对检验','Check all matchings'],key:'№',min:1,max:24,step:1,value:14,
 read:n=>L('原得分 + 配对得分 = ','Paired scores  ')+cardScore24(rounds24[n-1])+' + '+cardScore24(flip24(rounds24[n-1]))+' = 3',
 paint:(f,n)=>specialChalk.card24(f,1,n,3)
};
liveLabs.bound24={
 label:['调节三次项系数','Vary the cubic coefficient'],key:'b',min:-1.3,max:.26,step:.005,value:-2/3,
 snap:b=>Math.abs(b+2/3)<.013?-2/3:b,
 read:b=>b>=-2/3?L('满足右侧严格大于 −2','Above −2 throughout the right half'):L('右侧附近出现反例','Counterexample just to the right'),
 paint(f,b){
   const h=x=>Math.log(x/(2-x))-2*x+b*(x-1)**3;
   plotStrokes(f,'u 0 -2 2 -2 s;d 1 -2 (1,−2) k nw');
   f.curve(h,.012,1.988,royal,2.6);
   if(b<-2/3){const z=1+Math.sqrt(1+2/(3*b));f.curve(h,1,z,berry,3.4);f.dot(z,h(z),pretty(h(z),6),berry,'s')}
   else f.curve(h,1,1.94,sea,3.1)
 }
};
liveLabs.ell24={
 label:['移动椭圆上的 B','Slide B along the ellipse'],key:'θ',min:-PI,max:PI,step:.01,value:-PI/2,
 snap:v=>[-PI/2,-5*PI/6].find(x=>abs(x-v)<.04)??v,
 read:v=>'S = '+pretty(abs(3*(3*Math.sin(v)-3)+1.5*Math.sqrt(12)*Math.cos(v))/2,4),
 paint(f,v){
   const b=[Math.sqrt(12)*Math.cos(v),3*Math.sin(v)];
   plotStrokes(f,'e 0 0 sqrt(12) 3 b;d 0 3 A k n;d 3 1.5 P p e;F 3-x/2 -1.9 4 p;F -3-x/2 -4 2 g;d 0 -3 B₁ g s;d -3 -1.5 B₂ g sw');
   f.region([[0,3],[3,1.5],b],berry,2.25,berry+'1e');
   if(abs(v+PI/2)>.001&&abs(v+5*PI/6)>.001)f.dot(...b,'B',berry,'n')
 }
};
function pairs24(m){
 const out=[];
 for(let r=0;r<=m;r++)for(let s=r;s<=m;s++)out.push([4*r+1,4*s+2]);
 for(let r=0;r<=m;r++)for(let s=r+2;s<=m;s++)out.push([4*r+2,4*s+1]);
 return out
}
function grouping24(m,i,j){
 const groups=[],block=(l,r)=>{for(let h=l;h<=r;h+=4)groups.push([h,h+1,h+2,h+3])};
 if(i%4===1){block(1,i-1);block(i+1,j-1);block(j+1,4*m+2)}
 else{
   const n=(j-i+1)/4;
   block(1,i-2);
   for(let r=0;r<n;r++){
     const h=i-1+r+(r===1?n:0);groups.push([h,h+n,h+2*n,h+3*n])
   }
   block(j+2,4*m+2)
 }
 return groups
}
function paintGroup24(f,t,m,i,j,mode='sorted'){
  const groups=grouping24(m,i,j),colors=['b','g','p','a','y','k','s','r'];
  const list=Array.from({length:4*m+2},(_,h)=>h+1);
  const label=x=>(x===i||x===j?'×'+x+':r':x+':'+colors[groups.findIndex(a=>a.includes(x))]);
  let size=4*m+2>16?6:Math.ceil((4*m+2)/2);
  const cols=4*m+2>16?3:2;
  for(let row=0;row<cols;row++){
    const chunk=list.slice(row*size,(row+1)*size);
    plotStrokes(f,`cells k ${4.5-(chunk.length-1)/2} 1 ${7.1-row} ${chunk.map(label).join(' ')}`,t)
  }
  if(mode==='top')return;
  for(let [idx,group] of groups.entries()){
   const col=colors[idx],y=(cols===3?3.88:4.56)-idx*(cols===3?.97:1.16);
   plotStrokes(f,`cells ${col} 2 1.23 ${y} ${group.join(' ')};t 7.04 ${y} d=${group[1]-group[0]} ${col} 14 2.3`,t)
  }
}
specialChalk.group24=(f,t,m,i,j,mode)=>paintGroup24(f,t,+m,+i,+j,mode);
specialChalk.count24=(f,t,kind)=>{
 const m=4;
 for(let r=0;r<=m;r++)for(let s=0;s<=m;s++){
   const ok=r<=s||r>=s+2,first=r<=s;
   const c=first?royal:r===s+1?'#a2afc2':+kind>1?sea:'#a2afc2';
   const x=f.X(r+1),y=f.Y(5-s),size=.8*Math.min(f.ux,f.uy);
   const lbl=first?'Ⅰ':ok&&+kind>1?'Ⅱ':'·';
   g.save();g.globalAlpha*=t;
   rounded(x-size/2,y-size/2,size,size,4,c+'19',c+'a2');
   boundedLabel(lbl,x,y,size*.68,c,14,'center',600);g.restore()
 }
 for(let z=0;z<5;z++){f.at(z+1,5.29,''+(4*z+1),indigoInk,'n');f.at(.68,5-z,''+(4*z+2),indigoInk,'w')}
};
liveLabs.group24={
 label:['枚举构造（m = 4）','Browse constructions (m = 4)'],key:'№',min:1,max:21,step:1,value:17,
 read:s=>L('删去下标 ','Remove indices ')+pairs24(4)[s-1].join(' , '),
 paint:(f,s)=>paintGroup24(f,1,4,...pairs24(4)[s-1])
};


function hits25(r){
 let pts=[];
 for(const [i,d] of [1,3].entries()){
   if(d>r)continue;
   const a=Math.sqrt(Math.max(0,r*r-d*d));
   for(const h of a===0?[0]:[-a,a])pts.push([-d*Math.sqrt(3)/2+h/2,-2+d/2+Math.sqrt(3)*h/2,i])
 }
 return pts
}
liveLabs.hit25={
 label:['调整圆半径','Change the radius'],key:'r',min:.3,max:4.2,step:.05,value:2,
 read:r=>L('符合条件的点  ','Qualifying points  ')+hits25(r).length,
 paint(f,r){
   plotStrokes(f,'f sqrt(3)*x+2 -5.2 1.28 k;F sqrt(3)*x -4.2 2.38 g;F sqrt(3)*x+4 -6 .4 p;d 0 -2 C b se');
   f.circle(0,-2,r,r,royal,2.6);
   for(let [x,y,i] of hits25(r))f.dot(x,y,'',i?violetInk:sea)
 }
};
function focal25(m){
 const p=[1,-1].map(s=>{let y=3*(m+s*Math.sqrt(1+m*m));return [1.5+m*y,y]});
 const a=p[0],b=p[1],e=[-1.5,3*m],d=[-1.5,a[1]];
 return {a,b,e,d,f:[1.5,0]}
}
liveLabs.focal25={
 label:['旋转焦点弦','Rotate the focal chord'],key:'m',min:-.7,max:.7,step:.01,value:0,
 read:m=>{let {a,b,e}=focal25(m),len=p=>Math.hypot(p[0]-e[0],p[1]-e[1]);return 'AB = '+pretty(6*(1+m*m),3)+'  ·  AE × BE = '+pretty(len(a)*len(b),4)},
 paint(f,m){
  const {a,b,e,d,f:h}=focal25(m);
  plotStrokes(f,'p x^2/6 x -6.75 6.75 b;u -1.5 -7 -1.5 7 k');
  f.region([a,b,e],sea,1.9,sea+'12');f.line(...a,...d,violetInk,2.4,dashGap);f.line(...e,...h,berry,2.6);
  for(let [pt,l,c,loc] of [[a,'A',sea,'n'],[b,'B',sea,'s'],[h,'F',indigoInk,'se'],[d,'D',violetInk,'w'],[e,'E',berry,'w']])f.dot(...pt,l,c,loc)
 }
};
function max25(t){
 let fn=x=>5*Math.cos(x)-Math.cos(5*x+t),mx=-7,best;
 for(let j=-4;j<=4;j++)for(let x of [(TAU*j-t)/4,(TAU*j+PI-t)/6]){
   if(x< -PI||x>PI)continue;const y=fn(x);
   if(y>mx){mx=y;best=x}
 }
 return {fn,mx,best}
}
liveLabs.wave25={
 label:['改变五倍角的相位','Change the phase of the fifth harmonic'],key:'t',min:-PI,max:PI,step:.01,value:0,
 read:t=>L('全局最大值 ','Global maximum ')+pretty(max25(t).mx,5)+'   ≥  3√3',
 paint(f,t){
  const {fn,mx,best}=max25(t);
  f.curve(fn,-PI,PI,royal,2.7);f.line(-PI,3*Math.sqrt(3),PI,3*Math.sqrt(3),sea,2.1,dashGap);
  f.dot(best,mx,L('峰值','Peak'),berry,'n');f.at(-2.56,3*Math.sqrt(3),'3√3',sea,'s')
 }
};
function far25(s){
 const q=[3*Math.sqrt(1-s*s),s],l=Math.hypot(q[0],q[1]+4),a=3*Math.SQRT2/l;
 return {q,l,p:[-a*q[0],-4-a*(q[1]+4)]}
}
liveLabs.far25={
 label:['移动椭圆上的 Q','Move Q on the ellipse'],key:'y',min:-.98,max:.98,step:.005,value:.5,
 read:y=>'PQ ≈ '+pretty(far25(y).l+3*Math.SQRT2,5)+'  ≤ 3√2 + 3√3',
 paint(f,y){
  const {q,p}=far25(y);
  plotStrokes(f,'e 0 0 3 1 b;e 0 -4 3*sqrt(2) 3*sqrt(2) p;d 0 -4 H p w;o 0 -4+3*sqrt(2) - p;o 0 -4-3*sqrt(2) - p');
  f.line(...q,...p,sea,3);f.dot(...q,'Q',royal,'ne');f.dot(...p,'P',violetInk,'sw')
 }
};


function windowCos25(a){
 const t=5*PI/6,l=a-t,r=a+t,m=Math.abs(a)>=PI-t?(a<0?-PI:PI):a<0?l:r;
 return {l,r,m}
}
liveLabs.window25={
 label:['滑动长度为 5π/3 的区间','Slide a window of length 5π/3'],key:'a',min:-PI,max:PI,step:.01,value:0,
 read:a=>L('区间内最小值 ','Window minimum ')+pretty(Math.cos(windowCos25(a).m),4)+'  ≤  −√3/2',
 paint(f,a){
  const {l,r,m}=windowCos25(a);f.band(l,r,royal);f.curve(Math.cos,-6.45,6.45,royal,2.7);
  f.line(-6.35,-Math.sqrt(3)/2,6.35,-Math.sqrt(3)/2,sea,2.3,dashGap);
  f.line(l,1.24,r,1.24,violetInk,3.3);f.dot(l,1.24,'a−θ',violetInk,'n');f.dot(r,1.24,'a+θ',violetInk,'n');
  f.line(m,1.24,m,Math.cos(m),berry,1.7,dashGap);f.dot(m,Math.cos(m),'y',berry,'s')
 }
};
