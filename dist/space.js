'use strict';
function prepSpace(){
  if(isFieldType())return prepareField();
  if(S.type==='solid')return;
  if(S.type==='param'){
    const xyz=['X','Y','Z'].map(k=>smartExpression(S[k],'uv','tune'+k,{key:k,title:'参数曲面',name:k.toLowerCase()+'(u,v)',moves:[['dy','沿 '+k.toLowerCase()+' 轴平移','d']],transform:(n,m)=>sumTerm(n,m.val('dy')),hint:'调节一个坐标分量，保持其余两项不变。'}));
    setupModels(xyz);
    compiled.point=(u,v)=>xyz.map(a=>a.fn({u,v}));return
  }
  const source=smartExpression(S.raw,'xy','tune',{name:'高度函数',title:'曲面',special:quadraticSurface}),env={x:0,y:0};
  setupModels([source]);
  compiled.height=(x,y)=>{env.x=x;env.y=y;return source.fn(env)};
  if(S.type==='double'){
    const axis=S.polar?'q':S.swap?'y':'x';
    const [low,high]=['low','high'].map(k=>smartExpression(S[k],axis,'tune'+k,{key:k,name:k==='low'?'下边界':'上边界'}));
    setupModels([source,low,high]);
    compiled.bounds=t=>[low.fn({x:t,y:t,q:t}),high.fn({x:t,y:t,q:t})];
    compiled.integrand=(t,r)=>S.polar?compiled.height(r*Math.cos(t),r*Math.sin(t))*r:S.swap?compiled.height(r,t):compiled.height(t,r)
  }
}
function spacePanel(){
  if(isFieldType())return fieldPanel();
  const {type,polar}=S;
  let body='';
  if(type==='surface')body=eq('raw','z=')+surfaceChoices()+modelPanel(true)+slider('span','范围',1,12,.05,S.exam==='g24-18（1）'?'x、y 从 0 到此值':S.exam==='g26-19'?'以 (−1.3, 0) 为中心':'x、y 取 ± 此值',false)+check('slice','显示水平截面')+(S.slice?slider('height','z',-4,4,.02,'截面高度'):'')+check('tangentPlane','显示切平面')+(S.tangentPlane?pair(num('px','切点 x'),num('py','切点 y')):'');
  if(type==='solid')body='<div id="solidEq"></div>'+slider('r','R',.5,5,.1,'球半径')+section('平面参数')+slider('u','u',-2,2,.05,'沿 x 的斜率')+slider('v','v',-2,2,.05,'沿 y 的斜率')+slider('d','d',-6,6,.05,'z 轴截距');
  if(type==='param')body=eq('X','x=')+eq('Y','y=',colors[2])+eq('Z','z=',colors[3])+surfaceChoices()+modelPanel(true)+slider('u1','u',.1,TAU,.01,'从 0 到')+slider('v1','v',.1,TAU,.01,'从 0 到');
  if(type==='double'){
    body=domainStart()+check('scan','沿积分域移动切片')+(S.scan?slider('cut','进度',0,100,.5,'切片位置 %')+'<div id="scanInfo"></div>'+check('insetOff','收起左下角对照图'):'')+
      eq('raw','f(x,y)=')+modelPanel(true)+button('describeDouble','book-open','看懂积分次序和面积元','light full')+
      section(polar?'外层角度 θ（弧度）':S.swap?'外层区间 y':'外层区间 x')+pair(num('x1','下限'),num('x2','上限'))+
      section(polar?'内层半径 r':S.swap?'内层区间 x':'内层区间 y')+eq('low',polar?'r_1=':S.swap?'x_1=':'y_1=',colors[2])+eq('high',polar?'r_2=':S.swap?'x_2=':'y_2=',colors[2])+
      check('blocks','显示中点小柱体')+(S.blocks?slider('n','n',2,26,1,'每个方向的分割数',false):'')
  }
  return body+(contourMode()==='lines'?'':check('mesh','显示曲面网格'))+(contourMode()==='color'?'<div class="small">拖动旋转，滚轮缩放。按住 Shift 或右键拖动可平移。点击曲面读取采样点坐标。</div>':'<div class="small">'+L('点等高线可读出位置并高亮同一高度。拖动旋转，按住 Shift 或右键拖动平移。','Pick a line to read a position and highlight its height. Drag to rotate. Shift-drag or right-drag to pan.')+'</div>')
}
const cross3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const sub3=(a,b)=>a.map((x,i)=>x-b[i]);
const unit3=a=>{let v=Math.hypot(...a);return v?a.map(x=>x/v):[0,0,0]};
function sphereInfo(){
  const {r,u,v,d}=S,q=1+u*u+v*v;
  const normal=unit3([-u,-v,1]),dist=abs(d)/Math.sqrt(q),center=normal.map(x=>x*d/Math.sqrt(q));
  const axis=unit3([1,0,u]),other=cross3(normal,axis);
  return {normal,dist,center,axis,other,rho:Math.sqrt(Math.max(0,r*r-dist*dist)),kind:abs(r-dist)<1e-9?'相切':dist>r?'相离':'相交'}
}
function integral2(n=60){
  let invalid=false;
  const atOuter=t=>{
    const [u,v]=compiled.bounds(t);
    if(u>v+1e-10||!finite(u+v)||S.polar&&u<0){invalid=true;return NaN}
    return simpson(r=>compiled.integrand(t,r),u,v,n)
  };
  // Direct Simpson is exact on low-degree polynomials. Cluster nodes at
  // finite square-root endpoints of discs and other curved boundaries.
  const curved=!S.polar&&[S.low,S.high,S.raw].some(s=>/sqrt|√|\\frac\{1\}\{2\}|\^\(?0?\.5/.test(s));
  const value=curved?clusteredSimpson(atOuter,S.x1,S.x2,n):simpson(atOuter,S.x1,S.x2,n);
  return invalid||!finite(value)||S.x1>S.x2?NaN:value
}
const interp3=(a,b,f)=>a.map((x,i)=>x+(b[i]-x)*f);
function buildMesh(){
  const {type,span,r,u,v,d,polar,blocks,n}=S;
  let faces=[],samples=[],edges=[],sectionLines=[],min=Infinity,max=-Infinity,minx=0,maxx=0,miny=0,maxy=0;
  let sum=0,intVal=null,invalid=false;
  function vertex(x,y,z,keep=true){
    if(!finite(x+y+z)||abs(z)>1e5)return null;
    let a=[x,y,z];if(keep){samples.push(a);min=Math.min(z,min);max=Math.max(z,max);minx=Math.min(minx,x);miny=Math.min(miny,y);maxx=Math.max(x,maxx);maxy=Math.max(y,maxy)}
    return a
  }
  function face(pts,style='surface',mesh=true){
    if(pts.some(p=>!p))return;
    let a=pts[0],b=pts[1],c=pts[2],e=pts[3],z=(a[2]+b[2]+c[2]+e[2])/4;
    if(type==='surface'&&Math.max(abs(z-a[2]),abs(z-c[2]),abs(z-b[2]),abs(z-e[2]))>span*2)return;
    let normal=unit3(cross3(sub3(c,a),sub3(e,b))),lighting=.82+.2*abs(dot3(normal,[-.3,-.4,.866]));
    faces.push({pts,z,lighting,mesh,style});
  }
  function patch(m,l,fn,style='surface',walls=false){
    let rows=Array.from({length:m+1},(_,i)=>Array.from({length:l+1},(_,j)=>{
      const p=fn(i/m,j/l);
      if(p&&(type==='surface'||type==='param')){p.row=i;p.col=j}
      return p
    }));
    for(let i=0;i<m;i++)for(let j=0;j<l;j++){
      face([rows[i][j],rows[i+1][j],rows[i+1][j+1],rows[i][j+1]],style);
    }
    if(walls){
      let bounds=[rows[0],rows[m],rows.map(q=>q[0]),rows.map(q=>q[l])];
      for(let row of bounds)for(let j=1;j<row.length;j++){
        let a=row[j-1],b=row[j];if(a&&b)face([a,b,[b[0],b[1],0],[a[0],a[1],0]],'wall')
      }
    }
  }
  if(type==='surface'){
    patch(72,72,(s,t)=>{
      let quadrant=S.exam==='g24-18（1）',x=span*(quadrant?s:s*2-1)-(S.exam==='g26-19'?1.3:0),y=span*(quadrant?t:t*2-1),z=compiled.height(x,y);
      if(abs(z)>span*5)return null;
      return vertex(x,y,z)
    });
  }else if(type==='solid'){
    patch(48,26,(s,t)=>vertex(r*Math.cos(TAU*s)*Math.sin(PI*t),r*Math.sin(TAU*s)*Math.sin(PI*t),r*Math.cos(PI*t)),'sphere');
    const {axis,other,center,rho,kind}=sphereInfo();
    const planePt=(a,b)=>center.map((x,i)=>x+axis[i]*a+other[i]*b);
    patch(28,28,(s,t)=>planePt((s-.5)*2.8*r,(t-.5)*2.8*r),'plane');
    if(kind!=='相离')edges.push(Array.from({length:161},(_,i)=>planePt(rho*Math.cos(TAU*i/160),rho*Math.sin(TAU*i/160))));
  }else if(type==='param'){
    patch(72,48,(s,t)=>vertex(...compiled.point(s*S.u1,t*S.v1)));
  }else{
    let {x1,x2}=S;
    function at(s,t,level){
      const a=x1+s*(x2-x1),[lo,hi]=compiled.bounds(a),b=lo+(hi-lo)*t;
      if(lo>hi+1e-9||polar&&lo<0||!finite(lo+hi)){invalid=true;return null}
      const x=polar?b*Math.cos(a):S.swap?b:a,y=polar?b*Math.sin(a):S.swap?a:b;
      return vertex(x,y,level??compiled.height(x,y))
    }
    const corners=S.polar&&S.high.includes('max(');
    const val=integral2(corners?192:polar?160:80),coarse=integral2(corners?96:polar?80:40);
    intVal=abs(val-coarse)<1e-4*(1+abs(val))?val:NaN;
    if(!blocks)patch(42,32,(s,t)=>at(s,t),'surface',true);
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      const s=(i+.5)/n,t=(j+.5)/n,a=x1+(x2-x1)*s,[lo,hi]=compiled.bounds(a);
      let z=at(s,t)?.[2];if(!finite(z)){invalid=true;continue}
      sum+=compiled.integrand(a,lo+(hi-lo)*t)*(hi-lo)*(x2-x1)/(n*n);
      if(!blocks)continue;
      const corners=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]];
      let cap=corners.map(([x,y])=>at(x/n,y/n,z)),base=corners.map(([x,y])=>at(x/n,y/n,0));
      face(cap);for(let k=0;k<4;k++){let l=(k+1)%4;face([cap[k],cap[l],base[l],base[k]],'block')}
    }
    if(x2<x1)invalid=true
  }
  let range=type==='solid'?r*1.45:type==='surface'?span+(S.exam==='g26-19'?1.3:0):Math.max(.25,abs(minx),abs(maxx),abs(miny),abs(maxy));
  if(!finite(min+max)||!faces.length){min=0;max=1;invalid=true}
  for(let f of faces){
    const s=f.style;
    f.fill=s==='plane'?'#ff984854':s==='sphere'?'#4196ea2c':s==='wall'?'#409dea62':s==='block'?surfaceRGB((f.z-min)/(max-min||1),f.lighting*.91):surfaceRGB((f.z-min)/(max-min||1),f.lighting);
    f.outline=s==='plane'?'#ef873534':s==='sphere'?'#1a60a249':s==='wall'?'#1e82c347':s==='block'?'#15457068':'#0b427668';
  }
  return {faces,samples,edges,range,min,max,intVal,sum,invalid}
}
function getSpaceMesh(){
  const sig=['type','span','raw','X','Y','Z','u1','v1','r','u','v','d','polar','swap','x1','x2','low','high','blocks','n'].map(k=>S[k]).join('|')+'|'+compiled.modelSig;
  if(cache.meshKey!==sig){
    cache.model=buildMesh();cache.meshKey=sig;extra.pick=null;delete extra.pickedHeight
  }
  return cache.model
}
function spaceDraw(){
  G=null;handles=[];
  if(isFieldType())return fieldDraw();
  if(compiled.models){refreshModels();syncModelEquations()}
  setToolbar(toolbar(tool('tool:rotate','rotate-3d','旋转',S.tool==='rotate')+tool('tool:pan','hand','平移',S.tool==='pan')+rule+
    tool('view:top','cubeTop','俯视',S.pitch===PI/2&&S.yaw===0)+tool('view:front','cubeFront','正视',S.pitch===0&&S.yaw===0)+tool('view:side','cubeSide','侧视',S.pitch===0&&S.yaw===-PI/2)+rule+tool('spin',S.spin?'pause':'play',S.spin?'暂停':'自转',S.spin)+homeTool()));
  const {type,pitch,yaw,scale,offX,offY,mesh}=S;
  const model=getSpaceMesh(),{faces,samples,edges,range,min,max,invalid}=model;
  const mode=contourMode(),data=contourData(model,mode,S.density||'normal');
  levelCaption(data,model);
  const sin=Math.sin(yaw),cos=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
  const wRadius=Math.max(range*1.62,.25),z0=(Math.max(0,max)+Math.min(0,min))/2;
  const heightExtent=Math.max(range*1.37,(Math.max(0,max)-Math.min(0,min))/2+range*.56);
  const unit=Math.min(W/(2*wRadius),Math.max(60,H-(H<500?92:148))/((abs(cp)<.00001&&hasContourStyle()?range*1.34:heightExtent)*2))*scale;
  const u=Math.max(.000001,unit);
  const cx=W/2+offX,cy=H/2+16+offY;
  function project(p){
    const [x,y,z]=p,along=sin*x+cos*y;
    return [cx+(cos*x-sin*y)*u,cy-(sp*along+cp*(z-z0))*u,sp*z-cp*along]
  }
  function wire(a,b,col,width=1,dash=[]){
    const p=project(a),q=project(b);path(p[0],p[1],q[0],q[1],col,width,dash)
  }
  occupied=[[0,0,W,76],[W-75,H-215,W,H]];
  const R=range*1.05,step=nice(R/7);
  if(prefs.grid){
    const corners=[[-R,-R,0],[R,-R,0],[R,R,0],[-R,R,0]].map(a=>project(a).slice(0,2));
    poly([...corners,corners[0]],'#d9e3ee',1,'#f5f9fdc9');
    for(let i=-Math.floor(R/step);i<=R/step;i++){
      wire([-R,i*step,0],[R,i*step,0],'#d6deec');wire([i*step,-R,0],[i*step,R,0],'#d6deec')
    }
  }
  const axisEnd=[R*1.22,R*1.22,Math.max(max,R*.8)+R*.26];
  const axisStart=[-R*1.1,-R*1.1,Math.min(min,-.12*R)-R*.1];
  const axcols=['#e25543','#12956e','#2a62ce'],labels=['x','y','z'];
  function axisPt(i,t){let p=[0,0,0];p[i]=t;return p}
  for(let i=0;i<3;i++){
    wire(axisPt(i,axisStart[i]),axisPt(i,axisEnd[i]),'#8396b0',1.35);
    let tick=nice(54/u);
    for(let j=Math.ceil(axisStart[i]/tick);j<axisEnd[i]/tick-.4;j++){
      if(!j)continue;
      if(abs(tick*j)>Math.max(range,abs(max),abs(min)))continue;
      const p=project(axisPt(i,tick*j));
      if(i===2&&abs(cp)<.4||i!==2&&abs(i?sin:cos)<.3&&abs(sp)<.3)continue;
      circ(p[0],p[1],1.65,'#8698ac');print(pretty(tick*j,2),p[0]+(i===2?12:0),p[1]+(i===2?0:14),'#687b93','12px "Segoe UI"','center')
    }
  }
  const lines=[];
  for(const p of samples)p.screen=project(p);
  for(const f of faces){
    let ps=f.pts;
    f.q=ps.map(p=>p.screen||project(p));f.depth=(f.q[0][2]+f.q[1][2]+f.q[2][2]+f.q[3][2])/4;
    if(S.slice&&type==='surface'){
      for(const line of heightSegments(ps,S.height))lines.push(line)
    }
  }
  const scanning=type==='double'&&S.scan&&!invalid;
  faces.sort((a,b)=>a.depth-b.depth);
  if(invalid&&type==='double')faces.length=0;
  if(scanning){g.save();g.globalAlpha=abs(cp)<.08?.68:.33}
  if(hasContourStyle()){
    const layer=mode==='lines'||invalid?null:drawSmoothSurface(model,u);
    if(data)strokeContours(data,project,mode,layer)
  }else for(const f of faces){
    const [a,b,c,d]=f.q;
    g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.closePath();g.fillStyle=f.fill;g.fill();
    if(f.style==='surface'||f.style==='block'){g.lineWidth=.95;g.strokeStyle=f.fill;g.stroke()}
    if(mesh){g.lineWidth=.68;g.strokeStyle=f.outline;g.stroke()}
  }
  if(scanning){
    g.restore();paintIntegralSlice(project)
  }else if(type==='double'&&S.scan)syncHTML($('scanInfo'),result('请先检查积分范围。',true));
  if(S.slice&&type==='surface'){
    let points=[[-R,-R],[R,-R],[R,R],[-R,R],[-R,-R]].map(([x,y])=>project([x,y,S.height]).slice(0,2));
    poly(points,'#f69460ab',1.25,'#f8984f1e');
    for(let line of lines)wire(...line.slice(0,2),colors[1],3);
    let a=points[0];chip(a[0],a[1],'z = '+pretty(S.height),colors[1])
  }
  for(const line of edges){
    poly(line.map(p=>project(p).slice(0,2)),'#f56728',3.5);
    const a=project(sphereInfo().center);circ(a[0],a[1],5,colors[1],'white')
  }
  for(let i=0;i<3;i++){
    const p=project(axisPt(i,axisEnd[i])),o=project([0,0,0]);
    if(Math.hypot(p[0]-o[0],p[1]-o[1])<18)continue;
    let dir=Math.atan2(p[1]-o[1],p[0]-o[0]);
    wire(axisPt(i,axisEnd[i]*.87),axisPt(i,axisEnd[i]),axcols[i],1.9);
    g.save();g.translate(p[0],p[1]);g.rotate(dir);poly([[0,0],[-10,4],[-10,-4]],null,0,axcols[i]);g.restore();
    print(labels[i],p[0]+Math.cos(dir)*14,p[1]+Math.sin(dir)*14,axcols[i],'italic 20px Georgia','center')
  }
  let tanReadout='';
  if(S.tangentPlane&&type==='surface'){
    const {px:x,py:y}=S,f=compiled.height,z=f(x,y),
      fx=slope(q=>f(q,y),x),fy=slope(q=>f(x,q),y);
    if(finite(fx+fy+z)){
      const size=range*.52/Math.max(1,Math.hypot(fx,fy)*.56),edge=(a,b)=>[x+a*size,y+b*size,z+size*(a*fx+b*fy)];
      const corners=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(q=>project(edge(...q)).slice(0,2));
      poly(corners,'#e7742d',1.7,'#fba16548');
      for(let i=-5;i<=5;i++){let u=i/5;wire(edge(u,-1),edge(u,1),'#eb6a258f');wire(edge(-1,u),edge(1,u),'#eb6a258f')}
      let a=project([x,y,z]);circ(a[0],a[1],6,colors[1],'white');
      chip(a[0],a[1],'('+[x,y,z].map(t=>pretty(t,3)).join(', ')+')');
      const t=(abs(fx)<1e-9?'':lineTex(fx,0))+(abs(fy)<1e-9?'':(fy>0&&abs(fx)>1e-9?'+':'')+lineTex(fy,0,'y'));
      const b=z-fx*x-fy*y;
      tanReadout=section('局部线性近似')+fact('偏导数 (fₓ, fᵧ)',coordText(fx,fy,5))+result(formula('z='+(t?t+(abs(b)>1e-9?signed(b,5):''):texNum(z))));
    }else tanReadout=result('在该点无法确定有限的偏导数。',true)
  }
  if(extra.pick){
    const a=project(extra.pick);circ(a[0],a[1],6,'#152e62','white');
    chip(a[0],a[1],'('+extra.pick.map(x=>pretty(x,3)).join(', ')+')')
  }
  if(data)labelLevels(data,mode,model);
  if(W>450&&mode!=='lines'){
    const x=30,y=H-44,len=126;
    if(type==='double'&&S.scan&&!S.insetOff){}else if(type!=='solid'){
      let grad=g.createLinearGradient(x,y,x+len,y);
      for(let i=0;i<=10;i++)grad.addColorStop(i/10,surfaceRGB(i/10,1));
      rounded(x,y,len,7,5,grad);
      print('z   '+pretty(min),x,y+21,'#576780');print(pretty(max),x+len,y+21,'#576780',undefined,'right')
    }else{print('橙色圆周为截线',x,y,'#ad4c1d')}
  }
  let body='';
  if(type==='solid'){
    let o=sphereInfo();syncHTML($('solidEq'),result(formula('x^2+y^2+z^2='+texNum(S.r*S.r))+formula('z='+lineTex(S.u,0)+(S.v>=0?'+':'')+lineTex(S.v,0,'y')+signed(S.d))));
    body=section('球与平面','<b class="blue">'+o.kind+'</b>')+fact('球心到平面的距离',pretty(o.dist,5))+
      (o.kind==='相离'?'':fact('截圆半径',pretty(o.rho,5))+fact('截圆中心','('+o.center.map(x=>pretty(x)).join(', ')+')'))
  }else if(type==='double'){
    const {intVal,sum}=model;
    updateDomainPanel(model);
    body=section('二重积分')+formula(doubleTex())+
      (invalid||!finite(intVal)?result('请检查积分上下界、定义域和收敛性。半径需非负，上界不能小于下界。',true):
      result('复合辛普森数值积分<strong>≈ '+pretty(intVal,7)+'</strong>')+fact('中点求和',pretty(sum,6))+fact('两者相差',pretty(abs(sum-intVal),6)))+
      (S.polar?'<div class="small">换元后 f̃(r, θ) = f(r cos θ, r sin θ)。面积元中的 r 已计入计算。</div>':'')
  }else{
    body=invalid?result('当前范围内没有可绘制的曲面，请调整表达式。',true):section('采样范围')+fact('最低 z',pretty(min,6))+fact('最高 z',pretty(max,6));
    if(type==='surface')body=tanReadout+body+'<p class="small">在指定正方形区域采样，超出设置范围值 5 倍的高度将裁去。</p>'
  }
  if(type==='double')slicePlot();
  setReadout(body);setCursor(S.tool==='pan'?'grab':'move')
}
pages.space={
  spec:key=>isFieldType()?fieldSpec(key):key==='raw'?{label:'z',vars:'xy'+params,placeholder:'例如 sin(x)cos(y)'}:['low','high'].includes(key)?
    {label:(S.polar?'r':S.swap?'x':'y')+(key==='low'?'_1':'_2'),vars:(S.polar?'q':S.swap?'y':'x')+params,hint:S.polar?'用 q 或 \\theta 表示角度，可输入常数。':S.swap?'用 y 表示纵坐标，也可输入常数。':'用 x 表示横坐标，也可以输入常数。'}:
    {label:key.toLowerCase(),vars:'uv'+params,placeholder:'例如 cos(u)sin(v)'},
  panel:spacePanel,prepare:prepSpace,draw:spaceDraw,
  down(p){if(S.type==='double'&&insideCutBox(p))return {key:'cutBox'};return {camera:true,pan:p.shift||S.tool==='pan'}},
  drag(d,p){
    if(d.key==='cutBox')return dragSlice(p.px);
    let dx=p.px-d.prev.px,dy=p.py-d.prev.py;
    if(d.pan){S.offX+=dx;S.offY+=dy}
    else{S.yaw+=dx*.008;S.pitch=clamp(S.pitch+dy*.008,-PI/2,PI/2)}
  },
  click(p){
    if(isFieldType())return fieldPick(p);
    if(S.type==='double'&&insideCutBox(p)){saveUndo();dragSlice(p.px);return}
    let near=Infinity;extra.pick=null;delete extra.pickedHeight;
    const mode=contourMode(),data=cache.model.contours;
    if(mode!=='color'&&data&&!S.tangentPlane){
      const level=pickHeight(p,data,mode,cache.model);
      if(level){extra.pick=level;extra.pickedHeight=level[2]}
    }
    if(!extra.pick&&(mode!=='lines'||data?.constant||S.tangentPlane))for(let a of cache.model.samples){let [x,y,depth]=a.screen||[];let dist=Math.hypot(x-p.px,y-p.py);
      if(dist<20&&dist<near){near=dist;extra.pick=a}
    }
    if(extra.pick&&!finite(extra.pickedHeight)&&!S.tangentPlane&&compiled.models){modelFocus(S.type==='param'?S.part:'raw');flashMath('select',p)}
    if(extra.pick&&S.tangentPlane){saveUndo();S.px=extra.pick[0];S.py=extra.pick[1];extra.pick=null;updateRanges()}
    requestDraw()
  }
};
actions.view=k=>{stopMotion();[S.yaw,S.pitch]={top:[0,PI/2],front:[0,0],side:[-PI/2,0]}[k];S.offX=S.offY=0;requestDraw();persist()};
actions.spin=()=>{if(S.spin){stopMotion();return}stopMotion();S.spin=true;extra.lastTime=0;playing=requestAnimationFrame(animate)};

