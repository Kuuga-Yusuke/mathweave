'use strict';
// A frame is a short, declarative construction. Only the app's maths parser evaluates expressions.
const chalkColours={b:royal,r:berry,g:sea,p:violetInk,k:indigoInk,y:'#b77713',s:'#7589a9',a:'#008eae',f:'#abbad1'};
const chalkNumbers=new Map(),chalkFunctions=new Map(),specialChalk={};
function chalkNum(s){
  if(finite(+s))return +s;
  if(!chalkNumbers.has(s))chalkNumbers.set(s,parseValue(s));
  return chalkNumbers.get(s)
}
function chalkFn(s){
  if(!chalkFunctions.has(s)){
    const fn=compile(s,'x').evalAt;
    chalkFunctions.set(s,x=>fn({x}))
  }
  return chalkFunctions.get(s)
}
function inkText(s){if(!s||s==='-')return '';return (s.split('|')[+english]??s.split('|')[0]).replace(/_/g,' ')}
function plotStrokes(f,source,t=1){
  const {X,Y,p,rect,ux,uy,small}=f;
  if(!source)return;
  for(let cmd of source.split(';')){
    if(!cmd.trim())continue;
    const [op,...a]=cmd.trim().split(/\s+/);
    const n=i=>chalkNum(a[i]),nums=(i=0)=>a.slice(i).map(chalkNum);
    const col=(i,fallback='b')=>chalkColours[a[i]||fallback]||fallback;
    const txt=i=>inkText(a[i]);
    g.save();
    g.globalAlpha*=Math.min(1,.15+2.2*t);
    try{
      switch(op){
      case 'l':case 'u':case 'v':{
        let x=n(0),y=n(1),xx=x+(n(2)-x)*t,yy=y+(n(3)-y)*t;
        if(op==='v')f.vector(x,y,xx,yy,col(4),a[5]?n(5):2.8);
        else f.line(x,y,xx,yy,col(4),a[5]?n(5):op==='u'?1.8:2.55,op==='u'?dashGap:[]);
        break
      }
      case 'd':case 'o':case 'a':case 't':{
        const x=n(0),y=n(1),label=txt(2),c=col(3,op==='t'?'k':'b');
        if(op==='a')f.at(x,y,label,c,a[4]||'n');
        else if(op==='t'){
          const size=a[4]?n(4):(small?13:16),w=a[5]?n(5)*ux:Math.min((rect.r-rect.l)*.83,240);
          boundedLabel(label,X(x),Y(y),w,c,small?Math.min(14,size):size,'center',600)
        }else f.dot(x,y,label,c,a[4]||'ne',op==='o');break
      }
      case 'e':case 'E':case 'arc':{
        const x=n(0),y=n(1),rx=n(2),ry=n(3),u=op==='arc'?n(4):0,v=op==='arc'?n(5):TAU;
        f.param(z=>[x+rx*Math.cos(z),y+ry*Math.sin(z)],u,u+(v-u)*t,col(op==='arc'?6:4),op==='E'?1.7:2.7,op==='E'?dashGap:[],300);break
      }
      case 'R':case 'L':case 'U':case 'D':{
        const pts=[];for(let i=1;i<a.length;i+=2)pts.push([n(i),n(i+1)]);
        if(op==='R'){g.globalAlpha*=t;f.region(pts,col(0),1.8)}
        else if(op==='D')pts.forEach(([x,y],i)=>{if((i+.3)/pts.length<=t)f.dot(x,y,'',col(0))});
        else{
          const r=t*(pts.length-1),idx=Math.floor(r),ps=pts.slice(0,idx+1);
          if(pts[idx+1])ps.push(pts[idx].map((v,j)=>v+(r-idx)*(pts[idx+1][j]-v)));
          poly(ps.map(z=>p(...z)),col(0),op==='L'?2.7:1.7,null,op==='L'?[]:dashGap)
        }break
      }
      case 'r':case 'B':{
        const x1=X(n(0)),x2=X(n(2)),y1=Y(n(1)),y2=Y(n(3)),c=col(4);
        const h=Math.abs(y1-y2)*t;
        rounded(Math.min(x1,x2),y2<y1?y1-h:y1,Math.abs(x2-x1),h,Math.min(4,h/2,abs(x2-x1)/2),c+(op==='B'?'ab':'1e'),c,1.3);
        break
      }
      case 'b':f.band(n(0),n(0)+t*(n(1)-n(0)),col(2));break;
      case 'w':{
        const x=n(0),z=n(1),y=n(2),spec=a[3],c=col(4);
        f.line(x,y,x+(z-x)*t,y,c,4.5);
        for(let i=0;i<2;i++)if(spec[i]!=='-'&&(i===0||t>.92))f.dot(i?z:x,y,txt(5+i),c,'n','()'.includes(spec[i]));
        break
      }
      case 'f':case 'F':case 'i':case 'm':{
        const fn=chalkFn(a[0]),start=n(1),end=start+(n(2)-start)*t,c=col(3);
        if(op==='i')f.area(fn,start,end,c,a[4]?chalkFn(a[4]):undefined);
        else if(op==='m')f.dot(end,fn(end),txt(4),c,a[5]||'ne');
        else f.curve(fn,start,end,c,a[4]?n(4):op==='f'?2.9:1.85,op==='F'?dashGap:[],420);
        break
      }
      case 'p':case 'P':case 'M':{
        const x=chalkFn(a[0]),y=chalkFn(a[1]),start=n(2),end=start+(n(3)-start)*t,c=col(4);
        if(op==='M')f.dot(x(end),y(end),txt(5),c,a[6]||'ne');
        else f.param(z=>[x(z),y(z)],start,end,c,op==='p'?2.75:1.75,op==='P'?dashGap:[],420);
        break
      }
      case 'bars':case 'seq':case 'cells':{
        const c=col(0),x=n(1),step=n(2),y=n(3);
        const arr=a.slice(4),width=Math.abs(step*ux);
        arr.forEach((s,j)=>{
          const left=X(x+step*j),k=clamp(t*arr.length-j,0,1);
          if(k<=0||s==='-')return;
          const [raw,mark]=s.split(':'),paint=chalkColours[mark]||c;
          if(op==='cells'){
            const h=Math.min(width*.9,small?31:44);
            rounded(left-width*.46,Y(y)-h*.5,width*.92,h,Math.min(5,width*.2,h*.2),paint+'16',paint+'88');
            boundedLabel(inkText(raw),left,Y(y),width*.82,paint,small?12:15,'center',650);return
          }
          const h=chalkNum(raw)*k;
          if(op==='seq'){f.line(x+step*j,y,x+step*j,y+h,paint+'64',1.4);f.dot(x+step*j,y+h,'',paint)}
          else {
            const height=Math.abs(h*uy);
            rounded(left-width*.37,Math.min(Y(y),Y(y+h)),width*.74,height,Math.min(height/2,4,width*.15),paint+'a8',paint,1.2)
          }
        });break
      }
      case 'special':{
        if(!specialChalk[a[0]])throw Error('Missing diagram '+a[0]);
        specialChalk[a[0]](f,t,...a.slice(1));break
      }
      default:throw Error('Unknown stroke '+op)
      }
    }catch(error){throw Error(cmd+' ▸ '+error.message)}finally{g.restore()}
  }
}
function storyLayers(q,pos){
  let box=q.start.box,layers=[q.start.ink];
  for(let s=0;s<pos;s++){
    let ink=q.frames[s].ink;
    if(ink[0]==='!'){
      let i=ink.indexOf(';'),opt=ink.slice(1,i).trim();
      if(opt)box=opt.split(/\s+/);
      layers=[];ink=ink.slice(i+1)
    }else if(ink[0]==='^'){layers=layers.slice(0,1);ink=ink.slice(1)}
    layers.push(ink)
  }
  return {box,layers}
}
function storyFigure(q,pos,t=1){
  const {box,layers}=storyLayers(q,pos),[x0,x1,y0,y1]=box.slice(0,4).map(chalkNum),[mode='xy',u,v]=box.slice(4);
  const complex=mode==='c',no=mode==='n'||mode==='q';
  const f=diagramFrame(x0,x1,y0,y1,complex||mode==='e'||mode==='q',u?inkText(u):complex?'Re':'x',v?inkText(v):complex?'Im':'y',!no,true);
  const overlay=[],names=[],origDot=f.dot,origAt=f.at;
  function addName(x,y,label,color,loc){
    if(!label)return;
    const alpha=g.globalAlpha;
    names.push(()=>{g.globalAlpha=alpha;origAt(x,y,label,color,loc)})
  }
  f.at=addName;
  f.dot=(x,y,s='',c=royal,loc='ne',open=false)=>{
    const alpha=g.globalAlpha;
    overlay.push(()=>{
      const X=f.X(x),Y=f.Y(y);
      occupied.push([X-6,Y-6,X+6,Y+6]);
      g.globalAlpha=alpha;origDot(x,y,'',c,loc,open)
    });
    addName(x,y,s,c,loc)
  };
  try{
    layers.forEach((layer,i)=>plotStrokes(f,layer,i===layers.length-1?t:1));
    for(let display of overlay)display();for(let draw of names)draw()
  }finally{f.done()}
}
