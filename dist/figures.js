'use strict';
// Answer diagrams live in a separate view. Entering/leaving them never edits an experiment.
const answerScenes={};
const royal='#275fea',berry='#da5432',sea='#009377',violetInk='#8754de',indigoInk='#233c65';
const dashGap=[6,5];
function diagramFrame(x0,x1,y0,y1,equal=false,xName='x',yName='y',ticks=true,story=false){
  const small=W<575||H<475,margin=small?24:Math.min(84,W*.075);
  const T=story?walkBounds[0]:mobile()?78:94,B=story?walkBounds[1]:H-(small?78:104);
  const L=margin,R=W-margin;
  let ux=(R-L)/(x1-x0),uy=Math.max(28,B-T)/(y1-y0);
  if(equal)ux=uy=Math.min(ux,uy);
  const v=S.figureView||{x:0,y:0,z:1};
  ux*=v.z;uy*=v.z;
  const cx=(L+R)/2-ux*(x1+x0)/2+v.x,cy=(T+B)/2+uy*(y0+y1)/2+v.y;
  const X=x=>cx+x*ux,Y=y=>cy-y*uy,p=(x,y)=>[X(x),Y(y)];
  G={x:X,y:Y,u:ux,cx,cy,X:q=>(q-cx)/ux,Y:q=>(cy-q)/uy,left:-cx/ux,right:(W-cx)/ux,bottom:(cy-H)/uy,top:cy/uy};
  let rect={l:margin*.55,r:W-margin*.55,t:T-12,b:B+17};
  const xAxis=clamp(cy,T,B),yAxis=clamp(cx,L,R);
  const xt=nice((small?54:78)/ux),yt=nice((small?35:54)/uy);
  if(prefs.grid&&ticks){
    for(let i=Math.ceil(G.X(rect.l)/xt);i<=Math.floor(G.X(rect.r)/xt);i++){
      const z=i*xt,x=X(z);path(x,rect.t,x,rect.b,'#e6eef8',1);
      if(abs(x-yAxis)>14&&x<rect.r-9)boundedLabel(pretty(z,4),x,xAxis+(xAxis>B-7?-12:14),45,'#667f9d',small?10:12,'center')
    }
    for(let i=Math.ceil(G.Y(rect.b)/yt);i<=Math.floor(G.Y(rect.t)/yt);i++){
      const z=i*yt,y=Y(z);path(rect.l,y,rect.r,y,'#e6eef8',1);
      if(abs(y-xAxis)>11&&y>rect.t+13)boundedLabel(pretty(z,4),yAxis+(yAxis<L+34?8:-8),y,44,'#667f9d',small?10:12,yAxis<L+34?'left':'right')
    }
  }
  if(ticks){
    studyArrow([rect.l,xAxis],[rect.r,xAxis],'#8093ad',1.4,7);
    studyArrow([yAxis,rect.b],[yAxis,rect.t],'#8093ad',1.4,7);
    boundedLabel(xName,rect.r-4,xAxis-14,64,'#496487',small?12:14,'right',600);
    boundedLabel(yName,yAxis+10,rect.t+6,90,'#496487',small?12:14,'left',600)
  }
  const line=(x,y,u,v,c=indigoInk,w=2,dash=[])=>path(X(x),Y(y),X(u),Y(v),c,w,dash);
  const textAt=(x,y,s,c=indigoInk,loc='n')=>{
    if(X(x)>rect.l-8&&X(x)<rect.r+8&&Y(y)>rect.t-8&&Y(y)<rect.b+8)chip(X(x),Y(y),s,c,loc,true)
  };
  const dot=(x,y,s='',c=royal,loc='ne',open=false)=>{
    if(!finite(x+y)||X(x)<rect.l-6||X(x)>rect.r+6||Y(y)<rect.t-6||Y(y)>rect.b+6)return;
    circ(X(x),Y(y),small?4.6:5.7,open?'white':c,open?c:'white',2.25);
    if(s)textAt(x,y,s,c,loc)
  };
  const param=(fn,a,b,c=royal,w=3,dash=[],n=500)=>{
    let points=[];for(let i=0;i<=n;i++){let v=fn(a+(b-a)*i/n);points.push(v&&p(...v))}
    poly(points,c,w,null,dash)
  };
  const curve=(fn,a=x0,b=x1,c=royal,w=3,dash=[],count=550)=>param(x=>[x,fn(x)],a,b,c,w,dash,count);
  const area=(fn,a,b,c=royal,base=()=>0)=>{let v=[],z=[];for(let i=0;i<=350;i++){
    let x=a+(b-a)*i/350;v.push(p(x,fn(x)));z.push(p(x,base(x)))
  }poly([...v,...z.reverse()],null,0,c+'2d')};
  const signedArea=(fn,a,b,reverse=false)=>{
    for(const sign of [1,-1])area(x=>sign*Math.max(0,sign*fn(x)),a,b,(reverse?-sign:sign)>0?royal:berry);
    curve(fn,Math.min(a,b),Math.max(a,b),royal,3);
    for(const x of [a,b])line(x,0,x,fn(x),indigoInk,1.45,dashGap)
  };
  const region=(list,c=royal,w=2,fill=c+'23',dash=[])=>poly([...list,list[0]].map(v=>p(...v)),c,w,fill,dash);
  const circle=(h,k,a,b=a,c=royal,w=2.8,dash=[])=>param(t=>[h+a*Math.cos(t),k+b*Math.sin(t)],0,TAU,c,w,dash);
  const vector=(x,y,u,v,c=sea,w=2.5)=>studyArrow(p(x,y),p(u,v),c,w,9);
  const band=(a,b,c=royal)=>{g.fillStyle=c+'10';g.fillRect(X(a),rect.t,X(b)-X(a),rect.b-rect.t);for(let x of [a,b])path(X(x),rect.t,X(x),rect.b,c+'8a',1.3,dashGap)};
  g.save();g.beginPath();if(story)g.rect(0,T-36,W,B-T+72);else g.rect(rect.l-7,rect.t-8,rect.r-rect.l+14,rect.b-rect.t+15);g.clip();
  return {p,X,Y,line,curve,area,signedArea,region,circle,dot,vector,param,band,at:textAt,ux,uy,small,rect,done:()=>g.restore()}
}
function scene(q,range,make,config={}){
  answerScenes[q]=k=>{
    const plot=diagramFrame(...(typeof range==='function'?range(k):range));
    try{make(plot,k)}finally{plot.done()}
  }
}
function drawAnswer(){
  const q=currentQuestion(),a=solutionInfo(q),s=S.figurePage,small=W<560;
  G=null;handles=[];occupied=[[0,0,W,mobile()?73:91],[0,H-(small?62:84),W,H]];
  const toolbarItems=tool('leaveFigure','arrow-left',L('返回探索','Back'))+rule+
    tool('zoom:1','plus',L('放大','Zoom in'))+tool('zoom:-1','minus',L('缩小','Zoom out'))+
    homeTool()+tool('solution','book-open',L('看推导','Steps'));
  setToolbar(toolbar(toolbarItems));
  const fn=answerScenes[q.id];if(!fn)throw Error('Missing answer diagram '+q.id);
  fn(s);
  const left=small?11:Math.max(20,W*.055),width=W-left*2,y=H-(small?56:77),height=small?44:57;
  rounded(left,y,width,height,12,'#f3f8ff','#d4e4ff');
  const letter=answerLetter(q);
  let answer=letter&&letter!==a.short?letter+'   ·   '+a.short:a.short;
  let prefix=L('答案','Answer');
  if(a.labels.length>1)prefix=a.labels[s];
  const tx=left+(small?12:20),sz=small?12:15;
  const n=clamp(prefix.length*(small?9:12),small?44:66,width*.33);
  boundedLabel(prefix,tx,y+height/2,n+5,sea,sz,'left',650);
  boundedLabel(answer,left+width-(small?11:20),y+height/2,width-n-(small?40:57),royal,small?14:18,'right',650);
  $('coord').textContent='';setCursor('grab')
}
function zoomAnswer(mult,x=W/2,y=H/2){
  const v=S.figureView,k=clamp(v.z*mult,.52,20)/v.z;
  v.x=(v.x-(x-W/2))*k+x-W/2;v.y=(v.y-(y-H/2))*k+y-H/2;v.z*=k;requestDraw()
}
const f5=x=>5*Math.cos(x)-Math.cos(5*x);
scene('h24-7',[-.38,6.65,-2.38,2.38],({curve,band,dot,small})=>{
  const a=Math.sin,b=x=>2*Math.sin(3*x-PI/6);
  band(0,TAU);curve(a,-.38,6.65);curve(b,-.38,6.65,berry);
  cache.answerHits??=roots(x=>a(x)-b(x),0,TAU,800);
  cache.answerHits.forEach((x,i)=>dot(x,a(x),String(i+1),sea,i%2?'s':'n'))
});
scene('h25-19（1）',[-.09,.89,3.82,5.42],({curve,band,dot,line})=>{
  const m=3*Math.sqrt(3);band(0,PI/4);curve(f5,-.1,.9);line(-.05,m,.87,m,sea,2.2);
  line(PI/6,3.82,PI/6,m,indigoInk,1.4,dashGap);
  dot(0,4,'(0, 4)');dot(PI/4,f5(PI/4),'π/4');dot(PI/6,m,'(π/6, 3√3)',sea,'sw')
});
scene('h25-19（3）',[-1.66,1.66,-.34,6.6],({curve,line,dot},k)=>{
  const m=3*Math.sqrt(3);curve(x=>5*Math.cos(x)-Math.cos(5*x+k*PI),-1.8,1.8);
  line(-1.8,m,1.8,m,sea,2.4,dashGap);
  if(k)dot(0,6,'6 > 3√3',berry,'se');
  else for(let x of [-PI/6,PI/6])dot(x,m,x<0?'−π/6':'π/6',sea,x<0?'nw':'ne')
});
scene('h24-3',[-.55,4.45,-2.8,5.5,true],({curve,vector,dot,at,region})=>{
  curve(x=>(x-2)**2,-.4,4.4);vector(0,0,2,2,sea);vector(0,0,2,-2,berry);
  dot(2,0,'x = 2',royal,'se');at(2,2,'(2, 2)',sea);at(2,-2,'(2, −2)',berry,'e')
});
scene('h24-6',[-2.5,1.34,-2.6,4],({dot,curve,line},k)=>{
  const a=[-1,-.5,0][k];
  curve(x=>-x*x-2*a*x-a,-2.6,0);curve(x=>Math.exp(x)+Math.log1p(x),0,1.35,berry);
  line(0,-a,0,1,sea,2,dashGap);
  dot(0,-a,'',royal,'w',true);dot(0,1,'(0, 1)',berry,'nw');
  if(k!==0)dot(0,-a,'−a = '+(-a),royal,'se',true)
});
scene('h24-12',[-8.2,8.2,-6.6,6.6,true],({region,param,dot,line,at})=>{
  for(let sign of [-1,1])param(y=>[sign*4*Math.sqrt(1+y*y/20),y],-8,8);
  line(6,-7,6,7,berry,2.3);region([[-6,0],[6,0],[6,5]],sea);
  dot(-6,0,'F₁',indigoInk,'sw');dot(6,0,'F₂',indigoInk,'e');dot(6,5,'A',berry);dot(6,-5,'B',berry);
  at(0,2.5,'13',sea);at(0,0,'12',sea,'s');at(6,2.5,'5',sea,'e')
});
scene('h24-13',[-1.25,1.35,-1.48,3.52],({curve,line,dot})=>{
  curve(x=>Math.exp(x)+x);curve(x=>Math.log1p(x)+Math.LN2,-.999,1.4,berry);
  line(-1.25,-1.5,1.3,3.6,sea,2.3,dashGap);
  dot(-.5,0,'(−1/2, 0)',berry,'se');dot(0,1,'(0, 1)',royal,'nw')
});
scene('h24-16（1）',[-4.2,4.2,-3.65,3.65,true],({circle,line,dot,at})=>{
  const a=Math.sqrt(12);circle(0,0,a,3);line(0,3,3,1.5,berry);
  line(0,0,a,0,sea,3);dot(0,3,'A (0, 3)',berry,'sw');dot(3,1.5,'P (3, 1.5)',berry,'se');
  dot(a/2,0,'F',sea,'s');dot(a,0,'a',sea,'s')
});
scene('h24-16（2）',[-4.6,4.6,-4,4,true],({region,circle,curve,dot,line},k)=>{
  circle(0,0,Math.sqrt(12),3);curve(x=>-3-x/2,-4.5,4.5,violetInk,1.9,dashGap);
  for(let i=0;i<2;i++)if(!k||k===i+1){
    const col=i?berry:sea,x=i?0:-3,y=-3-x/2;
    region([[0,3],[3,1.5],[x,y]],col,1.8,col+'1b');
    curve(t=>i?1.5*t-3:t/2,-4.6,4.6,col,2.5);
    dot(x,y,i?'B₂ (0, −3)':'B₁ (−3, −1.5)',col,i?'e':'nw')
  }
  line(0,3,3,1.5,indigoInk,2.5);dot(0,3,'A',indigoInk,'w');dot(3,1.5,'P',indigoInk,'se')
});
scene('h23-2',[-1.25,1.25,-1.32,.92,true,'Re','Im'],({vector,line,dot})=>{
  vector(0,.5,0,-.5,royal);vector(.18,0,.18,-1,sea);line(0,-1,.18,-1,sea,1,dashGap);
  dot(0,-.5,'z = −i/2',royal,'w');dot(0,.5,'z̄ = i/2',violetInk,'e');dot(0,-1,'−i',sea,'se')
});
scene('h23-4',[-.6,2.05,-.15,2.3],({band,curve,dot,line},k)=>{
  const a=[2,3,1][k];band(0,1);curve(x=>2**(x*(x-a)));
  line(a/2,-.15,a/2,2.3,berry,1.8,dashGap);dot(a/2,2**(-a*a/4),'a/2 = '+a/2,k===2?berry:sea,'ne')
});
scene('h23-5',[-2.45,2.45,-1.55,1.55,true],({circle,dot,line})=>{
  const a=2/Math.sqrt(3);
  circle(0,0,a,1);circle(0,0,2,1,sea,2.4,dashGap);
  for(let sign of [-1,1]){
    dot(sign*a/2,0,sign>0?'c₁ = 1/√3':'',royal,'sw');dot(sign*Math.sqrt(3),0,sign>0?'c₂ = √3':'',sea,'ne')
  }
});
scene('h23-6',[-1.2,5,-3,3,true],({circle,line,curve,dot,region})=>{
  circle(2,0,Math.sqrt(5));line(0,-2,2,0,sea,1.7,dashGap);
  for(const m of [-4+Math.sqrt(15),-4-Math.sqrt(15)]){
    let x=(2+2*m)/(1+m*m),y=m*x-2;
    region([[0,-2],[2,0],[x,y]],berry,1.5,berry+'12');line(0,-2,1.55*x,-2+(y+2)*1.55,berry,2.6);
    dot(x,y,x>0?'T₁':'T₂',berry,x>0?'e':'nw')
  }
  dot(0,-2,'P',violetInk,'sw');dot(2,0,'O',indigoInk)
});
scene('h23-15',[-.42,6.7,-2.38,.6],({band,curve,dot},k)=>{
  let b=[2,2.5,3][k];band(0,TAU);curve(x=>Math.cos(b*x)-1);
  for(let i=0;i<=Math.floor(b);i++)dot(TAU*i/b,0,''+(i+1),i===3?berry:sea,'n')
});
scene('h23-19（1）',[-3.7,2.25,-4,5.5],({curve,dot,at},k)=>{
  const a=k?1.5:-.5,f=x=>a*(Math.exp(x)+a)-x;
  curve(f);curve(x=>a*Math.exp(x)-1,-3.7,2.25,berry,2.3);
  if(k){let x=-Math.log(a);dot(x,f(x),'x₀ = −ln a',royal,'nw');dot(x,0,'f′ = 0',berry,'se')}
  else at(-2,-1.1,'f′ < 0',berry,'s')
});
scene('h23-19（2）',[-1.8,2.25,.22,2.85],({line,curve,dot,at})=>{
  const a=Math.SQRT1_2,x=Math.LN2/2,c=1.5-Math.LN2;curve(u=>a*(Math.exp(u)+a)-u);
  line(-1.8,c,2.3,c,berry);line(x,c,x,c+x,sea,4);dot(x,c+x,'',royal);dot(x,c,'',berry);at(x,c+x/2,'Δ = ln 2 / 2',sea,'e')
});


