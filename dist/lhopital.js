'use strict';
// Append to keep every saved example index stable. The lessons live under Derivatives.
const lhStart=examples.calc.length;
cal('diff','洛必达法则 · 从割线看极限','sin(x)/x',
 '把 Q 拖向原点。割线和切线的斜率会靠向哪个数？',
 '用弧度量角。把 Q 放在 (h, sin h)，割线 OQ 的斜率就是 sin h / h。h = 0 时，两点重合，原式没有定义。|把分子分母分别求导，得到 cos h / 1，恰好是 Q 处的切线斜率。切到“两条比值曲线”，比较同一横坐标下的两个数。|从左右两侧靠近 0，两个斜率都趋近 1。打开“平行切线”，在 O 和 Q 之间找一个切线平行于 OQ 的点。这一步解释了为什么极限相同。|这里以已知正弦的导数为前提。若求正弦的导数时用到了这个极限，就不能再靠这个导数证明原来的极限。',
 {lh:'sine',lhX:1.8,lhRatio:false,lhProof:false,x0:0,tool:'pick',spotlight:true});
examplesEN.calc.push(["L’Hôpital’s rule · Two slopes",'Drag Q towards the origin. Where do the two slopes meet?',
 'Use radians. At Q = (h, sin h) the slope of OQ is sin h / h. When h = 0 the points coincide and the quotient is undefined.',
 'Differentiate the numerator and denominator separately. The ratio cos h / 1 is the tangent slope at Q. Compare both ratios at the same horizontal coordinate.',
 'From either side, both slopes tend to 1. Show the parallel tangent between O and Q to see why the limits agree.',
 'We assume the derivative of sine is known. If that derivative relied on this limit, using it to prove the limit would be circular.']);
cal('diff','洛必达法则 · 能一直洛吗？','(exp(x)-exp(-x))/(exp(x)+exp(-x))',
 '点两次“再洛一次”。怎么又回到原式了？',
 '当 x 趋向正无穷时，分子分母都趋向正无穷。分别求导，注意 e⁻ˣ 的导数是 −e⁻ˣ。|两个式子交换了位置，再求导一次又回到原式。点“连续洛”，看同一个 x 对应的两个点在 y = 1 两侧来回跳。|一直求导只会循环。洛必达法则需要先知道导数比的极限，绕回起点并没有给出它的值。|点“跳出循环”。分子分母同除以 eˣ，剩下的 e⁻²ˣ 趋向 0。向右拖动取样点，两个比值都趋向 1。',
 {lh:'loop',lhX:.8,lhCount:0,lhExit:false,x0:0,tool:'pick',spotlight:true,view:{x:3.8,y:1.25,z:1}});
examplesEN.calc.push(["L’Hôpital’s rule · An endless loop",'Differentiate twice. Why are we back where we started?',
 'As x tends to positive infinity, both numerator and denominator tend to positive infinity. The derivative of e⁻ˣ is −e⁻ˣ.',
 'Numerator and denominator swap places. Repeat to return to the original. Run the loop and watch the point switch sides of y = 1 at fixed x.',
 'The rule requires a limit for the ratio of derivatives. Returning to the original expression leaves that limit undetermined.',
 'Break the loop. Divide both parts by eˣ so the only changing term is e⁻²ˣ. Drag right. This term tends to zero and both ratios tend to 1.']);

