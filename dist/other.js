'use strict';
function prepComplex(){
  liftDefaults();
  const m=smartExpression(S.raw,'z','tune',{complex:true});setupModels([m]);
  const obj={z:new Complex()};
  compiled.z=(re,im)=>{
    obj.z=new Complex(re,im);
    try{return m.fn(obj)}catch{return null}
  }
}
function domainColor(w,rings,lifted=false){
  if(!w||!finite(w.re+w.im))return [255,255,255];
  const radius=w.abs();
  if(radius<1e-12)return [0,0,0];
  let a=w.arg()/TAU;if(a<0)a++;
  let h=a*6,k=Math.floor(h),q=h-k;
  let t=2/PI*Math.atan(Math.pow(radius,lifted?.34:.54));
  if(rings&&!lifted){
    let ring=Math.log2(radius);ring-=Math.floor(ring);
    t+=.14*(ring-.55)*Math.sin(PI*t)
  }
  let c=(1-abs(2*t-1))*(lifted?.66:.79),b=t-c/2;
  return [[1,q,0],[1-q,1,0],[0,1,q],[0,1-q,1],[q,0,1],[1,0,1-q]][k%6].map(v=>(b+v*c)*255)
}
function refineDomain(key){
  const bufOwner=cache,w=Math.min(Math.round(W*dpr),1200),h=Math.round(H*w/W);
  const ref=document.createElement('canvas');ref.width=w;ref.height=h;
  const ctx=ref.getContext('2d'),buf=ctx.createImageData(w,h);let j=0,n=0;
  function paint(){
    if(cache!==bufOwner||cache.colorKey!==key||S.mod!=='complex')return;
    const begin=performance.now();
    while(j<h&&performance.now()-begin<8){
      let y=G.Y((j+.5)*H/h);
      for(let i=0;i<w;i++){
        let rgb=domainColor(compiled.z(G.X((i+.5)*W/w),y),S.rings);
        buf.data[n++]=rgb[0];buf.data[n++]=rgb[1];buf.data[n++]=rgb[2];buf.data[n++]=255
      }j++
    }
    if(j===h){ctx.putImageData(buf,0,0);cache.texture=ref;requestDraw()}
    else requestAnimationFrame(paint)
  }
  requestAnimationFrame(paint)
}
function domainImage(){
  let preview=!!(drag?.kind==='pan'||extra.wheeling||pinch||animatedInput());
  let sig=[W,H,S.view.x,S.view.y,S.view.z,S.rings,preview,compiled.modelSig].join(':');
  if(cache.colorKey===sig)return cache.texture;
  let scale=Math.min(dpr,Math.sqrt((extra.exporting?1450000:preview?23000:82000)/(W*H)));
  const w=Math.ceil(W*scale),h=Math.ceil(H*scale);
  const image=document.createElement('canvas');image.width=w;image.height=h;
  const ctx=image.getContext('2d'),buf=ctx.createImageData(w,h);let n=0;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const z=compiled.z(G.X((i+.5)*W/w),G.Y((j+.5)*H/h)),rgb=domainColor(z,S.rings);
    buf.data[n++]=rgb[0];buf.data[n++]=rgb[1];buf.data[n++]=rgb[2];buf.data[n++]=255
  }
  ctx.putImageData(buf,0,0);cache.colorKey=sig;cache.texture=image;if(!preview&&!extra.exporting)refineDomain(sig);return image
}
function complexPanel(){
  return eq('raw','w=')+modelPanel(true)+liftPanel()+section('输入点 z')+pair(num('re','实部 Re z'),num('im','虚部 Im z'))+check('rings','显示等模圆环')+
  '<div class="row" style="gap:17px"><div class="wheel"></div><p class="small">色相对应辐角。<br>模越大，颜色越亮。<br>相邻色带的模相差两倍。</p></div>'
}
function drawComplex(){
  refreshModels();syncModelEquations();
  setToolbar(liftToolbar());viewport(7,5);
  if(liftReady())paintModulus();
  else{
   cache.liftScene=cache.liftRead=null;
   g.drawImage(domainImage(),0,0,W,H);grid(true,'Re','Im');
   const z=new Complex(S.re,S.im),a=G.x(S.re),b=G.y(S.im);
   path(G.cx,G.cy,a,b,'#ffffffc7',1.6,[6,5]);circ(a,b,9,'#202b46aa','white',2);
   grabDot(S.re,S.im,'#253656',prefs.labels?'z = '+complexText(z,2):'','z','ne');
   setCursor(S.tool==='pick'?'crosshair':'grab')
  }
  const w=compiled.z(S.re,S.im),ok=w&&finite(w.re+w.im);
  setReadout(section('映射结果')+result('w = f(z)<strong>'+complexText(w,5)+'</strong>')+
    fact('模 |w|',ok?pretty(w.abs(),5):'未定义')+fact('主辐角 Arg w',ok&&w.abs()>1e-12?pretty(w.arg(),5)+' rad':'未定义')+
    fact('角度',ok&&w.abs()>1e-12?pretty(w.arg()*180/PI,3)+'°':'未定义')+
    (liftReady()?liftDetails(ok?w.abs():NaN):'<p class="small">拖动黑色标记，比较不同位置的输出。负实轴方向的角度为 π 或 −π。</p>'))
}
function chooseComplex(p){S.re=+p.x.toFixed(4);S.im=+p.y.toFixed(4);updateRanges();requestDraw()}
pages.complex={prepare:prepComplex,panel:complexPanel,draw:drawComplex,
  spec:()=>({label:'w',vars:'z'+params,complex:true,hint:'用 z 表示复变量，i 表示虚数单位。试试 z^2、1/z 或 exp(i z)。'}),
  down:liftDown,drag:liftDrag,click:liftClick,
  caption:()=>S.raw+(liftReady()?L('   ·   高度 |w|   ·   颜色 Arg w','   ·   Height |w|   ·   Hue Arg w'):'')
};
function signalPanel(){
  let {type}=S,isL=type==='laplace',series=type==='series';
  let text=eq('raw','f(t)=')+modelPanel(true);
  if(series)return text+slider('N','N',1,40,1,'谐波数')+slider('period','T',.5,6,.1,'周期（秒）',false)+
    legend([[colors[0],'原信号'],[colors[1],'合成信号']])+result(formula('a_0/2+\\sum_{k=1}^N(a_k\\cos k\\omega_0t+b_k\\sin k\\omega_0t)')+'基频为 1/T，输入定义一个以 0 为中心的周期。');
  if(isL)text+=slider('sigma','σ',-2,4,.05,'衰减系数')+slider('omega','ω',-8,8,.05,'角频率 rad/s');
  else text+=slider('freq','ν',-5,5,.01,'分析频率 Hz');
  text+=slider('T','T',.5,10,.1,isL?'积分上限（秒）':'观测半宽（秒）',false)+
    seg('mode',{mag:'幅值',phase:'相位',real:'实部',imag:'虚部'})+
    check('compare',isL?'对比加权前后':'叠加同频参考波')+
    legend([[colors[0],'输入信号'],[colors[1],isL?'指数加权':'同频投影']]);
  return text
}
function prepSignal(){
  let m=smartExpression(S.raw,'t'),e={};setupModels([m]);
  compiled.f=t=>{e.t=t;return m.fn(e)}
}
function fourierSamples(){
  const isL=S.type==='laplace',T=S.T,N=2048,t0=isL?0:-T,dt=(T-t0)/N,f=compiled.f;
  const sig=[isL,T,S.sigma,S.raw,compiled.modelSig].join('|');
  if(cache.sig===sig)return cache.data;
  let data=new Float64Array(N),valid=true;
  for(let j=0;j<N;j++){
    let t=t0+(j+.5)*dt;
    data[j]=f(t)*(isL?Math.exp(-S.sigma*t):1);
    if(!finite(data[j])||abs(data[j])>1e200)valid=false
  }
  function evaluate(q){
    const w=isL?q:TAU*q;
    let a=0,b=0,c=Math.cos((t0+.5*dt)*w),s=Math.sin((t0+.5*dt)*w);
    const cd=Math.cos(w*dt),sd=Math.sin(w*dt);
    for(let j=0;j<N;j++){
      a+=data[j]*c;b-=data[j]*s;
      let temp=c*cd-s*sd;s=s*cd+c*sd;c=temp
    }
    return new Complex(a*dt,b*dt)
  }
  let maxF=isL?8:5,NF=600;
  let spec=Array.from({length:NF+1},(_,i)=>{let freq=maxF*(2*i/NF-1);return [freq,evaluate(freq)]});
  cache.sig=sig;return cache.data={spec,evaluate,valid,maxF}
}
function harmonics(){
  const {period}=S,sig=period+'|'+S.raw+'|'+compiled.modelSig;
  if(cache.sig===sig)return cache.harm;
  const size=2048,f=compiled.f,arr=[];
  for(let k=0;k<=40;k++){
    let a=0,b=0;
    for(let j=0;j<size;j++){
      let t=((j+.5)/size-.5)*period,y=f(t);
      a+=y*Math.cos(k*TAU*t/period);b+=y*Math.sin(k*TAU*t/period)
    }
    a*=2/size;b*=2/size;if(!k)a/=2;
    arr.push({a,b,amp:Math.hypot(a,b)})
  }
  cache.sig=sig;return cache.harm=arr
}
function chartBox(top,height,range,yRange,title,unit,data,bar=false,cursor=null,sub=''){
  const compact=W<590||H<490,l=compact?47:72,r=W-(compact?48:65),chartTop=top+(compact?29:41),b=top+height-(compact?26:40);
  let [x1,x2]=range,[y1,y2]=yRange;
  let X=x=>l+(r-l)*(x-x1)/(x2-x1),Y=y=>b-(b-chartTop)*(y-y1)/(y2-y1);
  const line1='#dfe6f1',axis='#8796ab',ink='#677690';
  const end=r-(top<50&&W>560?25:0);
  g.save();g.font=studyFont(compact?12:14);
  const taken=sub?g.measureText(tr(sub)).width+10:0;g.restore();
  boundedLabel(title,l,top+12,end-l-taken,'#263756',compact?14:17,'left',600);
  if(sub)boundedLabel(sub,end,top+12,taken,colors[0],compact?12:14,'right');
  const labelFont=(compact?11:13)+'px "Segoe UI", Arial';
  let stepX=nice((x2-x1)*(compact?39:65)/(r-l)),stepY=nice((y2-y1)*(compact?31:49)/Math.max(50,b-chartTop));
  for(let i=Math.ceil(y1/stepY);i<=Math.floor(y2/stepY);i++){
    let y=Y(i*stepY);if(prefs.grid||!i)path(l,y,r,y,i?line1:axis,1);
    print(pretty(i*stepY,3),l-10,y,ink,labelFont,'right')
  }
  for(let i=Math.ceil(x1/stepX);i<=Math.floor(x2/stepX);i++){
    let x=X(i*stepX);if(prefs.grid||!i)path(x,chartTop,x,b,i?line1:axis,1);
    print(pretty(i*stepX,3),x,b+15,ink,labelFont,'center')
  }
  print(unit,l+(compact?14:20),top+height-(compact?4:5),ink,labelFont,'left');
  g.save();g.beginPath();g.rect(l-1,chartTop-1,r-l+2,b-chartTop+2);g.clip();
  for(const [seq,col,fill] of data){
    if(bar){
      const w=Math.min(32,(r-l)/(x2-x1)*.55);
      for(const [i,z] of seq){if(!finite(z))continue;rounded(X(i)-w/2,Y(z),w,Math.max(.5,Y(0)-Y(z)),Math.min(4,w/3),col)}
    }else{
      let pts=seq.map(([x,y])=>[X(x),Y(y)]);
      if(fill){
        let grad=g.createLinearGradient(0,chartTop,0,b);grad.addColorStop(0,col+'55');grad.addColorStop(1,col+'06');
        poly([[l,Y(0)],...pts,[r,Y(0)]],null,0,grad)
      }
      poly(pts,col,compact?2:2.55)
    }
  }
  if(cursor&&finite(cursor[1])){
    let x=X(cursor[0]),y=Y(cursor[1]);path(x,chartTop,x,b,'#e46439',1.6,[5,4]);circ(x,y,6,colors[1],'white',2)
  }
  g.restore();
  return {l,r,t:chartTop,b,top,dot:cursor&&finite(cursor[1])?[X(cursor[0]),Y(cursor[1])]:null,value:px=>x1+clamp((px-l)/(r-l),0,1)*(x2-x1)}
}
function signalDraw(){
  G=null;handles=[];occupied=[];refreshModels();syncModelEquations();
  setToolbar('');
  const {type,T,N,period,mode,raw,sigma,omega,freq,compare}=S,series=type==='series',lap=type==='laplace',f=compiled.f;
  let series1=[],series2=[],bars=[],ymax=.0001,magnitude=true,valid=true,out='',cur=null,subtitle='',sub2='',maxF,minF;
  const title2={mag:'幅值',phase:'相位 (rad)',real:'实部',imag:'虚部'}[mode];
  const a=series?-period:lap?0:-T,b=series?period:T;
  let coef=series?harmonics():null,ft=series?null:fourierSamples();
  function component(z){
    if(mode==='phase')return z.abs()>1e-9?z.arg():NaN;
    return mode==='mag'?z.abs():mode==='real'?z.re:z.im
  }
  let q=lap?omega:freq,z=ft?.evaluate(q);
  if(ft)valid=ft.valid;
  for(let i=0;i<=1200;i++){
    let t=a+(b-a)*i/1200,x=series?f(t-period*Math.floor(t/period+.5)):f(t),y=0;
    if(series){
      for(let j=0;j<=N;j++)y+=coef[j].a*Math.cos(j*TAU*t/period)+coef[j].b*Math.sin(j*TAU*t/period)
    }else if(lap)y=x*Math.exp(-sigma*t);
    else y=(z.re*Math.cos(TAU*q*t)-z.im*Math.sin(TAU*q*t))*(abs(q)<1e-9?1/(2*T):1/T);
    if(!finite(x+y)||abs(x+y)>1e200){valid=false;break}
    series1.push([t,x]);series2.push([t,y]);
    ymax=Math.max(ymax,abs(x),compare?abs(y):0)
  }
  if(!valid){setReadout(result('该信号在观测区间内存在未定义值，请更换表达式或调整区间。',true));cache.chart=null;return}
  if(series){
    minF=-.5;maxF=Math.max(8,N)+.5;bars=coef.slice(0,N+1).map((o,i)=>[i,o.amp]);
    let energy=coef[0].a**2;for(let k=1;k<=N;k++)energy+=coef[k].amp**2/2;
    out=section('合成结果')+fact('直流分量',pretty(coef[0].a,6))+fact('第 '+N+' 次谐波幅值',pretty(coef[N].amp,6))+fact('余弦系数 aₙ',pretty(coef[N].a,6))+fact('正弦系数 bₙ',pretty(coef[N].b,6))+fact('合成信号均方值',pretty(energy,6))+'<p class="small">点击下图的谐波位置，改变截断阶数。系数由一周期 2048 个中点样本估计。</p>';
    if(S.exam==='g25-12'){
      const mid=coef.slice(0,N+1).reduce((sum,c,k)=>sum+c.a*Math.cos(k*PI/2)+c.b*Math.sin(k*PI/2),0);
      out=result('跳跃点的部分和　Sₙ(0.5) ≈ '+pretty(mid,6))+out
    }
    subtitle='N = '+N;sub2='f₀ = '+fmt(1/period)+' Hz'
  }else{
    maxF=ft.maxF;minF=-maxF;magnitude=mode==='mag';
    bars=ft.spec.map(([x,z])=>[x,component(z)]);cur=[q,component(z)];
    let known=lap&&S.known===raw&&!compiled.model.changed()&&!compiled.model.letters.length,bound=S.bound,exact='';
    if(known&&sigma>bound){
      const s=new Complex(sigma,omega),v=compile(S.transform,'s',true).evalAt({s});exact=fact('理论值',complexText(v,6))
    }
    let integral=lap?'\\int_0^T f(t)e^{-(\\sigma+i\\omega)t}\\,dt':'\\int_{-T}^{T} f(t)e^{-i2\\pi\\nu t}\\,dt';
    out=section(lap?'单边拉普拉斯变换':'有限窗傅里叶变换')+result(formula(integral)+'<strong>≈ '+complexText(z,6)+'</strong>')+
      fact('模',pretty(z.abs(),6))+fact('相位',z.abs()<1e-9?'未定义':pretty(z.arg(),5)+' rad');
    if(lap)out+=(known?result('无穷上限的收敛域　σ &gt; '+pretty(bound)+formula('F(s)='+compile(S.transform,'s',true).tex)+(sigma>bound?'当前在收敛域内':'当前在收敛域外。有限窗数值不是无穷积分的值。'),sigma<=bound)+exact:
      result('自定义输入只计算有限区间。请另行判断无穷上限的收敛域。',true));
    out+='<p class="small">点击或拖动下图选择频率。采用 2048 个中点样本近似积分。过高频率或过长时间窗可能引起混叠。</p>';
    subtitle=lap?'σ = '+pretty(sigma):'T = '+pretty(T)+' s';
    sub2=lap?'ω = '+pretty(q)+' rad/s':'ν = '+pretty(q)+' Hz'
  }
  let peak=Math.max(1e-5,...bars.map(([x,y])=>finite(y)?abs(y):0));
  const pad=H<480?10:27,lane=(H-pad*3)/2;
  chartBox(pad,lane,[a,b],[-ymax*1.18,ymax*1.18],'时域信号','t (s)',[[series1,colors[0]],...(series||compare?[[series2,colors[1]]]:[])],false,null,subtitle);
  const enMode=W<530?{mag:'|F|',phase:'arg F',real:'Re F',imag:'Im F'}[mode]:{mag:'Magnitude',phase:'Phase (rad)',real:'Real part',imag:'Imaginary part'}[mode];
  const name=series?L('谐波幅值',W<385?'Harmonics':'Harmonic magnitudes'):L((lap?'复频域 · ':'频谱 · ')+title2,(lap?'Laplace':'Spectrum')+' · '+enMode);
  cache.chart=chartBox(lane+pad*2,lane,[minF,maxF],[magnitude?0:-peak*1.1,peak*1.16],name,series?'k':lap?'ω (rad/s)':'ν (Hz)',[[bars,colors[0],magnitude]],series,cur,sub2);
  setReadout(out);setCursor('crosshair')
}
function changeFreq(p){
  const chart=cache.chart;if(!chart)return;
  const v=chart.value(p.px);if(S.type==='series')S.N=clamp(Math.round(v),1,40);
  else S[S.type==='laplace'?'omega':'freq']=+v.toFixed(2);updateRanges();requestDraw()
}
pages.signal={panel:signalPanel,prepare:prepSignal,draw:signalDraw,spec:()=>({label:'f(t)',vars:'t'+params,placeholder:'例如 sin(2pi t) 或 rect(t)',hint:'时间变量为 t。rect(t) 表示宽为 1 的矩形脉冲，sinc(t) = sin(πt)/(πt)。'}),
  down(p){if(cache.chart&&p.py>=cache.chart.t-15)return {key:'frequency'}},
  drag(d,p){changeFreq(p)},click(p){if(cache.chart&&p.py>=cache.chart.t-15){saveUndo();changeFreq(p);flashMath('frequency',p)}else{modelFocus('raw');flashMath('select',p)}}
};