scene('h26-4',[.18,1.85,-5.8,14],({curve,line,dot,at,region})=>{
  curve(x=>5*x+8*Math.log(x),.12,1.95);line(.15,13*.15-8,1.9,13*1.9-8,sea,2.3);
  region([[1,5],[1.2,5],[1.2,7.6]],sea);dot(1,5,'(1, 5)',royal,'nw');at(1.2,6.3,'2.6',sea,'e');at(1.1,5,'0.2',sea,'s')
});
scene('h26-5',[-1.5,6.75,-1.5,9.6,true],({param,curve,region,dot})=>{
  param(y=>[y*y/16,y],-6,11);curve(x=>x*x/2,-4,5,berry);region([[0,0],[4,0],[0,.5]],violetInk);
  dot(4,8,'(4, 8)',sea,'nw');dot(4,0,'F₁ (4, 0)',violetInk,'se');dot(0,.5,'F₂ (0, ½)',violetInk,'nw')
});
scene('h26-6',[-3.4,4.5,-.5,1.35],({line,curve,dot})=>{
  curve(x=>(x+2)/(Math.exp(x)+1));line(-3.4,1,4.5,1,berry);dot(0,1,'(0, 1)',sea,'n')
});
scene('h26-9',k=>[[ -2,4.6,-3.45,3.45,true,'Re','Im'],[-1.5,5.5,-1,4.5,true,'Re','Im'],[-4,8,-1,14,true,'Re','Im'],[-1.5,7,-1.5,3.8,true,'Re','Im']][k],({line,dot,vector,at,region},k)=>{
  vector(0,0,3,2,royal);dot(3,2,'z',royal);
  if(k===0){line(3,2,3,-2,sea,1.4,dashGap);vector(0,0,3,-2,sea);dot(3,-2,'3 − 2i',sea,'sw')}
  if(k===1){region([[0,0],[3,0],[3,2]],sea);at(1.5,1,'√13 ≠ 5',sea,'nw')}
  if(k===2){vector(0,0,5,12,sea);dot(5,12,'5 + 12i',sea,'nw')}
  if(k===3){vector(0,0,6,2,violetInk);vector(0,0,3,1,berry);dot(6,2,'z + 3',violetInk,'ne');dot(3,1,'z − i',berry,'se');dot(2,0,'2',sea,'s')}
});
scene('h26-11',[-2.35,2.35,-1.5,3.25,true],({circle,curve,line,dot,at},k)=>{
  const s=Math.sqrt(3),col=[royal,sea,violetInk],a=[[-1,0],[1,0],[0,s]];
  a.forEach(([x,y],i)=>{circle(x,y,1,1,col[i]);dot(x,y,'O'+(i+1),col[i])});
  if(k===0){
    for(let [m,c] of [[0,s/2],[s,0],[-s,0]]){
      curve(x=>m*x+c,-2.34,2.34,berry,1.7,dashGap);
      for(let r of chordData(m,c))line(...r.u,...r.v,berry,3.5)
    }
  }else if(k===3){
    for(const m of [s,-s,Math.sqrt(171)/5,-Math.sqrt(171)/5]){
      const col=abs(m)<2?berry:sea;
      curve(x=>m*x,-2.34,2.34,col,1.7,dashGap);
      for(let r of chordData(m,0))line(...r.u,...r.v,col,3)
    }
  }else{
    const m=k===1?Math.sqrt(17)/2:1/s,c=k===1?0:1/s;
    curve(x=>m*x+c,-2.34,2.34,berry,2.1);
    for(let [i,r] of chordData(m,c).entries()){
      line(r.x,r.y,...r.foot,col[i],1.5,dashGap);
      if(r.length)line(...r.u,...r.v,berry,5);
      else dot(...r.foot,L('相切','Tangent'),berry,'n')
    }
    if(k===1)at(.82,1.7,'k = √17/2',berry,'e')
  }
});
scene('h26-13',[-2.81,2.81,-2.48,2.58],({band,curve,dot,line},k)=>{
  band(0,PI/2);curve(x=>-2*Math.cos((2-k)*x),-2.81,2.81,violetInk,1.8,dashGap);curve(x=>-2*Math.cos((k+1)*x));curve(x=>-2*Math.cos((k+1)*x),0,PI/2,sea,4);dot(0,-2,'(0, −2)',royal,'w');line(2*PI/3,0,2*PI/3,1,berry,1.8,dashGap);dot(2*PI/3,1,'(2π/3, 1)',berry,'n')
});
scene('h20a-22（1）',[-1.44,1.44,-1.44,1.44,true],({circle,dot,line,param,at})=>{
  circle(0,0,1);const x=.5,y=Math.sqrt(3)/2;
  line(0,0,x,y,berry,2.5);dot(x,y,'P',berry);at(x/2,y/2,'1',berry,'w');
  param(t=>[.24*Math.cos(t),.24*Math.sin(t)],0,PI/3,sea,1.7,[],35);at(.3,.13,'t',sea,'e')
});
scene('h20a-22（2）',[-.16,1.17,-.16,1.18,true],({param,curve,dot,line})=>{
  param(t=>[Math.cos(t)**4,Math.sin(t)**4],0,PI/2);curve(x=>x/4+3/16,-.16,1.17,berry);
  line(0,.25,.25,.25,sea,1.2,dashGap);line(.25,0,.25,.25,sea,1.2,dashGap);dot(.25,.25,'P (¼, ¼)',sea,'ne')
});
for(const [id,second] of [['h20b-22（1）',false],['h20b-22（2）',true]]){
  scene(id,second?[-.72,4.85,-2.15,4.4,true]:[-5.5,5.5,-4.4,5.1,true],({line,circle,param,dot})=>{
    line(0,4,4,0,royal,3.1);
    dot(0,4,'(0, 4)',royal);dot(4,0,'(4, 0)',royal,'sw');
    for(let s of [-1,1])param(y=>[s*Math.sqrt(4+y*y),y],-5,6,berry);
    if(second){
      circle(1.7,0,1.7,1.7,sea);line(0,0,1.7,0,violetInk);line(1.7,0,2.5,1.5,violetInk);
      dot(0,0,'O',sea,'sw');dot(1.7,0,'C',violetInk,'s')
    }
    dot(2.5,1.5,'P (5/2, 3/2)',indigoInk,'nw')
  })
}
const stableCosLoss=x=>2*Math.sin(x/2)**2;
const ratio23=x=>(-x+2*x*x+Math.log1p(x))/(Math.expm1(x*x)+stableCosLoss(x));
const limitCases=[
  ['g25-11',[-.07,.83,-1.15,.13],x=>Math.expm1(x*Math.log(x))/(Math.log(x)*Math.log1p(-x)),-1,true],
  ['g24-11',[-.6,.6,1.8,6.65],x=>Math.expm1(Math.sin(x)*Math.log1p(6*x*x))/x**3,6],
  ['g22-11',[-1.1,1.15,.77,2.06],x=>Math.exp(Math.log1p(Math.expm1(x)/2)/Math.tan(x)),Math.sqrt(Math.E)],
  ['g26-12',[-1.4,1.4,.88,1.24],x=>(x*x/(Math.sqrt(1+x*x)+1)+stableCosLoss(x))/(x*Math.sin(x)),1]
];
for(let [id,box,f,v,right] of limitCases)scene(id,box,({curve,line,dot})=>{
  const [a,b]=box;line(a,v,b,v,sea,2,dashGap);
  for(let k of right?[1]:[-1,1]){
    const r=k<0?a:b;
    curve(f,r,.00001*k,royal);
    for(let d of [.54,.29,.14])dot(r*d,f(r*d),'',royal)
  }
  dot(0,v,'(0, '+pretty(v,4)+')',sea,'ne',true)
});
scene('g25-12',[-.12,1.1,-.09,.56],({curve,line,dot})=>{
  line(0,0,.5,0,royal,3);curve(x=>x*x,.5,1);line(.5,0,.5,.25,berry,1.9,dashGap);
  dot(.5,0,'0',royal,'sw',true);dot(.5,.25,'1/4',royal,'nw',true);dot(.5,.125,'S = 1/8',sea,'e')
});
scene('g25-13',[-1.7,2.9,-.76,4.2,true,'u','',false],({vector,at,line,dot})=>{
  const u=Math.sqrt(13);line(-1.4,0,2.6,0,'#98a8c3',1.3);
  vector(0,0,1,u,royal,3);vector(0,0,1,0,sea,4);
  line(1,u,1,0,indigoInk,1.8,dashGap);line(.83,0,.83,.17);line(.83,.17,1,.17);
  dot(0,0,'O',indigoInk,'sw');at(1,u,'∇f   ·   √14',royal,'w');at(.5,0,'1',sea,'s');at(1,u/2,'√13',indigoInk,'e')
});
scene('g25-14',k=>k?[-1.26,1.26,-6.55,2.65]:[-1.36,1.36,-.41,1.61,true],({curve,vector,dot,signedArea,line},k)=>{
  if(k){
    const f=x=>1-5*x*x+Math.cos(x)-2*x*Math.cos(1-x*x);
    signedArea(f,-1,1,true);vector(1,-.28,-1,-.28,sea)
  }else{
    const f=x=>1-x*x;curve(f,-1,1);
    for(let i=0;i<7;i++){
      let x=.9-.3*i,y=f(x),dx=-.16/Math.hypot(1,2*x);
      vector(x,y,x+dx,y-2*x*dx,sea,2.4);
      vector(x,y,x+.128*(y+Math.cos(x)),y+.128*(2*x+Math.cos(y)),violetInk,1.9)
    }
    dot(1,0,L('起点','Start'),royal,'sw');dot(-1,0,L('终点','End'),berry,'se')
  }
});
scene('g25-17',[-.16,1.18,-.12,.82],({curve,area,dot,at},k)=>{
  const f=x=>1/((1+x)*(1+(x-1)**2)),a=x=>1/(5*(1+x));
  area(f,0,1);curve(f);dot(0,.5,'1/2');dot(1,.5,'1/2');
  if(k){area(a,0,1,sea);curve(a,0,1,sea);at(.5,.09,'ln 2 / 5',sea,'s')}
});
scene('g24-1',k=>k?[-3.35,3.35,-1.8,1.8]:[-2.7,2.7,-4.4,4.4],({curve,dot,line},k)=>{
  const f=x=>k?simpson(t=>Math.exp(t*t),0,Math.sin(x),64):simpson(t=>Math.exp(Math.cos(t)),0,x,64);
  curve(f,undefined,undefined,royal,3,[],250);const v=f(1.35);
  line(-1.35,-v,1.35,v,indigoInk,1.6,dashGap);
  dot(-1.35,-v,'−'+pretty(v,3),berry,'nw');dot(1.35,v,pretty(v,3),sea,'se');dot(0,0,'O',indigoInk,'nw')
});
scene('g24-13',[0,31,-1.12,.08,false,'n',''],({line,dot,at})=>{
  line(0,-1/PI,31,-1/PI,sea,2.4,dashGap);
  for(let n=1;n<=30;n++)dot(n,n*n*Math.sin(-4/(PI*(2*n-1)**2)),'',royal);
  at(18,-1/PI,'−1/π',sea,'n')
});
scene('g24-17',k=>k?[-1.29,1.29,-.09,.52,false,'y','A(y)']:[-.29,1.36,-1.26,1.26,true],({curve,signedArea,param,region,vector,dot},k)=>{
  if(k)signedArea(y=>Math.sqrt(1+y*y)-1,-1,1);
  else{
    const h=y=>Math.sqrt(Math.max(0,1-y*y)),edge=Array.from({length:481},(_,i)=>{let y=i/240-1;return [h(y),y]});
    region([...edge,[1,1],[1,-1]],royal,2.6,royal+'3b');param(y=>[h(y),y],-1,1,royal);vector(.6,.8,1,.8,berry,3);
    dot(.6,.8,'(0.6, 0.8)',berry,'nw');dot(1,.8,'x = 1',berry,'sw')
  }
});
scene('g24-18（1）',k=>[-.23,1.88,-.75,3.37,false,k?'y':'x','z'],({curve,dot,line})=>{
  curve(x=>x**3+1-(x+1)**2+3);line(-.22,2.22,1.9,.1,berry,2.45);
  dot(1,1,'(1, 1, 1)',sea,'sw');dot(0,2,L('斜率 −1','Slope −1'),berry)
});