function inLH(s=S){
 return s.mod==='calc'&&s.type==='diff'&&!s.exam&&(s.index===lhStart||s.index===lhStart+1||s.index===lhStart+2)
}
function lhValidX(kind,x){
 return finite(x)&&(kind==='custom'?abs(x)<=1e7:kind==='loop'?x>=.2&&x<=8:abs(x)<=3)
}
function lhValidate(s,model){
 if(!inLH(s)){
  if(s.lh!==undefined)throw Error();
  return
 }
 if(model.lh==='custom')return lhCustomValidate(s,model);
 if(s.lh!==model.lh||s.raw!==model.raw||!lhValidX(s.lh,s.lhX)||
    !['pick','pan'].includes(s.tool)||s.lh==='loop'&&
    (!Number.isSafeInteger(s.lhCount)||s.lhCount<0||typeof s.lhExit!=='boolean')||
    s.lh==='sine'&&(typeof s.lhRatio!=='boolean'||typeof s.lhProof!=='boolean'))throw Error()
}
function lhExpression(loop,odd=false,solved=false){
 if(!loop)return '\\lim_{x\\to 0}\\frac{\\sin x}{x}';
 const a=solved?'1':'e^x',b=solved?'e^{-2x}':'e^{-x}',plus=a+'+'+b,minus=a+'-'+b;
 return '\\lim_{x\\to+\\infty}\\frac{'+(odd?plus:minus)+'}{'+(odd?minus:plus)+'}'+(solved?'=1':'')
}
function lhEntry(){
 return '<div class="lh-entry">'+section(L('洛必达法则','L’Hôpital’s rule'),button('lhOpen:custom','square-pen',L('自定义','Custom'),'lh-back','',15))+
  row(button('lhOpen:sine','chart-spline',L('从割线看极限','Two slopes'),'light grow')+
  button('lhOpen:loop','repeat-2',L('能一直洛吗？','Endless loop?'),'outline grow'))+'</div>'
}
function lhPanel(){
 const loop=S.lh==='loop',custom=S.lh==='custom';
 return '<div class="lh-panel">'+section(L('洛必达法则','L’Hôpital’s rule'),button('lhOpen:diff','arrow-left',L('导数实验','Derivatives'),'lh-back','',14))+
  '<div class="seg">'+button('lhOpen:sine','',L('0/0 · 看斜率','0/0 · Slopes'),loop||custom?'':'selected')+button('lhOpen:loop','',L('∞/∞ · 一直洛','∞/∞ · Loop'),loop?'selected':'')+
  button('lhOpen:custom','',L('自定义','Custom'),custom?'selected':'')+'</div>'+
  (custom?lhCustomPanel():
  '<div id="lhFormula"></div><div id="lhActions" class="lh-actions"></div>'+
  slider('lhX',loop?'x':'h',loop?.2:-3,loop?8:3,.01,loop?L('横坐标','Sample'):L('水平增量 · 弧度','Step in radians'),false)+
  (loop?'':row(button('lhStep:half','shrink',L('让 h 减半','Halve h'),'light grow')+button('lhStep:flip','repeat-2',L('换到另一侧','Other side'),'outline grow')))+
  '<div id="lhValues" class="lh-values"></div>')+'</div>'
}
function lhCurrent(){
 const loop=S.lh==='loop',odd=loop&&!!(S.lhCount%2);
 let badge='0/0',body;
 if(loop){
  badge=S.lhExit?L('同除','Divide by')+' eˣ':!S.lhCount?L('原式','Original'):
    (english?'Step '+S.lhCount:'第 '+S.lhCount+' 次')+' · '+(odd?L('倒数','Reciprocal'):L('回到原式','Original'));
  body=S.lhExit?L('分子分母同除以 eˣ。向右拖动，观察 e⁻²ˣ 怎样趋近 0。','Divide by eˣ above and below. Drag right to see e⁻²ˣ approach 0.'):
    L('e⁻ˣ 的导数是 −e⁻ˣ。上下各求一次导，分子和分母就会互换。','The derivative of e⁻ˣ is −e⁻ˣ. Differentiating both parts swaps them.')
 }else body=L('把 Q 拖向原点，比较割线 OQ 和 Q 处切线的斜率。','Drag Q towards the origin. Compare the slopes of OQ and the tangent at Q.');
 const eq=lhExpression(loop,odd,S.lhExit);
 syncHTML($('lhFormula'),'<div class="lh-equation'+(odd?' lh-odd':'')+'">'+K('\\displaystyle '+eq)+'<span class="lh-badge">'+badge+'</span></div><p class="small">'+body+'</p>');
 const auto=(key,label)=>button('lhAuto:'+key,anim?.lh===key?'pause':'play',anim?.lh===key?L('暂停','Pause'):label,'light grow');
 const buttons=loop?(S.lhExit?auto('right',L('向右逼近','Move right'))+button('lhExit','undo-2',L('回到循环','Back to loop'),'outline grow'):
   button('lhStep:next','repeat-2',L('再洛一次','One more'),'primary grow')+auto('loop',L('连续洛','Run loop'))+
   button('lhExit','corner-down-right',L('跳出循环','Break the loop'),'outline full')):
   auto('zero',L('逼近 0','Approach 0'))+button('lhFocus','zoom-in',L('局部放大','Zoom in'),'outline grow');
 syncHTML($('lhActions'),buttons);
 if(!loop)$('controls').querySelector('[data-act="lhStep:half"]').disabled=S.lhX===0
}
// The hole at 0 is part of the example. Use the continuous extension only for tracing.
const lhSinc=x=>x===0?1:Math.sin(x)/x;
const lhOriginal=x=>-Math.expm1(-2*x)/(1+Math.exp(-2*x));
function lhSample(){
 const x=S.lhX,loop=S.lh==='loop',a=loop?lhOriginal(x):x===0?NaN:lhSinc(x),b=loop?1/a:Math.cos(x);
 // acos rounds to 0 for very small h. Its first-order expansion keeps ξ strictly inside.
 const xi=loop||!x?null:abs(x)<1e-4?x/Math.sqrt(3):Math.sign(x)*Math.acos(a);
 return {x,a,b,xi,odd:loop&&!!(S.lhCount%2)}
}
function lhValue(v){
 if(!finite(v))return L('无定义','Undefined');
 if(v===1)return '1';
 if(abs(v-1)<.000000005)return '≈ 1';
 return pretty(v,abs(v-1)<.001?8:5)
}
const lhApprox=v=>lhValue(v).replace(/^≈ /,'');
function lhValues({x,a,b,xi,odd}){
 const loop=S.lh==='loop';
 const one=(c,label,v,active)=>'<div class="lh-number'+(active?' chosen':'')+'" style="--ink:'+c+'"><span>'+label+'</span><strong>'+lhValue(v)+'</strong></div>';
 let html=one(lhA,loop?'A(x) · '+L('原式','Original'):'sin h / h · '+L('割线','Secant'),a,loop&&!odd)+
  one(lhB,loop?'B(x) · '+L('倒数','Reciprocal'):'cos h · '+L('切线','Tangent'),b,odd);
 if(loop&&S.lhExit)html+=one(colors[3],'e⁻²ˣ',Math.exp(-2*x),false);
 if(!loop&&S.lhProof&&xi!=null)html+=one(colors[3],L('平行切点 ξ','Parallel at ξ'),xi,false);
 syncHTML($('lhValues'),html)
}


