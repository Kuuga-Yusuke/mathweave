'use strict';
// A region is a set of points. Switching order changes *both* limits of integration.
// Every row stores exact bounds in the order (outer min, outer max, inner min, inner max).
const regionDefs={
  wedge:{name:'斜边三角形',eq:'x,y\\ge0,\\;2x+y\\le2',raw:'x+y',
    x:[0,1,'0','2-2x'],y:[0,2,'0','1-y/2'],r:[0,PI/2,'0','2/(2cos(q)+sin(q))']},
  quarter:{name:'四分之一圆',eq:'x,y\\ge0,\\;x^2+y^2\\le4',raw:'1',
    x:[0,2,'0','sqrt(4-x^2)'],y:[0,2,'0','sqrt(4-y^2)'],r:[0,PI/2,'0','2']},
  lens:{name:'抛物线与直线',eq:'x^2\\le y\\le2x',raw:'1+x/2',
    x:[0,2,'x^2','2x'],y:[0,4,'y/2','sqrt(y)'],r:[0,Math.atan(2),'0','sin(q)/cos(q)^2']},
  disk:{name:'圆盘',eq:'x^2+y^2\\le4',raw:'4-(x^2+y^2)',
    x:[-2,2,'-sqrt(4-x^2)','sqrt(4-x^2)'],y:[-2,2,'-sqrt(4-y^2)','sqrt(4-y^2)'],r:[0,TAU,'0','2']},
  square:{name:'正方形',eq:'|x|\\le2,\\;|y|\\le2',raw:'(x^2+y^2)/4',
    x:[-2,2,'-2','2'],y:[-2,2,'-2','2'],r:[0,TAU,'0','2/max(abs(cos(q)),abs(sin(q)))']},
  tri:{name:'等腰直角三角形',eq:'x,y\\ge0,\\;x+y\\le3',raw:'x+y',
    x:[0,3,'0','3-x'],y:[0,3,'0','3-y'],r:[0,PI/2,'0','3/(cos(q)+sin(q))']},
  unit:{name:'单位圆盘',eq:'x^2+y^2\\le1',raw:'1',
    x:[-1,1,'-sqrt(1-x^2)','sqrt(1-x^2)'],y:[-1,1,'-sqrt(1-y^2)','sqrt(1-y^2)'],r:[0,TAU,'0','1']},
  cap:{name:'圆外的上下两块',eq:'-1\\le y\\le1,\\;\\sqrt{1-y^2}\\le x\\le1',raw:'x/sqrt(x^2+y^2)',
    y:[-1,1,'sqrt(1-y^2)','1'],r:[-PI/2,PI/2,'1','1/max(cos(q),abs(sin(q)))'],
    split:'固定 x 后，竖线先穿过下块，离开区域，再穿过上块。必须拆成两个积分，不能把中间的空白也算进去。',parts:['0\\le x\\le1,\\quad -1\\le y\\le-\\sqrt{1-x^2}','0\\le x\\le1,\\quad\\sqrt{1-x^2}\\le y\\le1']},
  petal:{name:'玫瑰线一瓣',eq:'0\\le\\theta\\le\\pi/3,\\;0\\le r\\le\\sin 3\\theta',raw:'1',r:[0,PI/3,'0','sin(3q)']},
  ring:{name:'椭圆环扇形',eq:'1\\le x^2+y^2-xy\\le2,\\;0\\le\\theta\\le\\pi/3',raw:'1/(3x^2+y^2)',r:[0,PI/3,'1/sqrt(1-sin(q)cos(q))','sqrt(2/(1-sin(q)cos(q)))']}
};
const orderNames={x:'X 型',y:'Y 型',r:'极坐标'};
const zoneMode=()=>S.polar?'r':S.swap?'y':'x';
function rangeFields(data,mode){
  const [x1,x2,low,high]=data;
  return {x1,x2,low,high,polar:mode==='r',swap:mode==='y'}
}
const wedgeExample=examples.space.length;
for(const [k,mode,hint,steps] of [
  ['wedge','x','同一个三角形，为什么换序后数字不变？','X 型切片从 y = 0 到 y = 2 − 2x。|Y 型切片从 x = 0 到 x = 1 − y/2。|极坐标沿射线走到斜边。三种方法积 x+y 都得到 1。'],
  ['quarter','r','越靠外，小扇形的底边为什么越长？','俯视后比较外缘和圆心附近的网格。|同一个小角度对应弧长 r dθ。|被积函数取 1，累加的正是面积 π。'],
  ['unit','r','区域的面积与边界的长度是否相同？','被积函数为 1，积分是 π。|点「积分怎么选」进入曲线积分，看看单位圆周长为何是 2π。'],
  ['cap','y','竖着切出现两段时，怎么办？','选俯视观察弧形边界。|固定 y 只需一段。固定 x，要分开处理空白两侧的区间。']
]){
  const z=regionDefs[k];spatial('double','同域换序 · '+z.name,z.raw,hint,steps,{...rangeFields(z[mode],mode),scan:true,cut:40,n:12,scale:1.1})
}
function currentRegion(){
  const mode=zoneMode();
  // Recognize exact templates. Do not infer equality of regions from a few sampled points.
  const keys=compiled.models?.slice(1);
  if(!keys||keys.length<2)return null;
  const pair=keys.map(m=>m.numTex);
  for(const [key,z] of Object.entries(regionDefs)){
    let t=z[mode];if(!t||abs(S.x1-t[0])+abs(S.x2-t[1])>1e-12)continue;
    if(keys.every((m,j)=>!m.changed()&&S[m.key]===t[2+j]||pair[j]===toTex(parseMath(t[j+2]))))return {...z,key}
  }
  if(!S.polar&&keys.every(m=>!dependsOn(m.num,mode))){
    const [a,b]=compiled.bounds(S.x1);
    if(finite(a+b)&&a<b&&S.x1<S.x2){
      const x=mode==='x'?[S.x1,S.x2]:[a,b],y=mode==='x'?[a,b]:[S.x1,S.x2];
      return {name:'矩形',x:[...x,...y.map(toTexNumber)],y:[...y,...x.map(toTexNumber)],
        eq:toTex(x[0])+'\\le x\\le'+toTex(x[1])+',\\;'+toTex(y[0])+'\\le y\\le'+toTex(y[1])}
    }
  }
  return null
}
function toTexNumber(x){return toTex(x)}
function orderButtons(){
  return '<div class="order-tabs" role="radiogroup" aria-label="积分域的描述方法">'+Object.entries(orderNames).map(([k,name])=>`<label class="${k===zoneMode()?'selected':''}"><input type="radio" name="order" data-check="${k==='x'?'normal':k==='y'?'swap':'polar'}" ${k===zoneMode()?'checked':''}><b>${name}</b><small>${{x:'先积 y',y:'先积 x',r:'先积 r'}[k]}</small></label>`).join('')+'</div>'
}
function boundDisplay(k){return compiled.models.find(m=>m.key===k).numTex.replace(/(?<![a-z])q(?![a-z])/g,'\\theta ')}
function doubleTex(){
  return '\\int_{'+toTex(S.x1)+'}^{'+toTex(S.x2)+'}\\!\\int_{'+boundDisplay('low')+'}^{'+boundDisplay('high')+'}\\!'+(S.polar?'\\tilde f\\,r\\,dr\\,d\\theta':S.swap?'f\\,dx\\,dy':'f\\,dy\\,dx')
}
function updateDomainPanel(model){
  const box=$('zoneNow');if(!box)return;
  const key=[cache.meshKey,S.scan].join('/');
  if(box._boundSig===key)return;
  box._boundSig=key;
  const z=currentRegion(),mode=zoneMode(),note={x:'固定 x，竖着从下往上累加，再从左向右扫。',y:'固定 y，横着从左往右累加，再从下向上扫。',r:'固定 θ，从内圈沿射线向外，再增大角度。面积元含 r。'}[mode];
  syncHTML(box,'<div class="zone-now"><div class="between"><b>'+esc(z?.name||'自定义区域')+'</b><span>'+(model.invalid||!finite(model.intVal)?'请检查范围':'积分 ≈ '+pretty(model.intVal,6))+'</span></div>'+formula(doubleTex())+'<p>'+note+'</p></div>')
}
function domainStart(){
  return row(button('chooseRegion','shapes','切换积分域','outline grow')+button('integralMap','map','积分怎么选','light grow'),'study-row')+
    orderButtons()+'<div id="zoneNow"></div>'+
    row(button('scanStage:top','cubeTop','看底面','outline grow')+button('scanStage:cut','slice','看切片','outline grow')+button('scanStage:block','boxes','堆小柱','outline grow'),'study-row')
}
function useRegion(data,mode){
  stopMotion();saveUndo();
  if(modal.open)modal.close();
  Object.assign(S,rangeFields(data,mode),{part:'raw',scan:true});
  delete S.tunelow;delete S.tunehigh;
  render()
}
function requestOrder(mode){
  if(mode===zoneMode())return;
  stopMotion();const z=currentRegion();
  if(z?.[mode]){
    const v=getSpaceMesh().intVal;
    useRegion(z[mode],mode);
    const next=getSpaceMesh().intVal;
    if(finite(v+next)&&abs(v-next)<.0001*(1+abs(v)))toast('同一块区域，积分仍约为 '+pretty(v,5));
    else toast('积分域保持不变，请核对数值估计');
    return
  }
  // A horizontal section can be disconnected. Never relabel the old bounds as a new integral.
  paintPanel();requestDraw();
  const body=z?.split&&mode==='x'?'<h3>这里要分成上下两块</h3><p>'+z.split+'</p>'+z.parts.map(formula).join(''):'<h3>新方向的上下限需要重新确定</h3><p>这块区域暂未匹配到可直接转换的边界。先画出底面，确定每条切线段的起点、终点。有些区域需要拆开计算。</p>';
  showDialog('换成'+orderNames[mode],'<div class="stack study-proof">'+body+'<p class="small">保留当前积分域。也可只保留高度函数，换一块新区域后编辑上下限。</p></div><div class="dialog-foot">'+button('close','','保留原图','outline')+button('chooseRegion:'+mode,'shapes','另选积分域','light')+button('scanStage:top','cubeTop','俯视检查','primary')+'</div>',false,()=>requestOrder(mode))
}
function regionDialog(mode=zoneMode()){
  if(!orderNames[mode])mode=zoneMode();
  const cards=Object.entries(regionDefs).filter(([k,z])=>z[mode]).map(([k,z])=>'<button class="region-option" data-act="setRegion:'+k+':'+mode+'"><b>'+z.name+'</b>'+formula(z.eq)+'<small>'+Object.keys(orderNames).filter(n=>z[n]).map(n=>orderNames[n]).join(' · ')+'</small></button>').join('');
  showDialog('更换底面，保留高度函数','<div class="stack"><p class="small">选择一个积分域，试着用不同的方法描述它。高度函数不变，可用撤销回到当前图。</p><div class="row order-menu">'+Object.entries(orderNames).map(([k,v])=>button('chooseRegion:'+k,'',v,mode===k?'active grow':'outline grow')).join('')+'</div><div class="grid region-grid">'+cards+'</div></div>',true,()=>regionDialog(mode))
}
Object.assign(actions,{
  chooseRegion:regionDialog,
  setRegion(k,m){useRegion(regionDefs[k][m],m);Object.assign(S,{offX:0,offY:0,scale:1});requestDraw()},
  scanStage(k){
    if(modal.open)modal.close();stopMotion();saveUndo();
    Object.assign(S,{scan:k!=='block',blocks:k==='block',pitch:k==='top'?PI/2:.56,yaw:k==='top'?0:.68,offX:0,offY:0,scale:1.08});
    render()
  }
});