scene('g23-11',k=>k?[-.52,.55,.64,1.2]:[-.64,.64,-.1,.8],({curve,line,dot},k)=>{
  if(!k){
    curve(x=>-x+2*x*x+Math.log1p(x));curve(x=>Math.expm1(x*x)+stableCosLoss(x),-.64,.64,berry,2.5,dashGap);
    dot(0,0,'3x²/2',sea)
  }else{
    curve(ratio23,-.52,-.00001);curve(ratio23,.00001,.55);
    line(-.52,1,.55,1,sea,1.7,dashGap);dot(0,1,'(0, 1)',sea,'se',true)
  }
});
scene('g23-12',k=>k?[-2.21,2.21,-.55,2.4,true]:[-2.28,2.28,-.48,5.24,true],({curve,dot,at,line,region,signedArea},k)=>{
  const a=Math.sqrt(3);
  if(k){
    const f=x=>Math.sqrt(4-x*x);signedArea(f,-a,a);
    for(const s of [-1,1])region([[0,0],[s*a,0],[s*a,1]],sea,1.8,sea+'47');
    at(0,1.23,'4π/3',royal,'e');at(-a*.8,.4,'√3/2',sea,'s')
  }else{
    const h=x=>(x*Math.sqrt(Math.max(0,3-x*x))+3*Math.asin(clamp(x/a,-1,1)))/2+3*PI/4;
    curve(h,-a,a);dot(-a,0,'−√3');dot(a,3*PI/2,'√3',royal,'w');
    line(0,h(0),.48,h(0),sea);line(.48,h(0),.48,h(.48),sea);line(0,h(0),.48,h(.48),berry,3);at(.48,h(.48),'ds',berry)
  }
});
scene('g23-19（1）',k=>k?[-.19,1.22,-.15,1.25]:[.1,7.1,-.12,.92],({curve,signedArea,vector,at},k)=>{
  if(!k){
    const f=x=>1/(x*Math.sqrt(1+x*x));signedArea(f,1,6);curve(f,6,7.1,royal,2.5,dashGap);
    vector(5.6,.14,6.85,.14,berry);at(6,.14,'→ ∞',berry)
  }else signedArea(u=>1/Math.sqrt(1+u*u),0,1)
});
scene('g23-20',k=>k?[-.13,1.23,-.04,.278,false,'θ','A(θ)']:[-.3,2.29,-.28,2.22,true],({signedArea,region,line,dot},k)=>{
  if(k)signedArea(t=>Math.LN2/(2*(3*Math.cos(t)**2+Math.sin(t)**2)),0,PI/3);
  else{
    const point=(t,R)=>{let s=Math.sin(t),c=Math.cos(t),r=R/Math.sqrt(1-s*c);return [r*c,r*s]};
    const arc=R=>Array.from({length:221},(_,i)=>point(i*PI/660,R));
    region([...arc(1),...arc(Math.SQRT2).reverse()],royal,2.7,royal+'32');
    let a=point(.5,1),b=point(.5,Math.SQRT2);line(0,0,...a,indigoInk,1.3,dashGap);line(...a,...b,berry,3.4);
    dot(...a,'r₁',berry,'sw');dot(...b,'r₂ = √2 r₁',berry)
  }
});
scene('g22-13',k=>k===1?[-.18,1.22,-1.4,1.4]:[-.18,1.22,-1,6.23],({signedArea,line},k)=>{
  const f=x=>(k===0?2*x+3:k===1?2*x-1:4)/(x*x-x+1);
  signedArea(f,0,1);line(.5,k===1?-1.2:0,.5,k===1?1.2:5.5,sea,1.4,dashGap)
});
scene('g22-15',[-.17,1.24,-.16,.95,true],({region,line,dot,param,at})=>{
  const xy=t=>[Math.sin(3*t)*Math.cos(t),Math.sin(3*t)*Math.sin(t)];
  region(Array.from({length:241},(_,i)=>xy(i*PI/720)),royal,2.8,royal+'2e');
  let q=xy(PI/6);line(0,0,...q,berry,2.6);dot(...q,'r = 1',berry);
  line(0,0,.47,.47*Math.sqrt(3),sea,1.6,dashGap);
  param(t=>[.24*Math.cos(t),.24*Math.sin(t)],0,PI/3,sea,1.8);at(.18,.2,'π/3',sea,'nw')
});
scene('g26-11',[-.14,1.14,-.067,.067],({signedArea,line,at})=>{
  signedArea(x=>x*(x-1)*(x-.5),0,1);
  line(.5,-.062,.5,.062,sea,1.5,dashGap);at(.22,.022,'+1/64',royal,'n');at(.78,-.022,'−1/64',berry,'s')
});
scene('g26-14',[-1.28,1.05,-.57,4.35],({curve,line,dot})=>{
  curve(x=>1+Math.exp(2*x)-Math.exp(x));line(-1.3,-.3,1.12,2.12,berry,2.1);
  dot(0,1,'(0,1)',sea,'nw');dot(.65,1.65,'y = x + 1',berry,'se')
});
scene('g26-19',k=>k?[-1,1,-1.35,1.6,false,'h','z']:[-1.3,1.3,.28,1.31,false,'h','z'],({curve,dot,line,at},k)=>{
  let a=k?0:-2,v=2*a*a*Math.exp(a);
  curve(h=>2*(a+h)**2*Math.exp(a+h));
  curve(h=>(2*a*a-h*h)*Math.exp(a),-1.4,1.4,berry);
  line(-1.38,v,1.38,v,sea,1.8,dashGap);
  dot(0,v,k?'(0, 0, 0)':'(−2, 0, 8/e²)',sea,k?'sw':'n');
  at(k?.52:.78,2*(a+(k?.52:.78))**2*Math.exp(a+(k?.52:.78)),L('沿 x','Along x'),royal,'se');
  at(-.83,(2*a*a-.83**2)*Math.exp(a),L('沿 y','Along y'),berry,'nw')
});
answerScenes['g22-16']=()=>{
  const z=S.figureView,small=W<615;
  const span=Math.min(W*.39,Math.max(50,(H-195)*.65),237)*z.z,cy=H/2+5+z.y;
  function diagram(x,title,values,highlight){
    const s=span/3;
    boundedLabel(title,x,cy-span/2-24,span,indigoInk,15,'center',650);
    for(let i=0;i<3;i++)for(let j=0;j<3;j++){
      const l=x+(j-1.5)*s,t=cy+(i-1.5)*s,on=highlight&&i===j;
      rounded(l+2,t+2,s-4,s-4,Math.min(9,s*.19),on?'#c9f5e6':'#f0f5ff',on?'#45b797':'#d8e4fb');
      boundedLabel(String(values[3*i+j]).replace('-','−'),l+s/2,t+s/2,s-6,on?sea:indigoInk,clamp(s*.4,11,26),'center',650)
    }
  }
  const x=W/2+z.x;
  diagram(x-span*.62,'A',[-1,1,-1,-1,0,0,0,-1,0],false);
  diagram(x+span*.62,'A⁻¹',[0,-1,0,0,0,-1,-1,1,-1],true);
  studyArrow([x-span*.08,cy],[x+span*.08,cy],royal,2,8);
  boundedLabel('0 + 0 + (−1) = −1',x,cy+span/2+30,span*1.7,sea,small?15:19,'center',650)
};
