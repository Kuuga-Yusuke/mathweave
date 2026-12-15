'use strict';
// Append one workshop. The two guided examples keep their IDs, controls and URLs.
const lhDefaultTex='\\lim_{x\\to 0}\\frac{e^x-1-x}{x^2}';
cal('diff','洛必达法则 · 自定义极限','(exp(x)-1-x)/x^2',
 '分子、分母各求一次导后，为什么还要再检查？',
 '分别输入分子、分母和趋近值。可以填 π/2、√2、+∞ 或 −∞，也可以选择左右方向。用 x 作变量，三角函数按弧度计算。|每次只对分子、分母分别求导一次。先看当前比值，再切换到“分子分母”，观察两条曲线在靠近目标时的变化。|默认题第一次得到 (eˣ − 1)/(2x)，仍是 0/0 型。第二次得到 eˣ/2，极限为 1/2。拖动取样点比较相邻两步。|若两侧结果不同，双侧极限不存在。若导数比振荡或陷入循环，换用化简、夹逼等方法。图上的取样值只供观察。',
 {lh:'custom',lhNum:'exp(x)-1-x',lhDen:'x^2',lhAt:'0',lhSide:'both',lhCount:0,lhParts:false,
  lhX:1.25,x0:0,tool:'pick',spotlight:true,view:{x:0,y:.55,z:1}});
examplesEN.calc.push(['L’Hôpital’s rule · Custom limit','Why check the conditions again after taking the first derivatives?',
 'Enter the numerator, denominator and target. Try π/2, √2, +∞ or −∞, or pick a side. Use x as the variable and radians for angles.',
 'Differentiate each part once per step. Switch from the ratio to the two parts to see what happens to them near the target.',
 'In the starting problem the first step gives (eˣ − 1)/(2x), still 0/0. One more step gives eˣ/2, with limit 1/2. Drag the sample to compare neighbouring steps.',
 'Different left and right limits rule out a two-sided limit. If the new ratio oscillates or repeats, try simplifying or using a bound. Samples on the graph are for exploration.']);