function slicePlot(){
  const m=cache.model;
  if(!m||m.invalid||!S.scan||S.insetOff||H<308){cache.cutBox=null;return}
  const narrow=W<540||H<525;
  const w=narrow?Math.min(W-84,248):clamp(W*.37,298,410),h=narrow?92:138;
  if(w<178){cache.cutBox=null;return}
  const left=narrow?10:20,top=H-h-(narrow?10:18);
  const x0=left+16,x1=left+w-16,y0=top+(narrow?30:40),y1=top+h-24;
  const t0=S.x1,t1=S.x2;cache.cutBox={left,top,w,h,x0,x1};
  let plot=m.sectionPlot;
  if(!plot){
    const samples=Array.from({length:145},(_,i)=>readSlice(i/144*100)?.value??NaN);
    if(!samples.every(finite)){cache.cutBox=null;return}
    const min=Math.min(0,...samples),max=Math.max(0,...samples);
    const areas=[0];
    for(let i=1;i<samples.length;i++)areas[i]=areas[i-1]+(samples[i]+samples[i-1])*(t1-t0)/288;
    plot=m.sectionPlot={min,max,samples,areas}
  }
  const {min,max,samples,areas}=plot;
  const x=t=>x0+(x1-x0)*t/100,y=v=>y1-(v-min)/(max-min||1)*(y1-y0);
  const line=samples.map((v,i)=>[x(i*100/144),y(v)]);
  const p=S.cut,last=readSlice(p);if(!last||!finite(last.value))return;
  const current=[x(p),y(last.value)],k=Math.floor(p*1.44+1e-10);
  const accumulated=areas[k]+(last.value+samples[k])*(p/100-k/144)*(t1-t0)/2;
  g.save();g.shadowColor='#14366817';g.shadowBlur=16;g.shadowOffsetY=3;
  rounded(left,top,w,h,13,'#fffffffa','#d4e1f5');g.restore();
  boundedLabel(S.polar?'含 r 的内层积分':'切片的有向面积',x0,top+(narrow?15:20),w*.52,'#22457a',narrow?11:14,'left',600);
  boundedLabel('累计 ≈ '+pretty(p===100&&finite(m.intVal)?m.intVal:accumulated,narrow?3:5),x1,top+(narrow?15:20),w*.47-8,'#1256dc',narrow?11:13,'right',600);
  path(x0,y(0),x1,y(0),'#a1b0c8',1.2);
  poly([[x0,y(0)],...line.slice(0,k+1),current,[current[0],y(0)]],null,0,'#2968ff24');
  poly(line,'#2864f6',2);
  path(current[0],y0,current[0],y1,'#ed6c1c',1.6,[4,3]);
  circ(...current,4.6,'#ef6e1b','white',1.5);
  boundedLabel(pretty(t0),x0,y1+12,w*.23,'#687c9c',11,'left');
  boundedLabel(last.outer+' = '+pretty(last.a,3),(x0+x1)/2,y1+12,w*.38,'#a74410',12,'center',600);
  boundedLabel(pretty(t1),x1,y1+12,w*.23,'#687c9c',11,'right')
}
function insideCutBox(p){
  const a=cache.cutBox;
  return a&&p.px>=a.left&&p.px<=a.left+a.w&&p.py>=a.top&&p.py<=a.top+a.h
}
function dragSlice(px){
  const a=cache.cutBox;if(!a)return;
  S.cut=+clamp((px-a.x0)/(a.x1-a.x0)*100,0,100).toFixed(3);updateRanges();requestDraw()
}
function describeDouble(){
  const m=zoneMode(),formulaText=doubleTex();
  const details=m==='x'?
   '外层 x 确定哪一片，内层 y 沿这一片从下往上走。先得到每一片的有向面积，再乘厚度 dx 累加。':m==='y'?
   '外层 y 确定哪一片，内层 x 沿这一片从左到右走。边界改成 x 关于 y 的函数。':
   '一小格的两边约为 dr 和 r dθ，所以面积元多了一个 r。橙色竖片只示意射线上的高度，左下蓝线才是乘过 r 的内层积分。';
  const z=currentRegion();
  showDialog('二重积分究竟在累加什么',`<div class="stack study-proof">
   <h3>1　先确定底面 D</h3><p>俯视 xy 平面。把 D 分成很多小格，每格取一点测高度。若高度为 1，累加的就是底面面积。</p>
   ${z?formula(z.eq):''}
   <h3>2　每一格贡献多少？</h3>${formula('\\Delta V\\approx f(x_i,y_i)\\,\\Delta A_i')}
   <p>高度非负时得到体积。低于底面的部分计负值。若 f 是每平方米的质量，积分就算薄片的总质量。</p>
   <h3>3　按${orderNames[m]}分组累加</h3>${formula(formulaText)}<p>${details}</p>
   ${m==='r'?formula('\\tilde f(r,\\theta)=f(r\\cos\\theta,r\\sin\\theta)')+formula('dA=r\\,dr\\,d\\theta'):''}
   <p>在连续、有界等常见条件下，积分域和被积函数不变，换序只改变分组方法。图中左下角给出每一片的贡献，拖动橙线可选切片。蓝色阴影表示已扫过的累积值。</p>
   <h3>如果只沿轮廓走呢？</h3><p>那就改用曲线积分。圆盘用一格一格的 dA 铺满，圆周用一段一段的 ds 拼成。</p></div>
   <div class="dialog-foot">${button('integralMap','map','比较各种积分','outline')+button('scanStage:cut','slice','回图看切片','primary')}</div>`)
}
actions.describeDouble=describeDouble;
