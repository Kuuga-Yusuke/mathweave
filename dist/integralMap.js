'use strict';
// Short routes use a common radius to compare a region with its boundary.
const studyRoutes=[
  ['ftc','定积分','在区间上走','\\int_a^b f(x)\\,dx','高度 × 有向宽度','净面积、净变化','交换上下限变号','integral'],
  ['double','二重积分','铺满平面区域','\\iint_D f\\,dA','高度 × 底面小格','体积、薄片质量','同域换序不变','grid-2x2'],
  ['wire','第一类曲线积分','沿一条曲线走','\\int_L\\rho\\,ds','密度 × 实际弧长','长度、细线质量','走反仍不变','spline'],
  ['curl','第二类曲线积分','沿有向曲线走','\\int_L\\mathbf F\\cdot d\\mathbf r','切向分量 × 弧长','做功、环流','走反就变号','move-up-right'],
  ['sheet','第一类曲面积分','铺满一张曲面','\\iint_\\Sigma\\rho\\,dS','密度 × 真实面元','面积、薄膜质量','翻面仍不变','layers'],
  ['flux','第二类曲面积分','穿过有向曲面','\\iint_\\Sigma\\mathbf F\\cdot\\mathbf n\\,dS','法向分量 × 面积','净流量、通量','翻面就变号','move-3d']
];
function integralMap(){
  let cards=studyRoutes.map(([key,title,where,expr,how,what,rule,icon])=>`<button class="study-choice" data-act="integralRoute:${key}">
    <span class="between full"><b>${I(icon,17)}${title}</b>${I('chevron-right',16)}</span>
    <span class="study-tag">${where}　·　${rule}</span>
    ${formula(expr)}<span>${how}</span><small>可以算${what}</small></button>`).join('');
  showDialog('积分怎么选',`<div class="stack">
    <p class="map-intro">先看小块是什么形状，再看每一块要加什么。只算长度或面积时，与方向无关。算做功或通量时，要看方向。</p>
    <div class="radius-play">
      <svg viewBox="0 0 164 128" aria-label="同一个圆的面积和周长" role="img">
        <defs><pattern id="studypat" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0H8V8" fill="none" stroke="#7fb0f5" stroke-width=".9"/></pattern></defs>
        <circle id="diskInside" cx="82" cy="62" r="35" fill="#d2e6ff"/><circle id="diskGrid" cx="82" cy="62" r="35" fill="url(#studypat)" stroke="#05937b" stroke-width="3.2"/>
        <path id="radiusEdge" d="M82 62h35" stroke="#234e95" stroke-width="1.7"/><circle cx="82" cy="62" r="2.5" fill="#244980"/>
        <text x="88" y="56" font-size="13" fill="#193e7e" font-style="italic">R</text>
      </svg>
      <div><div class="between"><b>同一个圆</b><span id="mapR"></span></div>
      <input type="range" min=".25" max="2" step=".05" value="1" id="mapSlider" aria-label="改变圆的半径">
      <div class="between"><span>铺满圆盘　πR²</span><b id="mapA"></b></div>
      <div class="between"><span>沿圆周走　2πR</span><b id="mapL"></b></div>
      <div class="row study-row">${button('radiusRoute:disk','','看底面积','outline grow')+button('radiusRoute:circle','','看周长','outline grow')}</div></div>
    </div>
    <div class="grid study-choices">${cards}</div>
    <div class="study-insight">${I('lightbulb',18)}<span>二重积分里的 X 型、Y 型和极坐标，是同一块区域的不同描述方式。曲线和曲面积分中的第一类与第二类，区别在于累加的量是否带方向。</span></div>
    ${button('greenLink','route','再想一步 · 为什么绕一圈也能算面积？','outline full')}
  </div>`,true);
  const slider=$('mapSlider');
  const update=()=>{
    const R=+slider.value,r=R*28;
    for(let k of ['diskInside','diskGrid'])$(k).setAttribute('r',r);
    $('radiusEdge').setAttribute('d','M82 62h'+r);
    $('mapR').textContent='R = '+pretty(R,2);$('mapA').textContent='≈ '+pretty(PI*R*R,4);
    $('mapL').textContent='≈ '+pretty(TAU*R,4);slider.style.setProperty('--v',(R-.25)*100/1.75+'%')
  };
  slider.oninput=update;update()
}
function greenLink(){
  showDialog('沿边界算出内部面积',`<div class="stack study-proof">
    <h3>让力场绕原点转动</h3>${formula('\\mathbf F=(-y/2,x/2)')}
    <p>沿单位圆逆时针走。力的方向始终和前进方向相同，大小为 1/2。走一圈的功就是周长乘 1/2，等于 π。</p>
    <h3>为什么和圆的面积相同？</h3>
    <p>设 D 是有分段光滑简单闭边界的平面区域，边界按正方向走，内部在左手边。对于在区域及边界附近一阶偏导连续的 P、Q，格林公式给出</p>
    ${formula('\\oint_{\\partial D} P\\,dx+Q\\,dy=\\iint_D(Q_x-P_y)\\,dA')}
    <p>这里 Q 的 x 偏导为 1/2，P 的 y 偏导为 −1/2，差恰好为 1。于是右边在整个区域上累加面积，左边只沿边界做功。反向走时，左边的积分变号，几何面积保持为正。</p>
    </div><div class="dialog-foot">${button('integralRoute:unit','grid-2x2','铺满圆盘','outline')+button('integralRoute:curl','rotate-ccw','沿边界走','primary')}</div>`,true)
}
Object.assign(actions,{
  integralMap,greenLink,
  integralRoute(key){
    if(key==='ftc')openModule('calc',examples.calc.findIndex(e=>e.data.areaMode==='ftc'));
    else if(key==='double'||key==='unit')openModule('space',key==='unit'?wedgeExample+2:wedgeExample);
    else actions.fieldCase(key)
  },
  radiusRoute(kind){
    const r=+$('mapSlider').value;
    if(kind==='disk'){
      actions.integralRoute('unit');
      S.high=String(r);delete S.tunehigh;S.custom=r!==1;
      S.yaw=0;S.pitch=PI/2;S.scale=1.06
    }else{
      actions.fieldCase('circle');S.X='a cos(t)';S.Y='a sin(t)';S.p={a:r};S.ranges={a:[.25,3,.05]};S.custom=r!==1;
      for(let k of ['tuneX','tuneY'])delete S[k]
    }
    render(true)
  }
});
