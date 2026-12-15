'use strict';
// Scalar and oriented integrals share the exact same curve / surface and camera.
variations.space={surface:'曲面',double:'二重积分',pathInt:'曲线积分',surfInt:'曲面积分',solid:'空间几何',param:'参数曲面'};
const isFieldType=()=>S.mod==='space'&&(S.type==='pathInt'||S.type==='surfInt');
const lineStudy=()=>S.type==='pathInt';
const vectorStudy=()=>S.measure==='vector';
const signStudy=()=>S.reversed?-1:1;
const surfBases={disk:'单位圆盘',square:'正方形',tri:'三角形'};
const pathSetup={X:'cos(t)',Y:'sin(t)',Z:'0',t0:0,t1:TAU,weight:'1+x/2',vx:'-y/2',vy:'x/2',vz:'0',measure:'scalar',reversed:false,cut:36,mesh:true,arrows:true,projection:true,pitch:.58,yaw:-.32,scale:1};
const surfSetup={raw:'1+x/2+y/2',baseZone:'disk',weight:'1',vx:'0',vy:'0',vz:'1',measure:'scalar',reversed:false,cut:52,mesh:true,arrows:true,projection:true,pitch:.5,yaw:.54,scale:1};
const studyIds={};
function fieldExample(key,kind,name,data,hint,steps){
  studyIds[key]=examples.space.length;
  example('space',kind,name,hint,steps,{...(kind==='pathInt'?pathSetup:surfSetup),...data})
}
fieldExample('wire','pathInt','圆环上不均匀的质量',{},'同样长的一小段，哪里更重？','密度是 1 + x/2，右边比左边重。蓝色竖带的高度表示密度。|每段贡献是密度乘弧长。反过来走，弧长和质量都不变。|改用第二类，同一条圆周变成力做功的路径。');
fieldExample('circle','pathInt','圆盘面积和圆周长',{weight:'1'},'绕单位圆走一圈，累加什么？','令密度为 1，沿圆周积分得到长度 2π。|回到二重积分，把同一个圆盘铺满得到面积 π。|切换到做功，向量场沿圆周切向，大小为 1/2，做功为 π。');
fieldExample('curl','pathInt','沿单位圆转一圈的功',{weight:'1',measure:'vector',yaw:0,pitch:PI/2},'绕圆的方向如何影响功？','紫色力场 F = (−y/2,x/2) 绕原点旋转。|逆时针走，力沿运动方向，功为 π。反向得到 −π。|用格林公式，旋度为 1，正向环流等于单位圆盘的面积。');
fieldExample('wind','pathInt','恒力绕一圈',{measure:'vector',vx:'1',vy:'0',weight:'1',yaw:0,pitch:PI/2},'路程大于零，为什么总功是零？','在恒定向右的力场中，向左走做负功，向右走做正功。|闭合路径的净水平位移为 0。|改成第一类，密度是 1，总量变成周长。');
fieldExample('parabola','pathInt','考研 · 沿抛物线的功',{X:'t',Y:'1-t^2',t0:-1,t1:1,weight:'1',vx:'y+cos(x)',vy:'2x+cos(y)',measure:'vector',reversed:true,pitch:1.08,yaw:0,cut:54},'为什么题目从右端开始走？','先把 x 设为 t，得到 dy = −2t dt。|从 (1,0) 到 (−1,0) 时 t 从 1 减到 −1。|积分为 4/3 − 2sin(1)。把行进方向反过来，结果变号。');
fieldExample('coil','pathInt','螺线上的密度与重力',{Z:'t/pi',weight:'1',vx:'0',vy:'0',vz:'-1',cut:68,pitch:.41,yaw:.24},'相同高度差，绕弯会改变重力做功吗？','第一类取密度 1，计算螺线的弧长。|切换到第二类，力指向负 z，功等于高度变化的相反数。|平面路径的竖带在空间曲线上改为着色的短弧，颜色表示密度。');
fieldExample('sheet','surfInt','倾斜的圆形薄片',{},'斜面的面积为何比影子大？','底面是单位圆盘，橙色格子投到地面后缩小了。|每个实际面元都是水平投影面积的 √1.5 倍，面积为 π√1.5。|切换到通量，用竖直向上的单位向量场，此时只计水平投影，通量为 π。');
fieldExample('flux','surfInt','水流穿过穹顶',{raw:'2-x^2-y^2',measure:'vector',cut:40},'曲面变弯，向上穿过的流量如何变化？','设水流竖直向上。在斜面较陡的位置，法向分量减小，但面积元增大。|两者相乘恰好抵消，因此通量等于单位圆盘面积。|翻转法向，结果变为负数。');
fieldExample('saddle','surfInt','鞍面的正负通量',{raw:'x^2-y^2',baseZone:'square',measure:'vector',vx:'1',vy:'0',vz:'0',cut:66},'风穿过鞍面，哪里流入，哪里流出？','风沿 x 正方向吹。向上取法向时，通量密度正比于 −2x。|关于 y 轴对称的格子贡献相消，通量是 0。|第一类取密度 1 会得到正的曲面面积。');
fieldExample('tent','surfInt','三角形上的薄膜',{baseZone:'tri',raw:'1-x/2-y/2',weight:'1+z',cut:72},'密度随高度变化，如何算薄膜质量？','投影三角形满足 x≥0，y≥0，2x+y≤2。|曲面上每一小片的质量约等于 (1+z) 乘实际面积。|三角形的底面积等于 1，薄膜的实际面积大于 1。');
const fieldLabels={raw:'高度',X:'x(t)',Y:'y(t)',Z:'z(t)',weight:'密度',vx:'分量 P',vy:'分量 Q',vz:'分量 R'};
function fieldSpec(key){
  const path='XYZ'.includes(key),height=key==='raw';
  const label=path?key.toLowerCase()+'(t)':height?'z':({weight:'\\rho',vx:'P',vy:'Q',vz:'R'})[key];
  return {label,vars:(path?'t':height?'xy':'xyz')+params,hint:path?'用 t 表示路径的参数。平面曲线可令 z(t) = 0。':height?'输入 z 关于 x、y 的表达式。':'可以用 x、y、z 表示空间位置，也可输入常数或含参函数。'}
}
function prepareField(){
  const keys=(lineStudy()?['X','Y','Z']:['raw']).concat(vectorStudy()?['vx','vy','vz']:['weight']);
  const models=keys.map(key=>{
    const path=['X','Y','Z'].includes(key),height=key==='raw',axes=path?'t':height?'xy':'xyz';
    return smartExpression(S[key],axes,height?'tune':'tune'+key,{key,name:fieldLabels[key],title:fieldLabels[key],...(height?{special:quadraticSurface}:{})})
  });
  setupModels(models);
  compiled.by=Object.fromEntries(models.map(m=>[m.key,m]))
}
function fieldDerivative(m,axis){
  const d=derivativeTree(m.num,axis);
  if(d!==null)return compileTree(d,m.axes).evalAt;
  return env=>slope(x=>m.fn({...env,[axis]:x}),env[axis])
}
const norm3=v=>Math.hypot(...v);
const scaled3=(v,k)=>v.map(z=>z*k);
const shifted3=(p,v,k=1)=>p.map((z,j)=>z+k*v[j]);
function fieldValue(p){
  const env={x:p[0],y:p[1],z:p[2]},m=compiled.by;
  return vectorStudy()?[m.vx.fn(env),m.vy.fn(env),m.vz.fn(env)]:m.weight.fn(env)
}
function pointRule(point,vector,scale){
  const jac=norm3(vector),unit=jac?scaled3(vector,signStudy()/jac):[0,0,0];
  const val=fieldValue(point),rate=vectorStudy()?dot3(val,unit):val;
  return {point,vector,unit,jac,val,rate,amount:rate*jac*scale,measure:jac*scale}
}
function pathStudyData(){
  const keys=['X','Y','Z'],ms=keys.map(k=>compiled.by[k]),ds=ms.map(m=>fieldDerivative(m,'t'));
  const dt=S.t1-S.t0;
  function at(s){
    const t=(S.reversed?S.t1:S.t0)+signStudy()*dt*s,env={t},pt=ms.map(m=>m.fn(env)),vel=ds.map(d=>d(env));
    return {...pointRule(pt,vel,dt),s,t}
  }
  let n=480,points=[],running=[0],distance=[0],total=0,length=0,coarse=0,bad=!(S.t0<S.t1);
  let min=Infinity,max=-Infinity,mag=0,flat=true;
  for(let i=0;i<=n;i++){
    const cur=at(i/n);points.push(cur);
    const {point,amount,rate,measure}=cur;
    if(!finite(point.reduce((a,b)=>a+b,0)+amount+rate+measure)||Math.max(...point.map(abs))>1e6)bad=true;
    if(abs(point[2])>1e-10)flat=false;
    min=Math.min(min,rate);max=Math.max(max,rate);mag=Math.max(mag,vectorStudy()?norm3(cur.val):abs(rate));
    if(i){
      const prev=points[i-1],mid=at((i-.5)/n);
      total+=(prev.amount+4*mid.amount+amount)/(6*n);length+=(prev.measure+4*mid.measure+measure)/(6*n);
      if(i%2===0)coarse+=(points[i-2].amount+4*prev.amount+amount)/(3*n);
      running.push(total);distance.push(length)
    }
  }
  const uncertain=abs(total-coarse)>1e-5*(1+abs(total));
  return {n,points,running,distance,total,length,min,max,flat,mag,at,bad:bad||!finite(total+length),uncertain}
}
function baseMap(u,v){
  if(S.baseZone==='disk')return [v*Math.cos(TAU*u),v*Math.sin(TAU*u),TAU*v];
  if(S.baseZone==='tri')return [u,2*(1-u)*v,2*(1-u)];
  return [2*u-1,2*v-1,4]
}
function sheetStudyData(){
  const m=compiled.by.raw,dx=fieldDerivative(m,'x'),dy=fieldDerivative(m,'y');
  const flat=(u,v)=>{let [x,y]=baseMap(u,v);return [x,y,m.fn({x,y})]};
  function at(u,v){
    const [x,y,scale]=baseMap(u,v),env={x,y},z=m.fn(env);
    return {...pointRule([x,y,z],[-dx(env),-dy(env),1],scale),scale,u,v}
  }
  const a=S.baseZone==='disk'?40:22,b=S.baseZone==='disk'?13:22;
  let cells=[],bad=false,min=Infinity,max=-Infinity,mag=0,midSum=0;
  const rows=Array.from({length:a+1},(_,i)=>Array.from({length:b+1},(_,j)=>flat(i/a,j/b)));
  for(let i=0;i<a;i++)for(let j=0;j<b;j++){
    const pts=[rows[i][j],rows[i+1][j],rows[i+1][j+1],rows[i][j+1]];
    const o=at((i+.5)/a,(j+.5)/b);
    if(!finite(o.rate+o.jac)||pts.some(p=>p.some(x=>!finite(x)||abs(x)>1e6)))bad=true;
    min=Math.min(min,o.rate);max=Math.max(max,o.rate);mag=Math.max(mag,vectorStudy()?norm3(o.val):abs(o.rate));
    midSum+=o.amount/(a*b);cells.push({...o,pts,id:i*b+j,i,j})
  }
  const count=cells.length,run=[0],samples=64;
  function quad(n){
    let integral=0,area=0,prev;
    for(let i=0;i<=n;i++){
      let inner=0,patch=0;
      for(let j=0;j<=n;j++){
        const k=(j===0||j===n?1:j%2?4:2)/(3*n),p=at(i/n,j/n);
        inner+=p.amount*k;patch+=p.measure*k
      }
      const w=(i===0||i===n?1:i%2?4:2)/(3*n);
      integral+=inner*w;area+=patch*w;
      if(n===samples&&i)run.push(run[i-1]+(inner+prev)/(2*n));
      prev=inner
    }
    return [integral,area]
  }
  const [total,area]=quad(samples),[coarse]=quad(32);
  const uncertain=abs(total-coarse)>1e-4*(1+abs(total));
  return {cells,rows,count,a,b,base:S.baseZone==='disk'?PI:S.baseZone==='tri'?1:4,area,total,midSum,min,max,mag,at,uncertain,bad:bad||!finite(total+area)}
}
function fieldData(){
  const sig=JSON.stringify([S.type,S.measure,S.reversed,compiled.modelSig,S.t0,S.t1,S.baseZone,compiled.models.map(m=>m.numTex)]);
  if(cache.fieldSig!==sig){
    cache.field=lineStudy()?pathStudyData():sheetStudyData();cache.fieldSig=sig;extra.pick=null
  }
  return cache.field
}