const lhPresets=[
 ['连求两次','Two steps','exp(x)-1-x','x^2','0'],
 ['连求三次','Three steps','x-sin(x)','x^3','0'],
 ['从割线看极限','Two slopes','sin(x)','x','0'],
 ['趋近 π/2','At π/2','cos(x)','x-pi/2','π/2'],
 ['只从右边靠近','From the right','sqrt(x)','x','0','right'],
 ['左右不同','Different sides','abs(x)','x','0'],
 ['多项式与指数','Growth rates','x^2','exp(x)','+∞'],
 ['能一直洛吗？','An endless loop','exp(x)-exp(-x)','exp(x)+exp(-x)','+∞'],
 ['分母导数为零','Zero derivative','x','x+sin(x)','+∞'],
 ['导数比振荡','Oscillating ratio','x+sin(x)','x','+∞']
];
function lhCustomValidate(s,model){
 if(s.lh!=='custom'||s.raw!==model.raw||!lhValidX(s.lh,s.lhX)||typeof s.lhParts!=='boolean'||
    !['pick','pan'].includes(s.tool))throw Error();
 const study=lhStudy.build(s);
 if(lhBoundSample(s.lhX,study.at)!==s.lhX)throw Error();
 study.step(s.lhCount)
}
let lhLastProblem;
function lhChangeLesson(idx){
 if(S.lh==='custom'&&inLH())lhLastProblem=structuredClone(S);
 if(idx===lhStart+2&&lhLastProblem&&S.mod==='calc'&&!S.exam){
  stopMotion();saveUndo();S=structuredClone(lhLastProblem);render(true);return
 }
 openModule('calc',idx)
}
function lhProblem(){return compiled.lhStudy??=lhStudy.build(S)}
function lhCustomCaption(){
 const n=S.lhCount,at=lhProblem().at,row=lhProblem().step(n);
 return L('洛必达法则','L’Hôpital’s rule')+' · '+lhStepName(n)+'    ('+lhAlgebra.plain(row.f)+') / ('+lhAlgebra.plain(row.g)+')    x → '+at.raw+
  (at.side==='both'?'':at.side==='left'?'⁻':'⁺')+'    x = '+lhSampleText(S.lhX)
}
const lhStepName=n=>n?(english?'Step '+n:'第 '+n+' 次'):L('原式','Original');
function lhCustomPanel(){
 const at=lhProblem().at;
 const entry=(key,label,placeholder)=>`<input id="${key}" aria-label="${label}" aria-describedby="lhError" spellcheck="false" autocomplete="off" autocapitalize="off" enterkeyhint="done" maxlength="${key==='lhAt'?100:240}" placeholder="${placeholder}" value="${esc(S[key])}">`;
 const field=(id,label,hint)=>`<label><span>${label}</span>${entry(id,label,hint)}</label>`;
 const opts={both:L('双侧','Both'),left:L('左侧','Left'),right:L('右侧','Right'),plus:'+∞',minus:'−∞'};
 const side=finite(at.value)?at.side:at.value>0?'plus':'minus';
 return `<div class="lc-lab">
   <div class="lc-inputs">
    ${field('lhNum',L('分子','Numerator'),'sin(x)')}
    ${field('lhDen',L('分母','Denominator'),'x')}
    <div class="lc-target">
     <label><span>${K('x\\to')}</span>${entry('lhAt',L('趋近值','Target'),'0, π, ±∞')}</label>
     <select id="lhSide" aria-label="${L('趋近方向','Direction')}">${Object.entries(opts).map(([key,t])=>'<option value="'+key+'"'+(side===key?' selected':'')+'>'+t+'</option>').join('')}</select>
     ${button('lhCheck','check',L('检查','Check'),'light','',15)}
     ${ib('lhPresets','list',L('换一道题','Try another problem'),'outline',17)}
    </div>
    <p id="lhError" role="alert" hidden></p>
   </div>
   <div id="lhFormula" aria-live="polite" aria-atomic="true"></div>
   <div class="lh-actions" id="lhActions">
    ${button('lhStep:back','chevron-left',L('上一步','Back'),'outline grow')}
    ${button('lhStep:next','repeat-2',L('再洛一次','One more'),'primary grow')}
    ${ib('lhStep:origin','rotate-ccw',L('回到原式','Back to original'),'outline')}
   </div>
   <div id="lhSampleControl">${lhCustomSlider(at)}</div>
   <div class="lh-values" id="lhValues"></div>
  </div>`
}
function lhCustomSlider(at){
 const a=at.value,finitePoint=finite(a);
 const [lo,hi]=finitePoint?[at.side==='right'?a:a-3,at.side==='left'?a:a+3]:a>0?[0,12]:[-12,0];
 return slider('lhX','x',lo,hi,.01,L('取样','Sample'),false)+
  row(button('lhStep:closer','shrink',finitePoint?L('距离减半','Halve gap'):L('横坐标加倍','Double |x|'),'light grow','',16)+
   (at.side==='both'&&finitePoint?button('lhStep:flip','repeat-2',L('换侧','Switch side'),'outline grow','',16):'')+
   button('lhParts','chart-spline',S.lhParts?L('看比值','Ratio'):L('分子分母','Parts'),'outline grow','',16))
}
function lhFormError(e){
 const field=e.field||'lhNum',label=field==='lhAt'?L('趋近值','Target'):field==='lhDen'?L('分母','Denominator'):L('分子','Numerator');
 const help=e.message==='magnitude'?L('有限趋近值的绝对值不能超过一百万。','Use a finite target of magnitude at most one million.'):
  field==='lhAt'?L('请输入常数（如 0、π/2、√2）或 ±∞。','Use a constant such as 0, π/2, √2, or ±∞.'):
  e.message==='variable'?L('只支持变量 x 和常数 π、e。','Use only x and the constants π and e.'):
  e.message==='number'||e.message==='size'?L('请缩短表达式或数字。','Use a shorter expression or number.'):
  e.message==='unsupported'?L('这个运算暂不支持。','This operation is not supported yet.'):
  L('请检查括号、运算符和函数名。','Check parentheses, operators and function names.');
 const el=$('lhError');el.hidden=false;el.textContent=label+' · '+help+L(' 图中保留上次有效输入。',' Showing the last valid input.');
 $(field).setAttribute('aria-invalid','true');
 extra.lhInvalid=true;lhSyncButtons()
}
function lhReadForm(){
 const side=$('lhSide').value;
 return {lhNum:$('lhNum').value.trim(),lhDen:$('lhDen').value.trim(),lhAt:$('lhAt').value.trim(),
  lhSide:['plus','minus'].includes(side)?'both':side}
}
function lhApplyForm(force=false){
 if(!inLH()||S.lh!=='custom')return;
 clearTimeout(extra.lhPending);delete extra.lhPending;delete extra.lhInvalid;
 const form=lhReadForm();
 $('lhError').hidden=true;$('lhError').textContent='';
 for(const el of $$('.lc-inputs input'))el.removeAttribute('aria-invalid');
 let model;
 try{model=lhStudy.build(form)}catch(e){lhFormError(e);return}
 const at=model.at;
 form.lhSide=at.side;form.lhAt=at.raw;
 $('lhSide').value=finite(at.value)?at.side:at.value>0?'plus':'minus';
 if(document.activeElement!==$('lhAt')||force)$('lhAt').value=at.raw;
 if(Object.entries(form).every(([k,v])=>v===S[k])){lhSyncButtons();return}
 stopMotion();saveUndo();clearSnap();clearFloat();hover=null;
 Object.assign(S,form,{lhCount:0,tool:'pick'});
 compiled.lhStudy=model;delete extra.lhRatioView;
 const a=at.value;
 S.lhX=finite(a)?a+(at.side==='left'?-1.25:1.25):Math.sign(a)*2.25;
 if(finite(a)&&at.side==='both'&&model.step(0).info[1].code==='domain')S.lhX=a-1.25;
 lhCustomHome();
 const control=$('lhSampleControl');control.innerHTML=lhCustomSlider(at);
 stepInputs(control);updateRanges();redraw();persist()
}
function lhCustomStep(action){
 const model=lhProblem(),n=S.lhCount,row=model.step(n),a=model.at.value;
 if(extra.lhInvalid||extra.lhPending||action==='next'&&(row.code!=='ready'||n===Number.MAX_SAFE_INTEGER)||
    (action==='origin'||action==='back')&&!n)return;
 saveUndo();clearSnap();
 if(action==='next')S.lhCount++;
 if(action==='back')S.lhCount--;
 if(action==='origin')S.lhCount=0;
 if(['next','back','origin'].includes(action))lhCustomFollow();
 if(action==='closer'){
  if(finite(a)){
   const x=S.lhX===a?a+(model.at.side==='left'?-1:1):S.lhX;
   S.lhX=a+(x-a)/2
  }else S.lhX=Math.sign(a)*clamp(abs(S.lhX)*2,1,1e7);
  lhCustomFollow()
 }
 if(action==='flip'&&finite(a)&&model.at.side==='both'){S.lhX=clamp(2*a-S.lhX,-1e7,1e7);lhCustomFollow()}
 updateRanges();redraw();persist()
}
Object.assign(actions,{
 lhCheck(){lhApplyForm(true)},
 lhDetails(){
  if(document.body.classList.contains('folded'))setPanelMode('');
  requestAnimationFrame(()=>$('lhFormula')?.scrollIntoView({block:'center'}))
 },
 lhPresets(){
  const choices=lhPresets.map(([zh,en,f,g,t,s],i)=>{
   const tx=lhStudy.target(t,s||'both').tex;
   return `<button data-act="lhPreset:${i}"><span>${L(zh,en)}</span>${K('\\lim_{x\\to '+tx+'}\\frac{'+lhAlgebra.tex(lhAlgebra.parse(f))+'}{'+lhAlgebra.tex(lhAlgebra.parse(g))+'}')}</button>`
  }).join('');
  showDialog(L('选择一道极限题','Choose a limit'),'<div class="lc-presets">'+choices+'</div>',false,actions.lhPresets)
 },
 lhPreset(i){
  const [,,f,g,t,s]=lhPresets[i];
  modal.close();
  $('lhNum').value=f;$('lhDen').value=g;$('lhAt').value=t;$('lhSide').value=s||'both';
  if(S.lhNum===f&&S.lhDen===g&&S.lhAt===t&&S.lhSide===(s||'both')&&S.lhCount)lhCustomStep('origin');
  lhApplyForm(true)
 },
 lhJump(i){
  if(extra.lhInvalid||extra.lhPending||+i>=S.lhCount)return;
  stopMotion();saveUndo();clearSnap();S.lhCount=+i;lhCustomFollow();redraw();persist()
 },
 lhParts(){
  saveUndo();
  if(!S.lhParts)extra.lhRatioView={...S.view};
  else if(extra.lhRatioView)S.view=extra.lhRatioView;
  S.lhParts=!S.lhParts;lhCustomFollow();
  const el=$('lhSampleControl').querySelector('[data-act="lhParts"]');
  const text=S.lhParts?L('看比值','Ratio'):L('分子分母','Parts');
  el.querySelector('span').textContent=el.title=text;el.setAttribute('aria-label',text);
  clearSnap();redraw();persist()
 }
});
// Debounce unfinished formulae, but commit immediately on Enter, change or Check.
// A timer from a previous exercise must never overwrite a restored project.
document.addEventListener('input',e=>{
 if(!e.target.matches('.lc-inputs input')||e.isComposing)return;
 const field=e.target;
 clearTimeout(extra.lhPending);
 extra.lhPending=setTimeout(()=>{if(field.isConnected)lhApplyForm()},360);
 lhSyncButtons()
});
document.addEventListener('change',e=>{
 if(e.target.matches('.lc-inputs input'))lhApplyForm(true);
 if(e.target.id!=='lhSide')return;
 const side=e.target.value,field=$('lhAt');
 if(side==='plus'||side==='minus')field.value=side==='plus'?'+∞':'−∞';
 else{
  try{if(!finite(lhStudy.target(field.value,side).value))field.value='0'}catch{}
 }
 lhApplyForm(true)
});
document.addEventListener('keydown',e=>{
 if(!e.isComposing&&e.key==='Enter'&&e.target.matches('.lc-inputs input')){
  e.preventDefault();lhApplyForm(true)
 }
},true);