function lhExplanation(){
 const loop=S.lh==='loop';
 const conditions=smartGroup(L('什么时候能用？','When does the rule apply?'),'<p class="small">'+
  L('先确认是 0/0 或 ∞/∞ 型。在趋近的一侧，除趋近点外，分子和分母都可导，分母及其导数不为 0。若导数比有极限（包括正负无穷），原比值就有相同的极限。双侧极限要检查左右两侧。','Start with 0/0 or ∞/∞. On the side of approach, both functions must be differentiable away from the point, with the denominator and its derivative nonzero. If the ratio of derivatives has a limit, possibly infinite, the original ratio has that same limit. Check both sides for a two-sided limit.')+'</p>'+
  (loop?'':'<p class="small">'+L('这里假定已知正弦的导数。若求导时用过这个极限，就要另找方法证明它，避免循环论证。','We assume the derivative of sine is known. If it was found using this limit, prove the limit independently to avoid circular reasoning.')+'</p>'));
 if(loop)return section(S.lhExit?L('剩下的一项趋近 0','One term tends to 0'):L('两次求导后发生了什么？','What happens after two steps?'))+
  (S.lhExit?result(formula('e^{-2x}\\to 0\\quad\\Rightarrow\\quad \\frac{1\\pm0}{1\\mp0}=1')):
   result(formula('A\\xrightarrow{\\,1\\,}B\\xrightarrow{\\,2\\,}A')+
    L('两点的纵坐标互为倒数。每两次又回到原式，循环本身给不出极限。','The two values are reciprocals. Every two steps bring us back, so the loop alone gives no limit.')))+
  '<p class="small">'+L('只要 x > 0，就有 A(x) < 1 < B(x)。试着把 x 调大，看看两点如何靠拢。','For x > 0, A(x) < 1 < B(x). Increase x to see the two points close in.')+'</p>'+conditions;
 const info=S.lhProof&&!S.lhRatio?
    L('在 O 和 Q 之间，存在一点 ξ，紫色切线与橙色割线平行，故 sin h / h = cos ξ。当 h 趋近 0，夹在中间的 ξ 也趋近 0。','Somewhere between O and Q the purple tangent is parallel to OQ, so sin h / h = cos ξ. As h tends to zero, ξ must follow.'):
    L('上下分别求导，得到 cos x / 1。两个斜率在同一横坐标处通常不同，靠近原点时却都趋近 1。','Differentiating both parts gives cos x / 1. The slopes generally differ at a given x but tend to 1 together.');
 return section(L('两个斜率，一个极限','Two slopes, one limit'))+
  result(formula('\\lim_{x\\to 0}\\frac{\\sin x}{x}=\\lim_{x\\to 0}\\frac{\\cos x}{1}=1')+info)+
  '<p class="small">'+L('x = 0 时原式无定义。空心点表示缺少的函数值。','At x = 0 the quotient is undefined. The open circle on its graph marks the gap.')+'</p>'+conditions
}
// Shared sample, colours and display precision in the panel, on the canvas and in exports.
const lhA='#df581b',lhB='#00836d';
function lhDraw(){
 if(S.lh==='custom')return lhCustomDraw();
 const sample=cache.lh=lhSample(),loop=S.lh==='loop',ratio=!loop&&S.lhRatio;
 const pan=S.tool==='pan';
 const pick=tool('calcPick','crosshair',L('取点','Sample'),!pan),hand=tool('setCalcPan','hand',L('移动','Pan'),pan);
 const tools=loop?(S.lhExit?tool('lhAuto:right',anim?.lh==='right'?'pause':'play',anim?.lh==='right'?L('暂停','Pause'):L('向右','Right')):tool('lhStep:next','repeat-2',L('再洛一次','One more')))+tool('lhExit','corner-down-right',S.lhExit?L('回循环','Loop'):L('跳出','Break'),S.lhExit):
  tool('lhSwitch','chart-spline',ratio?L('看斜率','Slopes'):L('看比值','Ratios'),ratio,L('切换割线与两条比值曲线','Switch between slopes and the two ratios'))+
  (ratio?'':tool('lhParallel','equal',L('平行切线','Parallel'),S.lhProof));
 setToolbar('<div class="toolbar lh-toolbar">'+hand+pick+rule+tools+rule+snapTool()+'</div>');
 lhCurrent();lhValues(sample);setReadout(lhExplanation());
 if(loop)viewport(10.5,4.7);
 else viewport(8.65,4.5,ratio?.3:0);
 grid();
 if(loop)lhDrawLoop(sample);
 else if(ratio)lhDrawRatios(sample);
 else lhDrawSine(sample);
 setCursor(pan?'grab':hover&&handleAt(hover.px,hover.py)?'ew-resize':'crosshair')
}
function lhDrawSine({x,a,b,xi}){
 const q=Math.sin(x),px=G.x(x),py=G.y(q);
 if(x){
  poly([[G.cx,G.cy],[px,G.cy],[px,py]],lhA+'bb',1.6,lhA+'14',[5,4]);
  straight(a,0,lhA,2.6,[9,5]);
  if(abs(x*G.u)>93&&abs(q*G.u)>46){
   const d=9*Math.sign(x);
   poly([[px-d,G.cy],[px-d,G.cy-d],[px,G.cy-d]],lhA,1.3);
   if(prefs.labels){
    chip((px+G.cx)/2,G.cy,'h = '+pretty(x,4),lhA,x>0?'s':'n');
    chip(px,(py+G.cy)/2,'sin h',lhA,x>0?'e':'w')
   }
  }
 }
 straight(b,q-b*x,lhB,2.5);
 graphCurve(Math.sin,colors[0]);
 if(x)graphDot(0,0,colors[0],'',null,true);
 occupied.push([G.cx-9,G.cy-9,G.cx+9,G.cy+9]);
 const name=x?'Q  ('+pretty(x,4)+', '+pretty(q,4)+')':L('O = Q · 割线未定义','O = Q · No secant');
 grabDot(x,q,x?lhA:colors[0],name,'lhX',x<0?'sw':'ne');
 if(S.lhProof&&xi!==null){
  const y=Math.sin(xi);
  straight(a,y-a*xi,colors[3],2,[4,4]);
  segment(xi,0,xi,y,colors[3],1.35,[4,3]);
  graphDot(xi,y,colors[3],'ξ = '+pretty(xi,4),x<0?'se':'nw',true)
 }
 if(x&&prefs.labels)chip(G.cx,G.cy,'O','#354266',x>0?'nw':'se');
 curveName(Math.sin,colors[0],'y = sin x');
 if(prefs.labels&&W>=565){
  const sx=G.X(W*(x<0?.24:.77)),tx=G.X(W*(x<0?.75:.22));
  if(x)chip(G.x(sx),G.y(a*sx),L('割线','Secant')+'  '+lhValue(a),lhA,x>0?'nw':'se');
  chip(G.x(tx),G.y(q+b*(tx-x)),L('切线','Tangent')+'  '+lhValue(b),lhB,x>0?'ne':'sw')
 }
}
function lhGuide(x){
 straight(0,1,'#5f7195',1.6,[5,6]);
 segment(x,0,x,Math.max(1,cache.lh.b),colors[0]+'a0',1.7,[4,4]);
 if(prefs.labels&&W>420)chip(G.x(G.right-.13*(G.right-G.left)),G.y(1),'y = 1','#4d638c','n')
}
function lhDrawRatios({x,a,b}){
 lhGuide(x);
 graphCurve(lhSinc,lhA,3);graphCurve(Math.cos,lhB,2.6,[8,4]);
 occupied.push([G.cx-12,G.y(1)-12,G.cx+12,G.y(1)+12]);
 if(x){
  segment(x,a,x,b,'#415891',2);
  grabDot(x,a,lhA,(W<560?'sin h / h':'sin h / h  ≈ '+lhApprox(a)),'lhX',x>0?'ne':'nw');
  grabDot(x,b,lhB,(W<560?'cos h':'cos h  ≈ '+lhApprox(b)),'lhX',x>0?'se':'sw')
 }else grabDot(0,1,lhB,'cos 0 = 1','lhX','ne');
 circ(G.cx,G.y(1),x?6:10,x?'white':null,lhA,2.7);
 circ(G.cx,G.y(1),3,lhB);
 if(prefs.labels)chip(G.cx,G.y(1),L('0/0 · 无定义','0/0 · Undefined'),lhA,x>=0?'nw':'ne');
 curveName(lhSinc,lhA,'sin x / x');curveName(Math.cos,lhB,'cos x',1)
}
function lhDrawLoop({x,a,b,odd}){
 lhCycleDiagram(odd);
 const left=Math.max(0,G.left),right=G.right;
 if(right>left){
  const upper=[],lower=[];
  for(let i=0;i<=180;i++){
   const t=left+(right-left)*i/180,v=lhOriginal(t);
   lower.push([G.x(t),G.y(v)]);
   upper.push([G.x(t),Math.max(-H,G.y(1/Math.max(v,1e-12)))])
  }
  poly([...upper,...lower.reverse()],null,0,(odd?lhB:lhA)+'10');
  if(S.lhExit)graphCurve(t=>Math.exp(-2*t),colors[3],2.5,[4,4],left,right);
  graphCurve(lhOriginal,lhA,odd?2.1:3.7,odd?[7,4]:[],left,right);
  graphCurve(t=>t>0?1/lhOriginal(t):NaN,lhB,odd?3.7:2.1,odd?[]:[7,4],left,right)
 }
 lhGuide(x);
 segment(x,a,x,b,'#475b8f',2.3);
 grabDot(x,a,lhA,'A  ≈ '+lhValue(a),'lhX','se');
 grabDot(x,b,lhB,'B  ≈ '+lhValue(b),'lhX','ne');
 circ(G.x(x),G.y(odd?b:a),11.5,null,odd?lhB:lhA,2.4);
 if(S.lhExit)graphDot(x,Math.exp(-2*x),colors[3],'e⁻²ˣ ≈ '+lhValue(Math.exp(-2*x)),'se',true);
 if(prefs.labels){
  chip(G.x(x),G.cy,'x = '+pretty(x,4),colors[0],'s');
  if(W>500&&!S.lhExit)chip(G.x(x),G.y(1),odd?'B(x)':'A(x)',odd?lhB:lhA,'w',true)
 }
}