function fieldPanel(){
  const line=lineStudy(),vec=vectorStudy();
  const mode=line?{scalar:'第一类 · 弧长',vector:'第二类 · 做功'}:{scalar:'第一类 · 面积',vector:'第二类 · 通量'};
  let body='<div class="learn-tabs">'+seg('measure',mode)+'</div>'+
    row(button('fieldCases','shapes','换个例子','outline grow')+button('integralMap','map','积分怎么选','light grow'),'study-row')+
    '<div id="fieldNow"></div>'+
    row(button('flipOrientation','arrow-left-right',line?'反向走':'翻转法向','outline grow')+button('fieldWhy','book-open','看图解','light grow'),'study-row')+
    slider('cut','位置',0,100,.1,line?'沿路径的进度 %':'选中面元的序号 %')+
    '<div id="fieldPoint"></div>';
  if(line){
    body+=section('路径 L',button('walkEnd','flag','到终点','tiny'))+
      eq('X','x(t)=')+eq('Y','y(t)=',colors[2])+eq('Z','z(t)=',colors[3])+
      pair(num('t0','参数下限 α'),num('t1','参数上限 β'))
  }else{
    body+=section('曲面 Σ 的投影区域')+seg('baseZone',surfBases)+eq('raw','z=')
  }
  body+=(vec?section(line?'力场 F = (P, Q, R)':'流场 F = (P, Q, R)')+
    eq('vx','P=',colors[3])+eq('vy','Q=',colors[3])+eq('vz','R=',colors[3]):
    section(line?'线密度 ρ(x,y,z)':'面密度 ρ(x,y,z)',button('unitWeight','','设为 1','tiny'))+eq('weight','\\rho=',colors[2]))+
    modelPanel(true)+
    (vec?check('arrows',line?'显示沿途的力':'显示各处的流速'):line?check('mesh','显示密度分段'):'')+
    (line?'':check('mesh','显示面元网格')+check('projection','显示底面投影'))+
    '<p class="small">点选图上的'+(line?'路径':'小格')+'读取局部贡献。拖动空白旋转，按住 Shift 拖动平移。箭头为示意，准确数值见面板。</p>';
  if(line&&!inWorkDemo())body+=button('exam:g25-14','notebook-pen','考研真题 · 沿抛物线做功','outline full');
  return body
}
function fieldCaseMenu(){
  const items=Object.entries(studyIds).filter(([key,i])=>examples.space[i].type===S.type).map(([key,i])=>{
    const e=examples.space[i];
    return `<button class="region-option" data-act="fieldCase:${key}"><b>${e.name}</b><span class="measure-badge">${e.data.measure==='vector'?'第二类':'第一类'}</span><small>${e.hint}</small></button>`
  }).join('');
  showDialog(lineStudy()?'曲线积分实验':'曲面积分实验','<div class="grid region-grid">'+items+'</div>')
}
function flipOrientation(){
  stopMotion();saveUndo();S.reversed=!S.reversed;
  if(lineStudy())S.cut=100-S.cut;
  render();toast(vectorStudy()?(lineStudy()?'行进方向反转，功变号':'法向反转，通量变号'):(lineStudy()?'同一条路径，弧长积分不变':'同一张曲面，面积积分不变'))
}
function fieldWhy(){
  const line=lineStudy(),vec=vectorStudy();
  const index=+vec+2*(+!line);
  const content=[
    ['第一类曲线积分 · 对弧长','把一根弯曲的细线分成许多小段。每段质量约等于线密度乘这一段的实际长度。密度取 1，就得到弧长。','ds=\\sqrt{(x\\prime)^2+(y\\prime)^2+(z\\prime)^2}\\,dt',
      '\\int_L\\rho\\,ds=\\int_\\alpha^\\beta\\rho(\\mathbf r(t))\\,\\|\\mathbf r\\prime(t)\\|\\,dt',
      '参数按从小到大排列。速度向量取的是长度，换方向不会把长度变成负数。对于平面曲线，竖带用高度表示密度。空间曲线用短弧的颜色表示密度。'],
    ['第二类曲线积分 · 对坐标','想象沿路推一辆车。只算力在前进方向上的分量。顺着走做正功，逆着走做负功，垂直时不做功。','dW=P\\,dx+Q\\,dy+R\\,dz=\\mathbf F\\cdot\\mathbf T\\,ds',
      '\\int_L \\mathbf F\\cdot d\\mathbf r=\\int_{t_{\rm start}}^{t_{\rm end}} (Px\\prime+Qy\\prime+Rz\\prime)\\,dt',
      'T 是有向单位切向量。P、Q、R 在路径上的点取值。dx、dy、dz 都带方向，沿同一条路折返会让功变号。平面曲线 z 固定时 dz 为零。'],
    ['第一类曲面积分 · 对面积','把一张弯曲的薄膜分成许多小片。每片质量约等于面密度乘真实面积。密度取 1，就得到曲面的总面积。','z=g(x,y),\\quad dS=\\sqrt{1+g_x^2+g_y^2}\\,dA',
      '\\iint_\\Sigma\\rho\\,dS=\\iint_D\\rho(x,y,g)\\sqrt{1+g_x^2+g_y^2}\\,dx\\,dy',
      '橙色格子在曲面上，虚线落到地面的影子是 dA。斜面比它的水平投影大。面积是标量，改变朝向不会改变这片膜的质量。'],
    ['第二类曲面积分 · 对坐标','想象一张渔网放在水里。只有穿过网面的速度分量贡献流量。沿法向为正，反向为负，沿面掠过为零。',
      '\\mathbf n\\,dS=\\pm(-g_x,-g_y,1)\\,dx\\,dy',
      '\\iint_\\Sigma\\mathbf F\\cdot\\mathbf n\\,dS=\\pm\\iint_D(-Pg_x-Qg_y+R)\\,dA',
      '取向上法向用正号，向下用负号。P、Q、R 代入曲面上的点。也可以写成下面的坐标投影形式，每项使用有向投影面积。']
  ][index];
  const [title,lead,first,second,last]=content;
  const sym=line?'s':'S',dir=line?'\\mathbf T':'\\mathbf n';
  const bridge=vec?'沿'+(line?'切':'法')+'向的投影相当于给第一类积分换了一个带符号的密度。':'第二类把密度换成向量在指定方向上的投影。换向后，投影变号。';
  const extraTerm=index===3?formula('\\iint_\\Sigma P\\,dy\\,dz+Q\\,dz\\,dx+R\\,dx\\,dy'):'';
  showDialog(title,`<div class="stack study-proof">
    <h3>一小${line?'段':'片'}怎么算</h3><p>${lead}</p>${formula(first)}
    <h3>再把贡献加起来</h3>${result(formula(second))}<p>${last}</p>${extraTerm}
    <h3>两类之间有什么联系</h3>${formula('\\rho_{\\text{有效}}=\\mathbf F\\cdot'+dir+',\\qquad dI=\\rho_{\\text{有效}}\\,d'+sym)}<p>${bridge}</p>
    <p class="small">假设路径分段光滑、曲面光滑且可定向，被积函数连续。只在密度非负时把第一类积分称为质量。这里的曲面用单值高度函数表示。</p>
    </div><div class="dialog-foot">${button('integralMap','map','积分怎么选','outline')+button('switchMeasure','repeat-2',vec?'比较第一类':'比较第二类','primary')}</div>`,true)
}
function fieldTopText(d,p,partial){
  const line=lineStudy(),vec=vectorStudy();
  const heading=line?(vec?'全程做功':'沿线累积'):(vec?'总通量':'曲面累积');
  const oriented=line?(S.reversed?'反向':'正向')+'  t  '+pretty(S.reversed?S.t1:S.t0,3)+' → '+pretty(S.reversed?S.t0:S.t1,3):'法向'+(S.reversed?'朝下':'朝上');
  const expr=line?(vec?'\\int_L P\\,dx+Q\\,dy+R\\,dz':'\\int_L\\rho\\,ds'):(vec?'\\iint_\\Sigma\\mathbf F\\cdot\\mathbf n\\,dS':'\\iint_\\Sigma\\rho\\,dS');
  let key=[cache.fieldSig,S.measure,S.reversed].join('|');
  const box=$('fieldNow');
  if(box&&box._sig!==key){
    box._sig=key;
    let info=line?(vec?'只累加力沿前进方向的分量。':'把每段弧长乘上线密度，再相加。'):(vec?'只累加穿过曲面的法向分量。':'把每片真实面积乘以面密度，再相加。');
    syncHTML(box,'<div class="zone-now"><div class="between"><b>'+heading+'</b><span>'+oriented+'</span></div>'+formula(expr+'\\approx '+texNum(d.total,6))+'<p>'+info+(vec?'反向后结果变号。':'反向后结果不变。')+'</p></div>'+
      (d.uncertain?result('两次细分结果有差异，请检查光滑性和积分范围。',true):'')+
      (!vec&&d.min<0?result('密度出现负值，此时是带符号的累积量。',true):''))
  }
  syncHTML($('fieldPoint'),studyList('fieldRead',line?[
    ['参数 t',pretty(p.t,4)],[vec?'切向分量':'密度 ρ',p.jac?pretty(p.rate,4):'速度为零'],['已累积',pretty(partial,5)]]:
    [['面积比 dS/dA',pretty(p.jac,4)],[vec?'法向分量':'密度 ρ',pretty(p.rate,4)],['本格约贡献',pretty(p.amount/d.count,5)]]));
  const xyz=a=>'('+a.map(x=>pretty(x,3)).join(', ')+')';
  setReadout(section('当前'+(line?'路径点':'小格中心'))+fact('坐标',xyz(p.point))+
    (vec?fact(line?'力 F':'流速 F',xyz(p.val)):'')+
    (line?fact('速度大小 |r′(t)|',pretty(p.jac,5))+fact('整条路径的弧长',pretty(d.length,6)):fact('投影面积',pretty(d.base,6))+fact('真实曲面面积',pretty(d.area,6))+fact('小格中点求和',pretty(d.midSum,6)))+
    (vec?fact(line?'单位切向 T':'单位法向 n',p.jac?xyz(p.unit):'未定义'):'')+
    result(formula(line?(vec?'dW=(\\mathbf F\\cdot\\mathbf T)\\,ds':'dI=\\rho\\,ds'):(vec?'d\\Phi=(\\mathbf F\\cdot\\mathbf n)\\,dS':'dI=\\rho\\,dS'))+
      (vec?'绿色表示正贡献，橙色表示负贡献。紫色箭头表示向量场。':'当密度为 1 时，积分就等于'+(line?'弧长。':'曲面面积。')))+
      '<p class="small">数值积分结果为近似值。'+(line?'沿参数经过同一段多次时会分别计算。':'面元按行扫描。总积分独立数值计算，与小格求和有细微差别。')+'</p>')
}
Object.assign(actions,{
  flipOrientation,fieldWhy,fieldCases:fieldCaseMenu,
  fieldCase:key=>openModule('space',studyIds[key]),
  switchMeasure(){modal.close();actions.seg('measure',vectorStudy()?'scalar':'vector')},
  walkEnd(){stopMotion();saveUndo();S.cut=100;updateRanges();requestDraw();persist()},
  unitWeight(){if(S.frozen)return toast('请先解锁参数');saveUndo();S.weight='1';delete S.tuneweight;render()}
});
