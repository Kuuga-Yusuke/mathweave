'use strict';
const fieldPalette={teal:'#009676',indigo:'#285de5',warm:'#f27824',purple:'#9052d7',dark:'#19406c'};
function studyCamera(data){
  const {pitch,yaw,scale,offX,offY}=S;
  const line=lineStudy(),d=data;
  if(!d.camera){
    const points=line?d.points.map(o=>o.point):d.rows.flat();
    let bounds=[Infinity,Infinity,Infinity],upper=[-Infinity,-Infinity,-Infinity];
    for(let p of points)for(let i=0;i<3;i++){bounds[i]=Math.min(bounds[i],p[i]);upper[i]=Math.max(upper[i],p[i])}
    if(line&&d.flat&&!vectorStudy()){bounds[2]=Math.min(0,d.min);upper[2]=Math.max(0,d.max)}
    if(!line||d.flat){bounds[2]=Math.min(bounds[2],0);upper[2]=Math.max(upper[2],0)}
    const mid=bounds.map((v,i)=>(v+upper[i])/2);
    const rad=Math.max(.1,...upper.map((v,i)=>v-mid[i]));
    d.camera={mid,rad,bounds,upper}
  }
  const {mid,rad,bounds,upper}=d.camera,cyaw=Math.cos(yaw),syaw=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const slim=W<560||H<455;
  const y0=mobile()?70:90,y1=H-(slim?61:81);
  const u=Math.max(.01,Math.min(W/(rad*(slim?3.14:3.35)),Math.max(65,y1-y0)/(rad*(abs(sp)>.95?2.48:2.97)))*scale);
  const cx=W/2+offX,cy=(y1+y0)/2+offY;
  function project(p){
    const x=p[0]-mid[0],y=p[1]-mid[1],z=p[2]-mid[2],along=syaw*x+cyaw*y;
    return [cx+(cyaw*x-syaw*y)*u,cy-(sp*along+cp*z)*u,sp*z-cp*along]
  }
  const right=[cyaw,-syaw,0],up=[syaw*sp,cyaw*sp,cp];
  const wire=(a,b,c,w=1,dash=[])=>{const p=project(a),q=project(b);path(p[0],p[1],q[0],q[1],c,w,dash)};
  const R=rad*1.27,x0=mid[0]-R,x1=mid[0]+R,v0=mid[1]-R,v1=mid[1]+R;
  const tick=nice(40/u),baseZ=(Math.min(upper[2],0)<bounds[2]-rad||Math.max(bounds[2],0)>upper[2]+rad)?bounds[2]:0;
  if(prefs.grid){
    poly([[x0,v0],[x1,v0],[x1,v1],[x0,v1],[x0,v0]].map(([x,y])=>project([x,y,baseZ])),'#d9e4f0',1,'#f6faff');
    const step=nice(R/7);
    for(let i=Math.ceil(x0/step);i*step<=x1;i++)wire([i*step,v0,baseZ],[i*step,v1,baseZ],'#d4e0ef');
    for(let i=Math.ceil(v0/step);i*step<=v1;i++)wire([x0,i*step,baseZ],[x1,i*step,baseZ],'#d4e0ef')
  }
  let origin=[0,0,0];
  const limits=[[x0,x1],[v0,v1],[Math.min(-.15*rad,bounds[2]-.18*rad),Math.max(.56*rad,upper[2]+.22*rad)]];
  for(let j=0;j<3;j++){
    if(j===2&&(abs(cp)<.16||line&&d.flat&&vectorStudy()))continue;
    if(j===2&&line&&d.flat&&!vectorStudy()&&abs(mid[0])+abs(mid[1])<.15*rad)continue;
    if(j===0&&(v0>0||v1<0)||j===1&&(x0>0||x1<0))continue;
    if(j!==2&&abs(baseZ)>1e-6)continue;
    let a=origin.slice(),b=origin.slice();a[j]=limits[j][0];b[j]=limits[j][1];
    let p=project(a),q=project(b);if(Math.hypot(p[0]-q[0],p[1]-q[1])<20)continue;
    studyArrow(p,q,'#8197b5',1.2,7);
    const label=j===2&&line&&d.flat&&!vectorStudy()?'ρ':'xyz'[j];
    print(label,q[0]+(j===2?0:10),q[1]-10,['#d05342','#158c72','#2e64d0'][j],'italic 18px Georgia','center');
    if(j===2||slim)continue;
    const count=Math.ceil((b[j]-a[j])/tick);
    if(count>80)continue;
    for(let k=Math.ceil(a[j]/tick);k<b[j]/tick-.3;k++){
      if(!k)continue;const t=[0,0,0];t[j]=tick*k;
      let [x,y]=project(t);circ(x,y,1.6,'#8395af');
      boundedLabel(pretty(tick*k,3),x-(j===1?13:0),y+(j?0:14),45,'#6f809e',11,'center')
    }
  }
  return {project,wire,rad,u,mid,right,up,slim,bounds,upper}
}
function fieldColor(value,d){
  const a=clamp(abs(value)/(Math.max(abs(d.min),abs(d.max))||1),0,1);
  if(vectorStudy()||d.min<0){
    if(a<1e-6)return '#8094ad';
    return value<0?(a>.55?'#ee7324':'#f99a46'):(a>.55?'#079d82':'#40bbac')
  }
  const y=clamp((value-d.min)/(d.max-d.min||1),0,1);
  return 'rgb('+interp3([45,95,234],[4,188,165],y).map(Math.round).join(',')+')'
}
function sceneLabel(p,s,c,loc='ne'){
  if(prefs.labels&&p)chip(p[0],p[1],s,c,loc,true)
}
function sceneVector(cam,point,v,len,col,width=2,mark){
  const n=norm3(v);if(!finite(n)||n<1e-10)return;
  const a=cam.project(point),b=cam.project(shifted3(point,v,len/n));
  studyArrow(a,b,'#ffffffdf',width+2,9);studyArrow(a,b,col,width,8);
  if(mark&&Math.hypot(a[0]-b[0],a[1]-b[1])>15)sceneLabel(b,mark,col,b[1]<a[1]?'n':'s')
}
function trailPlot(d,cam){
  const {project:P,rad,u,slim}=cam,vec=vectorStudy(),at=clamp(S.cut/100,0,1);
  const {points,n,flat}=d,p=d.at(at),j=Math.floor(at*n);
  const ribbon=!vec&&flat,sign=signStudy();
  const partial=d.running[j]+(at-j/n)*(points[j].amount+p.amount)/2;
  const a=points[0].point,b=points[n].point,closed=norm3(sub3(a,b))<rad*1e-6;
  const pen=points.map(o=>P(o.point));cache.pathPen=pen;
  if(closed&&flat&&vec)poly(pen,null,0,'#2d68ea0d');
  if(vec&&S.arrows){
    if(flat){
      let k=slim?4:6;
      for(let i=-k;i<=k;i++)for(let j=-k;j<=k;j++){
        const q=[cam.mid[0]+rad*1.17*i/k,cam.mid[1]+rad*1.17*j/k,0],v=fieldValue(q);
        if(!finite(norm3(v)))continue;
        const sz=Math.min(norm3(v)/(d.mag||1),1)*rad*.8/k;
        const head=P(shifted3(q,unit3(v),sz*.52)),tail=P(shifted3(q,unit3(v),-sz*.48));
        studyArrow(tail,head,'#9370ce94',1.2,5)
      }
    }else for(let k=0;k<=n;k+=30){
      const node=points[k];
      sceneVector(cam,node.point,node.val,.2*rad,'#9563c88a',1.3)
    }
  }
  if(ribbon){
    const lift=points.map(node=>P([node.point[0],node.point[1],node.rate]));
    const shapes=Array.from({length:n/4},(_,i)=>{
      const k=i*4,ps=[pen[k],pen[k+4],lift[k+4],lift[k]];
      return {k,ps,z:ps.reduce((s,p)=>s+p[2],0)}
    }).sort((a,b)=>a.z-b.z);
    for(const {ps,k} of shapes){
      const val=points[k+2].rate;
      const col=fieldColor(val,d);g.save();g.globalAlpha=k<at*n?.57:.16;
      poly(ps,col,.6,col);g.restore();
      if(S.mesh&&k%12===0)path(ps[0][0],ps[0][1],ps[3][0],ps[3][1],'#28559c6b',.85)
    }
    poly(lift,'#5578d581',1.8);
    poly([...lift.slice(0,j+1),P([p.point[0],p.point[1],p.rate])],'#245add',2.45);
    const z=P([p.point[0],p.point[1],p.rate]),bottom=P(p.point);
    path(bottom[0],bottom[1],z[0],z[1],'white',5.6);
    path(bottom[0],bottom[1],z[0],z[1],'#f47725',3.1);circ(z[0],z[1],5,'#ea7827','white');
    if(abs(Math.cos(S.pitch))>.1)sceneLabel(z,'ρ ≈ '+pretty(p.rate,3),'#bd5515','n')
  }
  poly(pen,'#fff',6.6);
  for(let i=1;i<=n;i++){
    const col=fieldColor(points[i].rate,d),e=pen[i-1],v=pen[i];
    path(e[0],e[1],v[0],v[1],i<=j?col:'#889ab98c',i<=j?4.5:2.6)
  }
  const arStep=closed?4:3;
  for(let k=0;k<arStep;k++){
    let i=Math.round((k+.4)*n/arStep);
    studyArrow(pen[i-5],pen[i+5],i<=j?'#163d97':'#64809d',2.1,9)
  }
  const pos=P(p.point);
  const reveal=(at<.03||at>.97)&&closed;
  if(!reveal)sceneLabel(pen[0],closed?'起点 / 终点':'起点','#34496c','se');
  if(!closed)sceneLabel(pen[n],'终点','#34496c','nw');
  for(let k of [0,n])circ(pen[k][0],pen[k][1],4.7,'#253d65','white',1.5);
  if(vec){
    // Arrow lengths are normalized for legibility. The dashed segment shows the orthogonal projection.
    const scale=.62*rad/Math.max(1e-12,d.mag,norm3(p.val));
    let endF=shifted3(p.point,p.val,scale),endT=shifted3(p.point,p.unit,p.rate*scale);
    if(norm3(sub3(endF,endT))>.02*rad){
      cam.wire(endF,endT,'#a871ca',1.6,[4,4]);
      let [x,y]=P(endT);circ(x,y,4,fieldColor(p.rate,d),'white',1.4)
    }
    sceneVector(cam,p.point,p.unit,.42*rad,'#265deb',2.7,'前进 T');
    sceneVector(cam,p.point,p.val,norm3(p.val)*scale,'#8d43d2',3.1,'力 F');
    if(abs(p.rate)<1e-9&&norm3(p.val)>1e-7)sceneLabel(pos,'垂直 · 不做功','#7745b3','sw')
  }else if(!flat)sceneLabel(pos,'ρ ≈ '+pretty(p.rate,3),'#225be0','n');
  circ(pos[0],pos[1],11,'#2656ec20');circ(pos[0],pos[1],6.8,'#2865f5','white',2.4);
  if(!ribbon&&!vec&&S.mesh)for(let i=0;i<n;i+=12)circ(pen[i][0],pen[i][1],2,'white',fieldColor(points[i].rate,d),1);
  return {p,partial}
}