// For each position of the outer variable show the inner bounds and its signed contribution.
function readSlice(p){
  const a=S.x1+(S.x2-S.x1)*clamp(p,0,100)/100;
  const [lo,hi]=compiled.bounds(a);
  if(!(finite(a+lo+hi)&&hi>=lo-1e-9))return null;
  function xy(t){return S.polar?[t*Math.cos(a),t*Math.sin(a)]:S.swap?[t,a]:[a,t]}
  const value=simpson(t=>compiled.integrand(a,t),lo,hi,80);
  return {a,lo,hi,xy,value,outer:S.polar?'θ':S.swap?'y':'x',inner:S.polar?'r':S.swap?'x':'y'}
}
function paintIntegralSlice(project){
  const slice=readSlice(S.cut),label=$('scanInfo');
  if(!slice||!finite(slice.value)){syncHTML(label,result('该处无法取得有效切片。',true));return}
  const {a,lo,hi,xy,outer,inner,value}=slice;
  const t=outer+' = '+pretty(a,3)+(S.polar?' rad':''),interval=pretty(lo,3)+' ≤ '+inner+' ≤ '+pretty(hi,3);
  const color='#df5b13';
  const p0=project([...xy(lo),0]),p1=project([...xy(hi),0]);
  const curve=[];
  for(let i=0;i<=72;i++){
    const p=xy(lo+(hi-lo)*i/72),z=compiled.height(...p);
    if(!finite(z))return;
    curve.push(project([...p,z]))
  }
  const top=abs(Math.cos(S.pitch))<.025;
  if(!top){
    poly([p0,...curve,p1,p0],color,1.6,'#ff8d3049');
    poly(curve,'#ff660f',3)
  }
  path(...p0.slice(0,2),...p1.slice(0,2),'#fff',6.5);
  path(...p0.slice(0,2),...p1.slice(0,2),color,3.6);
  const dx=p1[0]-p0[0],dy=p1[1]-p0[1],d=Math.hypot(dx,dy);
  if(d>36){
    g.save();g.translate(p1[0],p1[1]);g.rotate(Math.atan2(dy,dx));
    poly([[-1,0],[-15,-6],[-12,0],[-15,6]],null,0,color);g.restore()
  }
  circ(p0[0],p0[1],5.3,'white',color,2.5);circ(p1[0],p1[1],4.5,color,'white',1.6);
  if(prefs.labels){
    const centerX=(p0[0]+p1[0])/2,centerY=(p0[1]+p1[1])/2;
    chip(centerX,centerY,t,'#ae460c',abs(dx)>abs(dy)?'n':'e',true);
    if(d>35&&W>500){
      chip(p0[0],p0[1],inner+' = '+pretty(lo,3),'#ae460c',abs(dx)>abs(dy)?dx>0?'w':'e':dy>0?'n':'s');
      chip(p1[0],p1[1],inner+' = '+pretty(hi,3),'#ae460c',abs(dx)>abs(dy)?dx>0?'e':'w':dy>0?'s':'n')
    }
  }
  syncHTML(label,`<div class="slice-info"><b>${t}</b><span>${interval}</span></div>`+
    fact(S.polar?'本次内层积分（含 r）':'本次内层积分','≈ '+pretty(value,6))+
    '<div class="small">空心点是下限，实心点是上限。'+(S.polar?'沿射线累加时，面积元还要乘 r。':'固定 '+outer+'，先沿 '+inner+' 累加。')+'</div>')
}