function lhSyncButtons(){
 const row=lhProblem().step(S.lhCount),locked=!!(extra.lhInvalid||extra.lhPending);
 for(const el of $$('[data-act^="lhStep:"]')){
  const id=el.dataset.act.split(':')[1];
  el.disabled=locked||(id==='next'&&(row.code!=='ready'||S.lhCount===Number.MAX_SAFE_INTEGER))||
   ((id==='back'||id==='origin')&&!S.lhCount)
 }
}
function lhLimitText(a){
 if(a?.issue==='domain')return L('无定义','Undefined');
 if(a?.lo!==undefined)return L('振荡','Oscillates');
 if(!a||Number.isNaN(a.v))return L('待定','Unknown');
 if(!finite(a.v))return a.v<0?'−∞':'+∞';
 return lhSampleText(a.v)
}
function lhFormTag(row){
 if(row.info.every(a=>a.form==='zero'))return '0/0';
 if(row.info.every(a=>a.form==='infinite'))return '∞/∞';
 return ''
}
function lhVerdict(row,n){
 const side=row.info.find(z=>z.code===row.code);
 const where=row.info.length<2||row.info[0].code===row.info[1].code?'':side?.d===-1?L('左侧','Left · '):L('右侧','Right · ');
 const other=L('不适用','Not applicable'),unclear=L('暂无法确认','Inconclusive');
 const unresolved=n?L(' 这一步不能判定原式极限。',' This does not settle the original limit.'):'';
 if(row.cycle&&row.code!=='cap'){
  const {period,exact}=row.cycle,prior=lhStepName(n-period);
  const hint=exact?L('回到','Back to ')+prior:L('与'+prior+'仅差一个公因子','Same ratio as '+prior+' up to a common factor');
  return [L('循环 · 周期 ','Loop · period ')+period,
   hint+L('。反复求导得不到答案，试试约分或同除以增长最快的项。','. Try cancelling factors or dividing by the fastest growing term.'),'loop']
 }
 switch(row.code){
  case 'ready':return [lhFormTag(row)+' · '+L('可以求导','Ready'),
   L('分子分母分别求导。还要看导数比有无极限。','Differentiate each part. The new ratio must still have a limit.'),'ready'];
  case 'direct':return [n?L('原式极限','Original limit'):L('无需洛必达','No rule needed'),
   n?L('本步的极限已确定，沿推导回到原式。','This limit carries back through the preceding steps.'):
    L('不属于 0/0 或 ∞/∞ 型，可直接求极限。','Neither 0/0 nor ∞/∞. Take the limit directly.'),'done'];
  case 'split':return [L('双侧极限不存在','Two-sided limit does not exist'),
   L('左极限 ','Left ')+lhLimitText(row.info[0].q)+L('，右极限 ',' · Right ')+lhLimitText(row.info[1].q)+L('。两侧不相等。','. The two sides disagree.'),'warn'];
  case 'domain':return [other,where+L('没有所需的实数定义区间。请检查函数或改选单侧。','No real interval on this side. Check the domain or try a one-sided limit.'),'warn'];
  case 'denominator':return [other,where+L('分母在附近恒为零或反复为零，不能作除数。','The denominator is zero throughout or repeatedly near the target.'),'warn'];
  case 'stationary':return [other,where+(side.dg.zeros?
   L('分母导数反复为零，不满足条件。','The denominator derivative keeps reaching zero.'):
   L('分母导数在附近恒为零，不满足条件。','The denominator derivative stays zero near the target.')),'warn'];
  case 'unsureSlope':return [unclear,where+L('不能确认分母和它的导数在去心邻域内都非零。','Cannot verify that the denominator and its derivative stay nonzero nearby.'),'warn'];
  case 'oscillation':return [other,L('有一项持续振荡，无法继续求导。','One part oscillates. Stop here.')+unresolved,'warn'];
  case 'other':return [other,L('当前比值不属于两种未定式。','The ratio is not one of the two indeterminate forms.')+unresolved,'warn'];
  case 'mixed':return [unclear,L('两侧条件不同，请切换到左侧或右侧分别检查。','The two sides need different checks. Select one side at a time.'),'warn'];
  case 'cap':return [L('先化简','Simplify first'),L('已连续求导 32 次。请化简后重新输入。','32 steps reached. Simplify and re-enter the expression.'),'warn'];
  case 'complex':return [unclear,L('求导式过长或超出符号求导范围。请先化简。','The derivative is too long or unsupported. Try simplifying first.'),'warn'];
  default:return [unclear,L('暂不能确认极限或可导条件。请先化简，图中数值仅供观察。','Limit or smoothness unresolved. Simplify first. Samples only illustrate behaviour.'),'warn']
 }
}
function lhEquation(at,row){
 const q=row.result;
 const value=!q?'':!finite(q.v)?'='+(q.v<0?'-':'+')+'\\infty':'='+lhAlgebra.tex(q.k);
 return '\\displaystyle\\lim_{x\\to '+at.tex+'}'+row.tex+value
}
function lhCustomWhy(row){
 const one=(label,a)=>{
  const values='f → '+lhLimitText(a.a)+'　g → '+lhLimitText(a.b);
  return '<div class="lc-side"><b>'+label+'</b><span>'+values+'</span></div>'
 };
 const info=row.info,lines=info.map(a=>one(info.length===1?L('趋近时','Limits'):a.d===-1?L('左侧','Left'):L('右侧','Right'),a)).join('');
 const cond=row.code==='ready'?L('在选定方向上，充分靠近目标时（不含目标点），两项都可导，分母和它的导数都不为零。','On each selected side sufficiently close to the target, both parts are differentiable and the denominator and its derivative are nonzero.'):'';
 const slope=row.dg!=null?formula("g'(x)="+lhAlgebra.tex(row.dg)):'';
 const ruleText=L('每一步都要先检查 0/0 或 ∞/∞ 型。满足可导和非零条件后，若导数比的极限存在或趋于正负无穷，原比值有相同极限。反过来不一定成立。','Check for 0/0 or ∞/∞ each time. Under the differentiability and nonzero conditions, a finite or infinite limit of the derivative ratio carries back to the original. The converse can fail.');
 return '<div class="lc-checks">'+section(L('本步判断','Step check'))+lines+slope+
  (cond?'<p class="small">'+cond+'</p>':'')+'</div>'+
  smartGroup(L('为什么能这样做？','Why does this work?'),'<p class="small">'+ruleText+'</p>')+
  smartGroup(L('输入与判断范围','Input and scope'),'<p class="small">'+
   L('用 x、π、e 及常用初等函数，可输入 LaTeX。三角函数使用弧度。趋近值可以是常数、0⁺、0⁻ 或 ±∞。暂停输入会自动检查，按回车立即检查。','Use x, π, e and elementary functions. LaTeX is supported. Angles are in radians. Enter a constant, 0⁺, 0⁻ or ±∞. Pause typing to check, or press Enter.')+
   '</p><p class="small">'+L('程序用符号规则检查常见情形，不能解决所有极限。图像与取样会有舍入误差。遇到未能判断的式子，可以先化简或分左右两侧尝试。','The symbolic checks cover common cases. Graphs and samples can round. For an unresolved limit, simplify or try the two sides separately.')+'</p>')
}
function lhShowStep(model,row,n){
 const [title,message,state]=lhVerdict(row,n);
 syncHTML($('lhFormula'),`<div class="lc-verdict ${state}">
   <div class="lc-heading"><b>${lhStepName(n)}</b><strong>${title}</strong></div>
   ${formula(lhEquation(model.at,row))}
   <p>${message}</p>
  </div>`);
 setReadout(lhCustomWhy(row));lhSyncButtons()
}