function lhFocusSample(){
 const v=abs(S.lhX)||.08;
 S.view={x:S.lhX/2,y:S.lhRatio?.7-(1-Math.cos(S.lhX))*.5:Math.sin(S.lhX)/2,z:clamp(2.8/v,1.25,4000)}
}
function lhKeepInView(playing=false){
 if(S.lh==='custom')return lhCustomFollow();
 if(!G||!W||!H)return;
 const loop=S.lh==='loop',v=S.view;
 const u=G.u,cx=v.x,cy=v.y+(!loop&&S.lhRatio?.3:0);
 const out=(x,y)=>abs(x-cx)*u>W/2-15||(y-cy)*u>H/2-62||(cy-y)*u>H/2-18;
 if(loop){
  if(out(S.lhX,lhOriginal(S.lhX))||playing&&out(8,1))resetView()
 }else if(out(S.lhX,S.lhRatio?lhSinc(S.lhX):Math.sin(S.lhX))||playing&&out(0,S.lhRatio?1:0))lhFocusSample()
}
function lhSelect(p){
 if(S.lh==='custom')return lhCustomPick(p);
 const loop=S.lh==='loop';
 let x=loop?clamp(p.x,.2,8):clamp(p.x,-3,3);
 const stops=loop?[1,2,3,4,5,6,7,8]:[0,-PI/2,PI/2],reach=p.touch?12:7;
 const stop=snapEnabled()&&!p.alt?stops.find(t=>abs(x-t)*G.u<=reach&&abs(x-t)<.13):undefined;
 if(stop!==undefined){
  x=stop;
  setSnap({x,y:loop?lhOriginal(x):S.lhRatio?lhSinc(x):Math.sin(x),label:loop?L('整数','Integer'):x===0?L('趋近点','Limit point'):x>0?'π/2':'−π/2'},'lhX',p.px,p.py)
 }else clearSnap();
 S.lhX=x;updateRanges();requestDraw()
}
function lhNext(){
 if(S.lhCount===Number.MAX_SAFE_INTEGER)S.lhCount=1;
 S.lhCount++
}
function lhAnimate(t){
 const d=anim;
 if(!inLH())return stopMotion();
 d.start??=t;
 const elapsed=t-d.start;
 if(d.lh==='loop'){
  // Increment once per beat, also after a background tab regains focus.
  if(elapsed>=1050){lhNext();d.start=t;requestDraw();persist()}
 }else{
  const u=clamp(elapsed/5000,0,1);
  S.lhX=d.lh==='zero'?d.from*(1-u)**3:d.from+(8-d.from)*u;
  updateRanges();requestDraw();
  if(u===1)return stopMotion()
 }
 playing=requestAnimationFrame(animate)
}
Object.assign(actions,{
 lhOpen(which){
  const idx=which==='diff'?examples.calc.findIndex(e=>e.type==='diff'):lhStart+(which==='custom'?2:Number(which==='loop'));
  if(S.index!==idx||!inLH())lhChangeLesson(idx)
 },
 lhStep(which){
  if(S.lh==='custom')return lhCustomStep(which);
  saveUndo();clearSnap();
  if(which==='next'){S.lhExit=false;lhNext()}
  if(which==='half')S.lhX=abs(S.lhX)<1e-9?0:S.lhX/2;
  if(which==='flip'){
   S.lhX=-(S.lhX||extra.lhFrom||1.8);
   // Mirror the magnified view along with the sample, even on a narrow screen.
   S.view.x*=-1;
   if(!S.lhRatio)S.view.y*=-1;
   lhKeepInView()
  }
  updateRanges();requestDraw();persist()
 },
 lhAuto(key){
  const pause=anim?.lh===key;stopMotion();clearSnap();
  if(pause)return;
  saveUndo();
  if(key==='zero'){
   S.lhX||=extra.lhFrom||1.8;
   extra.lhFrom=S.lhX
  }
  if(key==='right'&&S.lhX>=8)S.lhX=.8;
  if(key!=='loop')lhKeepInView(true);
  anim={lh:key,from:S.lhX};
  if(key==='loop')lhNext();
  playing=requestAnimationFrame(animate);requestDraw()
 },
 lhExit(){saveUndo();S.lhExit=!S.lhExit;requestDraw();persist()},
 lhParallel(){saveUndo();S.lhProof=!S.lhProof;requestDraw();persist()},
 lhSwitch(){saveUndo();S.lhRatio=!S.lhRatio;resetView()},
 lhFocus(){
  saveUndo();
  lhFocusSample();
  clearSnap();requestDraw();persist()
 }
});