function sheetPlot(d,cam){
  const {project:P,rad,slim}=cam,vec=vectorStudy();
  const id=clamp(Math.round((d.count-1)*S.cut/100),0,d.count-1);
  const rowIndex=Math.floor(id/d.b),p=d.cells[id];
  const ground=q=>P([q[0],q[1],0]),loop=a=>[...a,a[0]];
  if(S.projection){
    const hull=S.baseZone==='disk'?d.rows.map(row=>ground(row[d.b])):[ground(d.rows[0][0]),ground(d.rows[d.a][0]),ground(d.rows[d.a][d.b]),ground(d.rows[0][d.b])];
    poly(loop(hull),'#6484bf',1.65,'#3167db1a',[5,3]);
    poly(loop(p.pts.map(ground)),'#dd5d12',2.2,'#ffad4c96');
  }
  const table=d.rows.map(row=>row.map(P));
  const cells=d.cells.map(c=>{
    const {i,j}=c;
    const ps=[table[i][j],table[i+1][j],table[i+1][j+1],table[i][j+1]];
    return {ps,c,pt:P(c.point),depth:ps.reduce((s,v)=>s+v[2],0)}
  }).sort((a,b)=>a.depth-b.depth);
  cache.sheetPen=cells;
  for(const {ps,c} of cells){
    const level=vec||d.min<0?c.rate:c.point[2];
    const col=vec||d.min<0?fieldColor(level,d):surfaceRGB((level-cam.bounds[2])/(cam.upper[2]-cam.bounds[2]||1),.91+.09*abs(dot3([.28,-.4,.86],c.unit)));
    g.save();g.globalAlpha=c.id===id?.95:(vec?.76:.85);
    poly(loop(ps),col,1,col);g.restore();
    if(S.mesh)poly(loop(ps),'#17356960',.75);
    if(c.i===rowIndex&&c.id!==id)poly(loop(ps),'#fbfefff5',1.2,'#ffffff27')
  }
  if(vec&&S.arrows)for(let {c} of cells){
    if(c.i%(S.baseZone==='disk'?6:5)!==2||c.j%5!==2||norm3(sub3(c.point,p.point))<.4*rad)continue;
    sceneVector(cam,c.point,c.val,rad*.22*norm3(c.val)/Math.max(1e-10,d.mag),'#7441b4b0',1.5)
  }
  const qp=p.pts.map(P),gp=p.pts.map(ground);
  if(S.projection){
    for(const q of p.pts)cam.wire(q,[q[0],q[1],0],'#d56019b4',1.65,[5,5]);
    poly(loop(gp),'#dc5c0c',1.5,'#ffc462a1',[4,2]);
    if(abs(Math.cos(S.pitch))>.12&&abs(p.point[2])>.16*rad)sceneLabel(ground(p.point),'投影 dA','#a2430d','s')
  }
  poly(loop(qp),'white',5,'#ffb247');poly(loop(qp),'#ec6815',2);
  const q=P(p.point);
  if(vec){
    sceneVector(cam,p.point,p.unit,.52*rad,'#173f9b',2.3,'法向 n');
    sceneVector(cam,p.point,p.val,.39*rad*norm3(p.val)/Math.max(1e-10,d.mag),'#8a3dd0',2.6,'流速 F')
  }else sceneLabel(q,'曲面 dS','#9f480c','n');
  circ(q[0],q[1],4.7,'#ef781a','white',1.8);
  return {p}
}
function fieldDraw(){
  refreshModels();syncModelEquations();
  G=null;handles=[];occupied=[[0,0,W,72],[W-62,H-218,W,H],[W-61,0,W,132],[0,H-76,W,H]];
  const line=lineStudy(),vec=vectorStudy(),data=fieldData(),play=anim?.key==='cut';
  const reverseLabel=line?'反向走':'翻法向';
  setToolbar(toolbar(tool('play:cut',play?'pause':'play',play?'暂停':'播放',play)+tool('flipOrientation','arrow-left-right',reverseLabel,S.reversed)+rule+
    tool('tool:rotate','rotate-3d','旋转',S.tool==='rotate')+tool('tool:pan','hand','平移',S.tool==='pan')+tool('view:top','cubeTop','俯视',S.pitch===PI/2&&S.yaw===0)+homeTool()));
  if(data.bad){
    const hint='请检查坐标、范围和函数在路径或曲面上的定义。';
    boundedLabel('暂时无法求和',W/2,H/2-15,W-40,'#b55112',18,'center',650);
    boundedLabel(hint,W/2,H/2+20,W-40,'#596983',14,'center');
    cache.pathPen=cache.sheetPen=null;
    syncHTML($('fieldNow'),result(hint,true));$('fieldNow')._sig=null;syncHTML($('fieldPoint'),'');setReadout('');return
  }
  const cam=studyCamera(data),{p,partial}=line?trailPlot(data,cam):sheetPlot(data,cam);
  const slim=W<560||H<450,left=slim?12:Math.max(22,W*.043),wide=slim?W-79:Math.min(W-110,540),y=H-(slim?54:71);
  const state=line?(vec?'功':'沿线积分'):(vec?'通量':'曲面积分');
  const local=line?'已累积  '+pretty(partial,4):'dS / dA  ≈  '+pretty(p.jac,3);
  rounded(left,y,wide,slim?43:54,12,'#fffffffa','#d5e1f2');
  const ty=y+(slim?21:27);
  path(left+wide*.50,y+10,left+wide*.50,y+(slim?33:44),'#dfe7f4',1.2);
  boundedLabel(local,left+wide*.25,ty,wide*.44,'#415578',slim?12:15,'center',600);
  boundedLabel(state+' ≈ '+pretty(data.total,slim?4:6),left+wide*.75,ty,wide*.45,'#2058d4',slim?12:15,'center',650);
  fieldTopText(data,p,partial);setCursor(S.tool==='pan'?'grab':'move')
}
function fieldPick(p){
  if(!cache.field||cache.field.bad)return;
  let nearest=Infinity,out=null;
  const consider=(v,cut,threshold)=>{
    const diff=Math.hypot(v[0]-p.px,v[1]-p.py);
    if(diff<threshold&&diff<=nearest){nearest=diff;out=cut}
  };
  if(lineStudy()){
    const ps=cache.pathPen;if(ps)ps.forEach((v,i)=>consider(v,i/(ps.length-1)*100,mobile()?30:19))
  }else if(cache.sheetPen){
    for(const {pt,c,ps} of cache.sheetPen){
      const cut=c.id/(cache.field.count-1)*100;
      let inside=false;
      for(let i=0,j=3;i<4;j=i++){
        const [x,y]=ps[i],[a,b]=ps[j];
        if((y>p.py)!==(b>p.py)&&p.px<(a-x)*(p.py-y)/(b-y)+x)inside=!inside
      }
      if(inside){nearest=0;out=cut}else consider(pt,cut,14)
    }
  }
  if(out!==null){saveUndo();S.cut=+out.toFixed(5);updateRanges();flashMath('fieldPiece',p);requestDraw();persist()}
}
