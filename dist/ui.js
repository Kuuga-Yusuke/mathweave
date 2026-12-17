'use strict';
const $=id=>document.getElementById(id), $$=(sel,el=document)=>[...el.querySelectorAll(sel)];
const canvas=$('graph'), g=canvas.getContext('2d',{alpha:false}), modal=$('modal'), popup=$('popup');
const mobile=()=>matchMedia('(max-width:760px)').matches;
let S=fromExample('plot'),saved={},prefs={snap:true,grid:true,axis:true,labels:true,coords:true,minor:true},undos=[],redos=[],anim=null,drag=null,hover=null,frame=0,playing=0,compiled={},cache={},extra={},noticeTimer,toastTimer;
const pages={},actions={},numLabels=['A','B','C','D','E','F','G','H'];
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const icons={
  ...Object.fromEntries(['cubeTop','cubeFront','cubeSide'].map((id,index)=>[id,
    ['M12 2 22 7 12 12 2 7Z','M2 7 12 12V22L2 17Z','M12 12 22 7V17L12 22Z'].map((d,i)=>`<path d="${d}" stroke-width="1.4" fill="currentColor" fill-opacity="${i===index?.75:.045}"/>`).join('')
  ])),
  integral:'<path d="M6 20c5 4 6-3 6-8S13 0 18 4"/>',
  tangent:'<path d="M3 20 20 3M4 4c1 11 7 17 16 16"/><circle cx="9" cy="14" r="2" fill="currentColor"/>',
  cross:'<path d="m3 5 18 14M3 19 21 5"/><circle cx="12" cy="12" r="3" fill="white" stroke-width="2"/>',
  line:'<path d="M3 21 21 3"/><circle cx="7" cy="17" r="2.2" fill="white"/><circle cx="17" cy="7" r="2.2" fill="white"/>',
  wave:'<path d="M2 14Q6 1 12 12T22 10" stroke-width="2.4"/>',
  point:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none"/>',
  adjust:'<path d="M2 17C7 17 5 6 12 6s4 11 10 11"/><rect x="9.5" y="3.5" width="5" height="5" rx=".7" fill="white"/><circle cx="6" cy="13" r="2.2" fill="white"/>'
};
const iconCache={};
function I(name,size=18){
  if(!name)return '';
  const key=name+size;if(iconCache[key])return iconCache[key];
  let markup=icons[name];
  if(!markup){
    const id=name.split('-').map(v=>v.charAt(0).toUpperCase()+v.slice(1)).join('');
    let data=lucide.icons[id]||lucide.icons.CircleHelp;
    markup=data[2].map(([tag,o])=>'<'+tag+' '+Object.entries(o).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('');
  }
  return iconCache[key]=`<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${markup}</svg>`;
}
const mathCache=new Map();
function K(s){
  if(english&&han.test(s))s=s.replace(/[\u3400-\u9fff]+/g,tr);
  if(!mathCache.has(s)){
    if(mathCache.size>460)mathCache.clear();
    mathCache.set(s,katex.renderToString(s,{throwOnError:false,strict:false,trust:false,output:'htmlAndMathml',maxSize:12,maxExpand:400}));
  }
  return mathCache.get(s)
}
const button=(act,icon,label='',cls='',title='',size=18)=>`<button data-act="${esc(act)}" class="${cls}" title="${esc(tr(title||label))}" aria-label="${esc(tr(title||label))}">${I(icon,size)}${label?'<span>'+esc(tr(label))+'</span>':''}</button>`;
const ib=(act,icon,title,cls='',size=18)=>button(act,icon,'','icon-only '+cls,title,size);
const rule='<span class="rule"></span>';
const fact=(name,v)=>`<div class="fact"><span>${name}</span><b>${v}</b></div>`;
const formula=s=>'<div class="formula">'+K(s)+'</div>';
const result=(s,warn=false)=>'<div class="result'+(warn?' warning':'')+'">'+s+'</div>';
const legend=arr=>'<div class="legend">'+arr.map(([c,label])=>`<span><i style="--color:${c}"></i>${label}</span>`).join('')+'</div>';
const row=(s,cls='')=>'<div class="row '+cls+'">'+s+'</div>';
const section=(title,right='',cls='')=>`<div class="between section-head ${cls}"><h2>${title}</h2>${right}</div>`;
function get(path,o=S){return path.split('.').reduce((o,k)=>o?.[k],o)}
function set(path,val,o=S){const xs=path.split('.');let k=xs.pop();for(let part of xs)o=o[part];o[k]=val}
function seg(key,opts,val=get(key),cls=''){
  return `<div class="seg ${cls}">`+Object.entries(opts).map(([k,label])=>button('seg:'+key+':'+k,'',english&&k==='area'?'Integral':label,k===val?'selected':'')).join('')+'</div>'
}
function check(key,label,checked=get(key)){return `<label class="check">${label}<input type="checkbox" data-check="${key}" ${checked?'checked':''}></label>`}
function slider(key,label,min,max,step=.1,detail='',play=true,customValue,spoken=''){
  const voice=spoken||label,display=label.includes('_')||label==='ω'||label==='φ'?K(label.replace('ω','\\omega ').replace('φ','\\varphi ')):label.length===1?K(label):label;
  const v=customValue??get(key), m=key.startsWith('p.');
  if(m&&S.ranges[label])[min,max,step]=S.ranges[label];
  if(finite(v)){min=Math.min(v,min);max=Math.max(v,max)}
  return `<div class="slider"><div class="slide-top"><div class="var">${play?ib('play:'+key,anim?.key===key?'pause':'play','播放或暂停 '+voice,'play',14):''}${display}${detail?'<span>'+detail+'</span>':''}${m?ib('range:'+label,'sliders-horizontal','调整参数范围','',15):''}</div>
  <input class="val" data-num="${key}" value="${fmt(v,6)}" aria-label="${esc(voice)} 的数值" autocomplete="off"></div>
  <div class="slide-bar"><span>${pretty(min,2)}</span><input type="range" aria-label="调节 ${esc(voice)}" min="${min}" max="${max}" step="${step}" data-range="${key}" value="${v}" style="--v:${(v-min)/(max-min)*100}%"><span>${pretty(max,2)}</span></div></div>`
}
function num(key,label){return `<label class="field">${label}<input data-num="${key}" value="${fmt(get(key),7)}" aria-label="${label}" autocomplete="off"></label>`}
function pair(...fields){return '<div class="grid '+(fields.length===3?'three':'')+'">'+fields.join('')+'</div>'}
function areaInput(key,label){return `<label class="field">${label}<textarea rows="${key==='ma'||key==='mb'?3:2}" data-text="${key}" spellcheck="false">${esc(get(key))}</textarea></label>`}
function eq(key,prefix='',color=colors[0]){
  const smart=modelEq(key,prefix,color);if(smart)return smart;
  let value;try{let tx=toTex(parseMath(get(key)));if(S.type==='polar'||S.mod==='space'&&S.polar&&['low','high'].includes(key))tx=tx.replace(/(?<![a-z])q(?![a-z])/g,'\\theta ');value=K(prefix+tx)}catch{value=esc(get(key))}
  return `<div class="equation"><span class="swatch row" style="--color:${color};justify-content:center">${I('wave',17)}</span><button class="math-btn" data-act="edit:${key}" title="编辑公式（支持 LaTeX）">${value}</button>${ib('edit:'+key,'square-pen','编辑公式')}</div>`
}
function points(list,type='locate',limit=20,reading=v=>pointReading(v,4)){
  return '<div class="points">'+list.slice(0,limit).map((v,i)=>`<button data-act="${type}:${i}" title="定位到此点"><span class="letter" data-no-i18n>${esc(v.name||String.fromCharCode(65+i))}</span><span class="grow">${reading(v)}</span>${I('locate',16)}</button>`).join('')+'</div>'
}
function tool(act,ic,label,active=false,title){return button(act,ic,label,active?'active':'',title,18)}
function toolbar(str){return '<div class="toolbar">'+str+'</div>'}
const variableLabels={a:'振幅',b:'频率系数',c:'相位',d:'纵向平移'};
function guide(){
  const e=examples[S.mod][S.index];
  let art='<svg class="art" viewBox="0 0 120 86" fill="none" aria-hidden="true">';
  for(let i=0;i<16;i++)art+=`<path d="M 2 ${80-i*1.3} C 45 ${103-i*1.1} 52 ${8+i*3.3} 87 ${25+i*3.1} S 129 ${10+i*4} 135 ${4+4*i}" stroke="#6f9afa" stroke-width=".8" opacity="${.28+i*.037}"/>`;
  if(S.card!=null&&formulaCards[S.card])return cardTip();
  if(S.custom)return button('examples','book-open','浏览绘图示例','outline full');
  return `<button class="tipcard" data-act="lesson">${art}</svg><b>${I('lightbulb',17)}探索提示</b><span class="question">${esc(e.hint)}</span><span class="moretip">查看思路 ${I('chevron-right',14)}</span></button>`
}
function toast(msg){$('toast').textContent=msg;$('toast').className='show';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').className='',2600)}
function notice(msg,timeout=0){clearTimeout(noticeTimer);$('notice').textContent=msg;if(timeout)noticeTimer=setTimeout(()=>notice(''),timeout)}
function closeMenu(){popup.hidden=true;popup.innerHTML=''}
function menu(anchor,content,align='right'){
  if(!popup.hidden&&popup.anchor===anchor){closeMenu();return}
  popup.anchor=anchor;popup.innerHTML='<div class="menu">'+content+'</div>';popup.hidden=false;localize(popup);
  const r=anchor.getBoundingClientRect(),h=popup.offsetHeight,w=popup.offsetWidth;
  popup.style.left=clamp(align==='right'?r.right-w:r.left,8,innerWidth-w-8)+'px';
  popup.style.top=clamp(r.bottom+7+h<innerHeight?r.bottom+7:r.top-h-7,8,innerHeight-h-8)+'px'
}
function showDialog(title,content,wide=false,rebuild){
  closeMenu();stopMotion();modal.className=wide?'wide':'';
  modal.innerHTML=`<div class="dialog-head"><h2>${esc(title)}</h2>${langInDialog(title,rebuild)}${ib('close','x','关闭', '',20)}</div><div class="body">${content}</div>`;
  localize(modal);stepInputs(modal);if(!modal.open)modal.showModal();modal.scrollTop=0
}
function exampleLibrary(mod=S.mod){
  showDialog('示例库',`<div class="exlayout"><div class="exlist">${Object.entries(modules).map(([m,[label,ic]])=>button('gallery:'+m,ic,label,m===mod?'active':'')).join('')}</div><div id="gallery"></div></div>`,true);
  gallery(mod)
}
function gallery(mod){
  $$('.exlist button').forEach(b=>b.classList.toggle('active',b.dataset.act==='gallery:'+mod));
  let body=button('formulaCards:'+Object.keys(modules).indexOf(mod),'braces','LaTeX 试绘卡 · 一键载入','light full');
  for(const [k,label] of Object.entries(variations[mod])){
    if(mod==='kit'&&k==='stats')continue;
    body+='<h3>'+label+'</h3><div class="grid">';
    examples[mod].map((e,i)=>({e,i})).sort((a,b)=>Number(!!b.e.data.spotlight)-Number(!!a.e.data.spotlight)||Number(!!b.e.data.checkmark)-Number(!!a.e.data.checkmark)).forEach(({e,i})=>{
      if(e.type!==k)return;
      const raw=e.data.raw||e.data.curves?.[0]?.raw;
      let preview='';if(e.data.lh)preview=formula(e.data.lh==='custom'?lhDefaultTex:lhExpression(e.data.lh==='loop'));
      else if(raw)try{preview=formula(toTex(parseMath(raw)))}catch{}
      body+=`<button class="excard" data-act="load:${mod}:${i}"><b>${e.name}</b>${preview}<span class="small">${e.hint}</span></button>`
    });body+='</div>'
  }
  $('gallery').innerHTML=body;$('gallery').scrollTop=0
}
function learningMap(){
  showDialog('学习地图',Object.entries(modules).map(([m,[name,icon,level,explain]])=>`<button data-act="switch:${m}" class="module-card full"><i>${I(icon,22)}</i><span><b>${name}</b><small>${explain}</small></span><em>${level}</em></button>`).join('')+'<hr style="border:0;border-top:1px solid var(--line)">'+button('help','circle-help','使用帮助与快捷键','full'))
}
function lesson(){
  const e=examples[S.mod][S.index];
  showDialog(e.name,`<div class="stack"><h2 class="blue">${e.hint}</h2><div class="steps">${e.steps.map(s=>'<p>'+s+'</p>').join('')}</div><p class="small">思路对应本例的初始公式。修改过公式时，可重新载入后再试。</p></div><div class="dialog-foot">${button('load:'+S.mod+':'+S.index,'rotate-ccw','重载本例','outline')+button('close','', '回到画布','primary')}</div>`)
}
function help(){
  showDialog('第一次使用数境',String.raw`<div class="stack help-text"><h3>先试试动手改变图像</h3><p>在直角坐标页点一个表达式框，参数和图上的控制点会一起切换。拖动彩点调形，拖空白处平移视图。点铅笔编辑公式，点锁固定曲线。点播放键观察参数变化，点数值可精确输入。</p>
  <p>在「标尺」里打开水平标尺或竖直标尺。上下或左右拖动虚线，观察交点坐标。靠近极值点、零点或间断点时会吸附。按住 Alt 可暂时关闭吸附。</p>
  <h3>${L('边拖边读公式','Watch the formula change')}</h3><p>${L('点选曲线、移动控制点或调整参数时，彩色标签会显示当前公式。松开后它会自动淡出。在「调形」模式中拖动曲线，灰色虚线标出拖动前的位置。可以在显示设置里分别关闭标签和虚线。','Select a curve, drag a handle or move a slider to see the current formula. The label fades after you let go. In Adjust mode a dashed line marks the previous curve. You can turn off the label and the preview separately in display settings.')}</p>
  <p>${L('拖到一半想放弃？松手前按 Esc 可恢复原值。触屏上改用双指缩放，也会撤回尚未完成的拖动。','Press Esc before releasing to cancel a drag. On a touch screen, adding a second finger to zoom also cancels the unfinished adjustment.')}</p>
  <p>${L('选「调形」后可切到「仅水平」或「仅竖直」。向右平移 2 个单位，就是把原式中的 x 换成 x − 2。自由拖动时，按住 Shift 可以临时锁定移动方向。','In Adjust mode, choose Horizontal or Vertical to move along one axis. Moving right by 2 replaces x with x − 2 in the original formula. Hold Shift during a free drag to constrain the direction temporarily.')}</p>
  <h3>${L('吸附与还原','Snap and reset')}</h3>
  <p>${L('在函数绘图或微积分中，靠近零点、极值、不可导点、分界或间断位置时出现绿色标记。触屏可点磁铁开关，键盘可按住 Alt 临时略过。也可以直接输入数字。','A green marker identifies nearby zeros, extrema, corners and breaks. Toggle the magnet or hold Alt to bypass snapping. Typed values always take priority.')}</p>
  <p>${L('小房子或数字键 0 仅恢复视角，公式、参数和推导进度都保留。面板上的还原按钮把本例或本题重置到初始状态，可以撤销。','The house button or 0 restores just the view. Reset in the panel restores the original example or question. You can undo this action.')}</p>
  <h3>${L('绘制分段函数','Draw a piecewise function')}</h3>
  <p>${L('点「分段」逐行填写函数与条件，也可粘贴 LaTeX 的 cases 环境。用分号或换行分段，例如','Choose Cases to fill in the expressions and conditions, or paste a LaTeX cases environment. Separate branches by semicolons or newlines, for example')} <code>-x, x&lt;0; x^2+1, x≥0</code>。${L('空心点表示这一段不取该值，实心点表示实际函数值。','Open dots indicate excluded values. Filled dots give actual function values.')}</p>
  <h3>${L('快速找回公式','Recall an expression')}</h3>
  <p>${L('点公式框里的「历史输入」，搜索并点选最近确认过的公式。可再次修改，点「确认」或「添加并绘制」才会应用。「撤回填入」能找回刚才的草稿。','Open History in the formula editor. Search for a confirmed expression and pick it to edit. Confirm to draw, or use Restore draft to recover your previous input.')}</p>
  <p>${L('在输入框里用 Alt + ↑ 和 Alt + ↓ 翻阅适用的历史。最近 30 条保存在当前浏览器，可单独删除或清空。','In the editor use Alt + ↑ or Alt + ↓ to browse compatible inputs. The last 30 are saved in this browser. Remove one entry or clear the list at any time.')}</p>
  <h3>${L('微积分与等高线','Calculus and contours')}</h3>
  <p>${L('拖动 Q 或割线靠近 P 会吸附到 h = 0，此时差商无定义。点「隐藏割线」可单看切线。泰勒展开可用上下箭头或直接输入 0 至 10 的整数改阶数。','Drag Q or the secant towards P to snap to h = 0, where the difference quotient is undefined. Choose Hide secant to isolate the tangent. Use the arrows to step through Taylor orders, or enter an integer from 0 to 10.')}</p>
  <p>${L('在三维函数或参数曲面的「图像样式」选颜色、纯等高线或两者叠加。点俯视，再选一条等高线，比较图上同一高度的位置。','Choose Colour, Contours or Both for a surface or parametric surface. Switch to Top view, then pick a contour to find other points at that height.')}</p>
  <h3>在图上作图</h3><p>点曲线读取坐标。选“直线”后点两次，选“切线”后点曲线。切点可拖动，双击画布可复位。双指捏合或滚轮缩放。三维图支持按住 Shift 或右键平移。</p>
  <h3>${L('解析几何画板','Geometry board')}</h3>
  <p>${L('点「输入方程」，每行写一条，例如 x²+y²=25 和 y=3。「添加并绘制」保留原图，「单独绘制」只画本次输入，可撤销。输入 x²+y²+2ax−4ay−10a=0，拖动 a 可看配方与临界值。','Open Equation and enter x²+y²=25 and y=3 on separate lines. Add keeps existing objects. Draw alone replaces them and can be undone. Try x²+y²+2ax−4ay−10a=0 and vary a to see the completed square and boundary values.')}</p>
  <p>${L('点「按参数作图」，试试三点定圆、两点定直线或五点定圆锥曲线。点选画布中的图形，切换侧栏下拉框里的表达式，拖动相应参数。重合位置可反复点选。','Choose Construct to draw a circle through three points, a line through two or a conic through five. Pick a graph, switch form in its dropdown and adjust the new parameters. Tap repeatedly where graphs meet to cycle between objects.')}</p>
  <p>${L('「画直线」支持点两处或拖动。「量角器」可选两条直线，也可选 x 轴或 y 轴。「只看弦」隐藏圆或椭圆外的延长部分。点「圆的定理」可拖动圆周上的点，返回时保留画板。','Draw line by tapping twice or dragging. For Protractor, choose two lines or select an axis. Chord only hides the extensions beyond a circle or ellipse. Circle lab lets you move points around the circle and return to your board.')}</p>
  <p>${L('点「定点」填坐标或在图上取点。画割线后点「联动连线」，把定点与两个交点相连。改割线斜率，连线会跟着动。可在 2018 全国Ⅰ卷理科第 19 题里试「转动焦点弦」。','Choose Point and enter coordinates or tap the graph. Draw a secant and choose Link to point. Both lines follow their intersections. Try the rotating focal chord in 2018 Paper I, Science Q19.')}</p>
  <p>${L('双击圆心、焦点或顶点设置坐标。拖动紫色焦点时保持焦轴方向，靠近整数时自动吸附。按参数作图可输入离心率。选中线条按 Delete 删除，可撤销。','Double-click a centre, focus or vertex to set coordinates. Drag foci along the axis with integer snapping. Construct also accepts eccentricity. Select a line and press Delete to remove it. Undo restores it.')}</p>
  <p>${L('点击标签能改点名，拖动标签能避开图线。「绘图调整」可改颜色、线型、线宽和方程标注。画布底部可单独开关点名、交点坐标、特殊点坐标、顶点坐标、弦长和角度。','Click a label to rename the point. Drag the label to reposition it. Style changes colour, stroke, width and equations. Use the six buttons to toggle names, intersection coordinates, key points, vertices, chord lengths and angles separately.')}</p>
  <h3>${L('解析几何读点','Reading coordinates in Geometry')}</h3>
  <p>${L('鼠标靠近曲线或直线就能读坐标。绿色圆环表示吸附到特殊点。选择「作切线」时只吸附曲线上的点。拖动橙色控制点可以让直线经过焦点、中心或顶点，也能吸附到相切的位置。按住 Alt 临时取消吸附。','Hover over a line or a conic for a coordinate readout. A green ring marks a snapped point. The tangent tool uses only points on the conic. Drag a line handle through a focus, centre or vertex, or toward a tangent. Hold Alt to bypass snapping.')}</p>
  <h3>${L('找点、调曲线和比较两条曲线','Find a point, adjust a curve and compare')}</h3>
  <p>${L('极坐标、参数方程与隐式曲线都有「特殊点」列表。选圆心或焦点时，P 留在曲线上。若多次经过同一点，可点不同的参数值比较各次的方向。','Use Key points in Polar, Parametric or Implicit graphs. Selecting a centre or focus leaves P on the curve. Where the path visits a point more than once, select a parameter value to see the direction on that visit.')}</p>
  <p>${L('选「保留参照」固定一条橙色曲线。再选「调曲线」拖动彩色点，观察交点。拖动时靠近原点、坐标轴、辅助线或整数刻度会轻轻吸附。用「直线」点两处作辅助线，拖紫点靠近相切位置。','Choose Keep copy to fix the orange curve. Use Adjust to drag the coloured handles and look for intersections. Handles snap near the origin, axes, lines and integers. Choose Line and tap twice. Drag a purple handle towards a tangent.')}</p>
  <p>${L('能从公式算出精确坐标时，面板会同时列出根式或分数和近似小数。可在「图像设置」中关闭「优先显示精确坐标」。','Where the formula yields a simple radical or fraction, the panel also shows a decimal approximation. Turn off Prefer exact coordinates in Graph settings for decimals alone.')}</p>
  <h3>${L('复变函数的模高曲面','Modulus of a complex function')}</h3>
  <p>${L('按住鼠标中键上拖升起曲面，下拖回到平面。也可以点「模高曲面」或调节「立体展开」。底面是输入 z，高度表示输出的模，颜色表示辐角。拖动旋转，按住 Shift 拖动平移，点曲面读取数值。','Drag with the middle button up or down, choose 3D modulus, or use the Lift slider. The plane shows z, height shows the output modulus and hue shows its argument. Drag to rotate, Shift-drag to pan and tap to read the value.')}</p>
  <h3>从参数读图</h3><p>点画布上的曲线或左侧彩色图标切换参数。一次函数有斜率和纵截距，对数函数有底数和真数系数。相位旁的 π 按钮可选常见弧度。点叠层图标用灰色虚线对照原图。新输入的同名字母默认独立，面板可切换联动。</p>
  <p>展开「平移图像」试试 h = 2 与 v = 1。横向替换为 x−2，竖向整体加 1。拖点或改值后，用曲线旁的重置按钮恢复参数。</p>
  <h3>切换坐标与轨迹</h3><p>函数绘图面板顶部可切换直角坐标、极坐标、参数方程和隐式曲线。直接粘贴 <code>\rho=4\cos\theta</code>、<code>x=4cos(t); y=2sin(t)</code> 或 <code>x²+y²=9</code> 也可自动切换。</p>
  <p>在极坐标或参数方程中，拖动 P、拖动对照图，或播放参数。点工具栏的网格按钮切换直角、极坐标、叠加三种网格。点「看转换推导」或「消去参数」查看方程和适用范围。切换后的完整隐式曲线可能比原轨迹长。</p>
  <p>点「示例库」里的「LaTeX 试绘卡」，能把整组公式和参数直接带到画布。想练坐标变换，可在真题里选择「极坐标与参数方程」。</p>
  <h3>输入公式</h3><p>可以粘贴 <code>\frac{1}{2}x^2</code>、<code>\sqrt{1+x^2}</code> 或直接写 <code>a sin(bx)</code>。点「模板」选择常见式子，修改后再确认。用括号明确函数的范围，如 <code>sin(2x)</code>。支持 π、e、绝对值、ln、log(x,2)、exp、asin、sinc、if(x&lt;0,-x,x) 等。ln 和单参数 log 都指自然对数，三角函数默认用弧度。</p>
  <h3>${L('用真题练思路','Explore an exam problem')}</h3>
  <p>${L('按年份、考点或题型筛选。打开「完整题库」也能查基础集合、统计与概率题。点「选项思路」或「分问思路」中的标签，先看提示，再点「看演示」跳到对应步骤。可手动翻步或自动播放。查看思路不会提交答案。','Filter by year, topic or type. Use Full bank for basic sets, statistics and probability. Open Option hints or Hints by part, then choose View to jump to the relevant steps. Step through or play automatically. Reading a hint never submits an answer.')}</p>
  <p>${L('「自测」可以单独练习关键的一步。作答和自测分别记录，出错时会加入待复习。用书签可以手动移除。','Use Quiz to test a key step separately. Answers and quiz results are saved independently. Mistakes join the review list. Use the bookmark to remove them.')}</p>
  <h3>从定积分到曲线、曲面积分</h3><p>在微积分或三维空间点「积分地图」，先比较圆周和圆盘。定积分中切到「牛莱定理」可拖动两图共用的游标。曲线积分与曲面积分可以保持同一条路径或同一张曲面，只改变积分类型和方向。</p>
  <h3>移动积分切片</h3><p>在三维空间的二重积分中打开“沿积分域移动切片”，切到俯视再点进度旁的播放键。橙线从空心点指向实心点，标出内层积分的起点和终点。转动视角可以看到截面。</p>
  <h3>${L("常用快捷键","Shortcuts")}</h3><p><kbd>0</kbd> ${L("仅恢复视角","Reset view only")}　<kbd>+</kbd> <kbd>−</kbd> ${L("缩放","Zoom")}　<kbd>Esc</kbd> ${L("退出工具","Exit tool")}　<kbd>Ctrl Z</kbd> ${L("撤销","Undo")}　<kbd>Ctrl Y</kbd> ${L("重做","Redo")}　<kbd>Enter</kbd> ${L("确认公式","Confirm expression")}　<kbd>?</kbd> ${L("帮助","Help")}</p>
  <h3>读数说明</h3><p>坐标和积分按数值近似显示。交点和极值在可见窗口内采样查找，极窄区间、高频、奇点和重根可能漏检。试着放大并用代数推导复核。工具仅支持常用公式的 LaTeX 子集。</p><p>操作自动保存在当前浏览器。用“导出”保存图片或可再次载入的作品文件。</p></div>`);
}
const keys=[
  [['x','x'],['y','y'],['z','z'],['t','t'],['\\pi','pi'],['e','e'],['x^2','^2'],['x^{n}','^{#}'],['\\sqrt{x}','\\sqrt{#}'],['\\frac{a}{b}','\\frac{#}{}'],['|x|','abs(#)'],['(\\ )','(#)'],['\\sin','sin(#)'],['\\cos','cos(#)'],['\\tan','tan(#)'],['\\ln','ln(#)'],['\\log','log(#,2)'],['e^x','exp(#)'],['+','+'],['-','-'],['\\times','*'],['\\div','/'],['\\le','<='],['\\ge','>=']],
  ['a','b','c','d','h','k','m','n','p','q','r','s','u','v','w','i','!','^',',','<','>','(',')','.'].map(v=>[v,v]),
  ['asin','acos','atan','sinh','cosh','tanh','sec','cot','csc','lg','floor','ceil','min','max','if','sign','rect','step','sinc','re','im','arg','conj','abs'].map(v=>['\\mathrm{'+v+'}',v+'(#)'])
];
let editSpec=null;
function editFormula(key){
  const fresh=key==='new',plot=S.mod==='plot'&&!isLocus();
  if(plot&&!fresh&&S.curves[+key.split('.')[1]]?.locked){toast('先解锁这条曲线即可编辑');return}
  if(S.frozen&&compiled.models?.some(m=>m.key===key)){toast('请先解锁当前函数');return}
  let raw=fresh?'':get(key);
  const active=plot&&!fresh?compiled.curves[+key.split('.')[1]]?.model:compiled.models?.find(m=>m.key===key);
  if(active?.changed()){try{const tx=active.tex;compile(tx,active.axes+params,active.opt.complex);raw=tx}catch{}}
  const spec=pages[S.mod].spec?.(key)||{vars:'x',label:'f(x)'};
  editSpec={key,...spec,original:raw};
  showDialog(fresh?'添加表达式':'编辑表达式',`<div class="stack">${recentTitle()}${recentBody()}<div class="stack" id="entryBody">${pieceHeader()}<textarea spellcheck="false" rows="2" id="formula-entry" aria-label="输入数学表达式" placeholder="${esc(spec.placeholder||'例如  a sin(bx)  或  \\frac{x^2}{2}')}">${esc(raw)}</textarea><div id="preview" aria-live="polite"></div>
  <div class="small" id="formulaHelp">${spec.hint||('可用变量 '+(spec.vars||'无')+'。选中内容再点根号或分式，可直接套用。')}</div>
  <div class="between">${row((S.mod==='plot'?['常用','变量','函数','模板']:['常用','变量','函数']).map((l,i)=>button('keys:'+i,'',l,i?'':'active')).join(''),'keytabs')}${row(ib('backspace','delete','退格')+ib('clear','eraser','清空'))}</div><div id="keys" class="keygrid"></div></div></div>
  <div class="dialog-foot" id="entryActions"><button data-act="revertRecall" id="revertRecall" class="tiny" hidden>${I('undo-2',16)}${L('撤回填入','Restore draft')}</button>${button('close','','取消','outline')+button('commit','check',fresh?'添加并绘制':'确认','primary')}</div>`);
  renderKeys(0);
  $('formula-entry').oninput=previewFormula;
  if(canPieceEdit()&&piecesSource(raw))setPieceMode(true);
  else{$('formula-entry').focus();$('formula-entry').select();previewFormula()}
}
function renderKeys(i){showKeys(i)}
function insertText(s){
  let el=formulaField(),l=el.selectionStart,r=el.selectionEnd,selection=el.value.slice(l,r);
  if(s==='erase'){if(l===r)l=Math.max(0,l-1);s=''}
  const p=s.indexOf('#');s=s.replace('#',selection);
  el.setRangeText(s,l,r,'end');el.focus();
  if(p>=0){const q=l+p+selection.length+(selection&&s.startsWith('\\frac')?2:0);el.setSelectionRange(q,q)}
  if(editSpec?.rows)syncPieceEntry();else previewFormula()
}
function previewFormula(){
  let el=$('preview'),s=$('formula-entry').value.trim(),spec=editSpec;
  $('modal').querySelector('[data-act="commit"]').disabled=true;
  const solo=spec?.gb&&modal.querySelector('[data-act="gbSolo"]');
  if(solo)solo.disabled=true;
  try{
    if(spec.rows&&readPieceInputs().some(([v,c])=>!v.trim()||!c.trim()))throw Error(L('请补全每段的表达式和条件','Complete each expression and its condition'));
    if(!s){el.innerHTML='<span class="small">在上方输入，实时预览公式</span>';return}
    if(spec.gb){
      const r=gbFormulaPreview(s,gbItem(spec.gbId));
      el.innerHTML=r.html;if(solo)solo.disabled=false;
      $('modal').querySelector('[data-act="commit"]').disabled=false;
      return r
    }
    const route=detectPlaneInput(s,spec);
    if(route){
      el.innerHTML='<div>'+route.preview+(route.type!==S.type?'<div class="small">确认后转到'+variations.plot[route.type]+'，可撤销返回。</div>':'')+'</div>';
      $('modal').querySelector('[data-act="commit"]').disabled=false;return route
    }
    let math=compile(s,spec.vars,!!spec.complex);
    if(s.length>1100)throw Error(L('请缩短公式','Please shorten the expression'));
    const text=S.type==='polar'?math.tex.replace(/(?<![a-z])q(?![a-z])/g,'\\theta '):math.tex;
    el.innerHTML=K((spec.label?spec.label+'=':'')+text);
    $('modal').querySelector('[data-act="commit"]').disabled=false;
    return math;
  }catch(err){el.innerHTML='<span class="danger">'+esc(err.message)+'</span>'}
}
function commitFormula(){
  if(!previewFormula())return;
  let v=$('formula-entry').value.trim(),key=editSpec.key;
  rememberInput(v,S.mod);
  if(editSpec.gb)return gbFinish(v);
  if(key!=='new'&&editSpec.original===v){modal.close();return}
  saveUndo();
  const route=detectPlaneInput(v,editSpec);
  if(route)applyPlaneInput(route);
  else if(S.mod==='plot'&&!isLocus())saveCurve(key,v);
  else {dropTuning(key);set(key,v);if(isLocus()){delete S.pick;delete S.includePole;delete S.mirror}}
  modal.close();render();
}
function syncHTML(el,html){if(el._last!==html){el.innerHTML=html;el._last=html;localize(el)}}
function setToolbar(html){
  const tools=$('tools');
  if(tools._last===html)return;
  syncHTML(tools,html);
  if(!html||!['plot','geo','calc','complex'].includes(S.mod)||drawingOverlay()||inNewton())return;
  const bar=tools.querySelector('.toolbar');
  if(!bar)return;
  const snap=bar.querySelector('[data-act="snapToggle"]');
  const label=tool('labelsToggle','tags',L('标注','Labels'),false,L('图形标注','Graph labels'))
    .replace('<button ','<button aria-pressed="'+!!prefs.labels+'" ');
  if(snap)snap.insertAdjacentHTML('beforebegin',label);
  else bar.insertAdjacentHTML('beforeend',label)
}
actions.labelsToggle=()=>{
  prefs.labels=!prefs.labels;
  $('tools').querySelector('[data-act="labelsToggle"]')?.setAttribute('aria-pressed',String(prefs.labels));
  requestDraw();persist()
};
function setReadout(html){syncHTML($('readout'),html)}
function setCursor(kind){if(canvas.style.cursor!==kind)canvas.style.cursor=kind}
function fitFormula(el){
  let math=el.querySelector('.katex');
  if(!math||!el.clientWidth)return;
  let w=el.clientWidth-14;
  math.style.fontSize='';math.style.width='max-content';
  math.style.minWidth='max-content';let width=math.scrollWidth;
  let px=parseFloat(getComputedStyle(math).fontSize);
  math.style.width='';math.style.minWidth='';
  if(width>w)math.style.fontSize=Math.max(15,Math.floor(px*w/width*10)/10)+'px';
}
function plotTabs(){return '<div class="plot-tabs">'+Object.entries({plot:'直角坐标',polar:'极坐标',param2:'参数方程',implicit:'隐式曲线'}).map(([k,s])=>button('plotTab:'+k,'',s,S.type===k?'selected':'')).join('')+'</div>'}
function paintPanel(){
  const module=pages[S.mod];
  $('nav').innerHTML=Object.entries(modules).map(([m,[label,icon]])=>button('switch:'+m,icon,label,m===S.mod?'selected':'',label,19)).join('');
  $('switcher').innerHTML=I(modules[S.mod][1])+modules[S.mod][0]+I('chevron-down',15);
  const q=currentQuestion();$('panel-title').innerHTML=q?button('exitExam','x','退出真题','light'):(S.mod==='plot'?button('plotModes','chevron-down',isLocus()?variations.plot[S.type]:'表达式','mode-title','选择直角坐标、极坐标、参数或隐式曲线',16):(module.title||modules[S.mod][0]));
  if(!q&&['calc','space'].includes(S.mod))$('panel-title').innerHTML+=button('integralMap','map','积分地图','map-link','积分怎么选',15);
  $('quickOrigin').innerHTML=restoreButton();
  const opts=variations[S.mod];
  $('controls').innerHTML=(q?promptBox(q):S.mod==='plot'?plotTabs():gbEnabled()?'':Object.keys(opts).length>1?seg('type',opts,S.type,S.mod==='kit'||S.mod==='space'?'long':''):'')+(drawingOverlay()?'':module.panel());
  $('guide').innerHTML=q?button('exams','notebook-pen','选择其他真题','full outline'):guide();
  if(english){localize($('nav'));localize($('switcher'));localize($('panel-title'));localize($('controls'));localize($('guide'))}
  stepInputs($('controls'));
  $$('.math-btn').forEach(fitFormula);
  paintCorner();updateOrder();
  historyButtons()
}
function paintCorner(){
  $('topright').classList.remove('avoid-grip');$('corner').classList.remove('avoid-grip');
  const kit=S.mod==='kit',sp=S.mod==='space',signal=S.mod==='signal';
  $('hud').innerHTML=(!mobile()&&document.body.classList.contains('folded'))?ib('fold','panel-left-open','展开面板','island')+restoreButton(true):'';
  $('topright').innerHTML=kit?'':ib('settings','settings-2','图像设置','island',20);
  $('corner').innerHTML=kit?'':(!signal?'<div class="side-tools">'+ib('zoom:1','plus','放大', '',20)+'<hr>'+ib('zoom:-1','minus','缩小','',20)+'<hr>'+button('home','house',L('仅视角','View'),'view-origin',viewHint(),18)+'</div>':'')+ib('fullscreen',document.fullscreenElement?'minimize':'maximize','全屏显示','island',19);
  if(drawingOverlay()){$('topright').innerHTML='';$('corner').innerHTML=''}
  if(inNewton()){$('topright').innerHTML='';$('corner').innerHTML=ib('fullscreen',document.fullscreenElement?'minimize':'maximize','全屏显示','island',19)}
  if(signal||sp||kit||!prefs.coords||inNewton())$('coord').textContent='';
}
function render(resetScroll=false){
  clearSnap();closeMotionTag();closeMenu();hover=null;extra={};compiled={};cache={};drag=null;clearFloat();notice('');
  $('kitcontent')?.remove();
  canvas.style.display=S.mod==='kit'&&!drawingOverlay()?'none':'block';
  setToolbar('');setReadout('');$('bottom').innerHTML='';
  const scroll=$('scroll'),pos=scroll.scrollTop;
  pages[S.mod].prepare?.();paintPanel();setupWalkPanel();redraw();scroll.scrollTop=resetScroll?0:pos;
  persist()
}
function updateRanges(){
  updateOrder();
  $$('[data-range]',$('controls')).forEach(el=>{
    let v=get(el.dataset.range);
    if(!finite(v))return;
    if(v<+el.min)el.min=v;
    if(v>+el.max)el.max=v;
    el.value=v;el.style.setProperty('--v',100*(v-el.min)/(el.max-el.min)+'%');
    let spans=el.parentElement.children;spans[0].textContent=pretty(+el.min,2);spans[2].textContent=pretty(+el.max,2)
  });
  $$('[data-num]',$('controls')).forEach(el=>{if(el!==document.activeElement)el.value=fmt(get(el.dataset.num),6)})
}
function redraw(){
  frame=0;
  if(!W||!H)return;
  g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='white';g.fillRect(0,0,W,H);
  g.lineJoin='round';g.lineCap='round';g.setLineDash([]);
  if(walkOpen()){drawStory();return}
  if(answerOpen()){drawAnswer();return}
  pages[S.mod].draw();if(S.mod==='geo')paintGeoProbe();paintSnap();motionUpdate();
  if(!inNewton()&&prefs.coords&&['plot','calc','geo','complex'].includes(S.mod)){
    const probe=(liftReady()&&(cache.liftRead||{x:S.re,y:S.im}))||(S.mod==='geo'&&cache.geoRead)||(isLocus()&&cache.locusRead)||cache.plotRead||extra.snap?.point?.planar&&extra.snap.point,v=probe||hover||{x:0,y:0};
    const digits=probe?4:2;
    $('coord').innerHTML=I('scan',15)+'<span>x &nbsp;'+pretty(v.x,digits)+'</span><span>y &nbsp;'+pretty(v.y,digits)+'</span>'
  }
}
function requestDraw(){if(!frame)frame=requestAnimationFrame(redraw)}
function clearFloat(){$('float').innerHTML=''}
function floatAt(x,y,html){
  const el=$('float');el.innerHTML='<div class="poptip">'+html+'</div>';
  el.style.left=clamp(x-el.offsetWidth/2,6,W-el.offsetWidth-6)+'px';el.style.top=clamp(y+17,5,H-el.offsetHeight-6)+'px'
}