// Keep the two fractions in fixed positions as the active ratio changes.
// Hide the comparison when zooming or panning would place it over the curves.
function lhCycleDiagram(odd){
 if(!prefs.labels||H<375)return;
 const small=W<620,w=small?258:410,h=small?78:108;
 const cx=(W+Math.max(0,G.x(1.6)))/2,left=Math.round(cx-w/2);
 const y=Math.round((G.y(1)+74-h)/2);
 if(left<G.x(1.4)||left+w>W-8||y<77||y+h>G.y(1.3)-12||!isFree(left,y,w,h))return;
 occupied.push([left-4,y-4,left+w+4,y+h+4]);
 const cy=y+h/2,dx=small?85:136;
 const caption=small?'12px "Segoe UI",sans-serif':'14px "Segoe UI","Microsoft YaHei",sans-serif';
 const equation='italic '+(small?'16':'21')+'px Georgia,serif';
 rounded(left,y,w,h,13,'#fffffff7','#dfe6f2');
 for(const flip of [false,true]){
  const mx=cx+(flip?dx:-dx),ink=flip?lhB:lhA,active=flip===odd,c=active?ink:'#596884';
  const half=small?37:59,offset=small?11:15;
  if(active)rounded(mx-half,y+6,half*2,h-12,9,ink+'10',ink+'87');
  const plus=S.lhExit?'1 + e⁻²ˣ':'eˣ + e⁻ˣ',minus=S.lhExit?'1 − e⁻²ˣ':'eˣ − e⁻ˣ';
  print(flip?'B(x)':'A(x)',mx,y+(small?18:24),c,'600 '+caption,'center');
  const mid=cy+(small?8:11);
  print(flip?plus:minus,mx,mid-offset,c,equation,'center');
  path(mx-half+9,mid,mx+half-9,mid,c,1.4);
  print(flip?minus:plus,mx,mid+offset,c,equation,'center')
 }
 if(S.lhExit){
  print('e⁻²ˣ → 0',cx,cy-12,colors[3],equation,'center');
  print(L('都趋近 1','Both → 1'),cx,cy+14,'#334e78',caption,'center')
 }else{
  const r=small?31:59;
  for(const dir of [-1,1]){
   const ty=cy-dir*(small?12:15),ink=dir>0?lhB:lhA,tip=cx+dir*r;
   path(cx-dir*r,ty,tip,ty,ink,1.7);
   poly([[tip-6*dir,ty-4],[tip,ty],[tip-6*dir,ty+4]],ink,1.7)
  }
  print(L(small?'上下求导':'分子分母分别求导',small?'Each part':'Differentiate each'),cx,cy,'#334e78',caption,'center');
  print(english?'Step '+S.lhCount:'第 '+S.lhCount+' 次',cx,cy+(small?25:34),odd?lhB:lhA,'600 '+caption,'center')
 }
}
