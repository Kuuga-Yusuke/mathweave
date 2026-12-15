'use strict';
// Two synchronized charts use a common abscissa, with independent vertical scales.
const inNewton=()=>S.mod==='calc'&&S.type==='area'&&S.areaMode==='ftc';
function areaTools(){
  return '<div class="learn-tabs">'+seg('areaMode',{sum:'面积与求和',ftc:'牛莱定理'})+'</div>'
}
function newtonPanel(head){
  return areaTools()+head+pair(num('lo','起点 a'),num('hi','终点 b'))+
  slider('travel','进度',0,100,.25,'从 a 走向 b (%)')+
  '<div id="accumNow" aria-live="off"></div>'+
  row(button('newtonAt:0','skip-back','起点','outline grow')+button('newtonAt:100','skip-forward','终点','light grow')+button('reverseAB','arrow-left-right','换限','outline grow'),'study-row')+
  check('showBand','比较一小段增量')+(S.showBand?slider('bandWidth','宽度',.1,25,.1,'占区间的百分比',false):'')+
  slider('offset','C',-3,3,.1,'原函数上下平移')+
  button('whyNewton','book-open','为什么只看两个端点？','light full')+
  button('integralMap','map','各种积分有什么区别？','outline full')
}
function basePrimitive(node){
  // Supported real primitives are checked against the numerical integral on this interval.
  const sum=(a,b)=>sumTerm(a,b),multi=(a,b)=>a===0||b===0?0:mulTerm(a,b);
  const lin=t=>{const p=polynomial(t,'x',1);return p&&p.length===2?rawNum(p[1]):0};
  function rec(n,depth=0){
    if(depth>18)return;
    const p=polynomial(n,'x',12);
    if(p&&p.every(v=>finite(rawNum(v)))){
      let out=0;
      for(let i=p.length-1;i>=0;i--){
        let c=rawNum(p[i]);if(!c)continue;
        let term=multi(abs(c),powerTerm('x',i+1));
        if(i&&Number.isInteger(c/(i+1)))term=multi(abs(c)/(i+1),powerTerm('x',i+1));
        else if(i)term=['/',term,i+1];
        out=sum(out,c<0?negTerm(term):term)
      }return out
    }
    if(!Array.isArray(n))return;
    const [op,a,b]=n,child=t=>rec(t,depth+1);
    if(['+','-'].includes(op)){
      let u=child(a),v=child(b);
      if(u!==undefined&&v!==undefined)return sum(u,op==='+'?v:negTerm(v));
      return
    }
    if(op==='neg'){let u=child(a);if(u!==undefined)return negTerm(u);return}
    if(op==='*'&&(!dependsOn(a,'x')||!dependsOn(b,'x'))){
      const c=dependsOn(b,'x'),u=child(c?b:a);
      if(u!==undefined)return multi(rawNum(c?a:b),u);
      return
    }
    if(op==='/'&&!dependsOn(b,'x')){
      const u=child(a);if(u!==undefined)return ['/',u,b];return
    }
    const k=lin(a),h=b===undefined?0:lin(b);
    if(op==='/'&&h&&!dependsOn(a,'x'))return multi(rawNum(a)/h,['ln',['abs',b]]);
    if(isOp(n,'^','pow')&&h&&!dependsOn(a,'x')&&rawNum(a)>0&&rawNum(a)!==1)return multi(1/(h*Math.log(rawNum(a))),n);
    if(!k)return;
    if(op==='sin')return multi(-1/k,['cos',a]);
    if(op==='cos')return multi(1/k,['sin',a]);
    if(op==='exp')return multi(1/k,['exp',a]);
    if(op==='abs')return multi(.5/k,['*',a,['abs',a]]);
    if(op==='ln'||op==='log')return multi(1/k,['-',multi(a,['ln',a]),a]);
    if(op==='sqrt'||isOp(n,'^','pow')&&!dependsOn(b,'x')){
      const q=op==='sqrt'?1.5:rawNum(b)+1;
      return q===0?multi(1/k,['ln',['abs',a]]):multi(1/(k*q),powerTerm(a,q))
    }
  }
  try{
    const ast=rec(node);if(ast===undefined)return;
    const m=compileTree(ast,'x');
    return {eval:x=>m.evalAt({x}),tex:m.tex}
  }catch{}
}
function newtonTable(){
  const {lo:a,hi:b}=S, f=compiled.f;
  const sig=JSON.stringify([compiled.ast,a,b]);
  if(cache.newtonSig===sig)return cache.newtonData;
  let value=integrateCurve(f,a,b),prim=basePrimitive(compiled.ast);
  const discontinuous=f.edges(a,b).some(e=>e.split&&!(e.kind==='end'&&(sameX(e.x,a)||sameX(e.x,b))));
  // For equal limits, avoid inventing a domain error just to pad the x-axis.
  let x0=Math.min(a,b),x1=Math.max(a,b);
  if(a===b&&finite(f(a))){
    const reach=side=>{
      for(let h=1;h>=1e-6;h*=.5){
        const x=a+side*h;
        if(x!==a&&[1,.75,.5,.25,.125].every(t=>finite(f(a+side*h*t))))return x
      }
      return a
    };
    x0=reach(-1);x1=reach(1)
  }
  if(x0===x1){
    cache.newtonSig=sig;
    return cache.newtonData={a,b,x0:a-1,x1:a+1,f,F:()=>0,pts:[],valid:false,prim:null,value,areaAt:()=>0,start:0}
  }
  const n=480,step=(x1-x0)/n;
  let pts=[],running=0,valid=finite(value)&&!discontinuous,jump=false;
  const fn=(x)=>{let v=f(x);if(!finite(v))valid=false;return v};
  for(let i=0;i<=n;i++){
    const x=i===n?x1:x0+i*step,y=fn(x);
    if(i){
      const y0=pts[i-1].y,ym=fn(x-step/2);
      running+=i===1||i===n?clusteredSimpson(f,pts[i-1].x,x,48):step*(y0+4*ym+y)/6;
      if(y*y0<0&&abs(y-y0)>100*(1+abs(value)/Math.max(step,abs(b-a))))jump=true;
    }
    pts.push({x,y,running})
  }
  if(a===b)valid=finite(f(a))&&pts.every(p=>finite(p.running));
  if(!finite(running)||jump||a!==b&&abs(running-(a<b?value:-value))>5e-5*(1+abs(value)))valid=false;
  if(prim){
    const z=prim.eval(x0);
    if(pts.some((p,i)=>i%10===0&&(!finite(prim.eval(p.x))||abs((prim.eval(p.x)-z)-p.running)>1e-6*(1+abs(p.running)))))prim=null
  }
  const areaAt=x=>{
    let idx=clamp(Math.round((x-x0)/step),0,n),p=pts[idx];
    return p.running+(idx===0||idx===n?clusteredSimpson(f,p.x,x,48):simpson(f,p.x,x,4))
  },start=areaAt(a);
  const F=prim?prim.eval:x=>areaAt(x)-start;
  for(const p of pts)p.z=prim?prim.eval(p.x):p.running-start;
  if(!pts.every(p=>finite(p.y)&&finite(p.z)))valid=false;
  cache.newtonSig=sig;
  return cache.newtonData={a,b,x0,x1,f,F,pts,valid,prim,value,areaAt,start}
}
function newtonValues(){
  const base=newtonTable(),{a,b,F,f}=base,C=S.offset;
  const t=a+(b-a)*S.travel/100;
  const dt=(b-a)*S.bandWidth/100*(S.travel+S.bandWidth<=100+1e-8?1:-1);
  const q=clamp(t+dt,base.x0,base.x1),A=x=>F(x)+C;
  const partial=base.areaAt(t)-base.start,mean=q===t?NaN:(F(q)-F(t))/(q-t);
  return {...base,t,q,dt:q-t,ft:f(t),A,partial,mean,c:C}
}
const studyFont=(px=13,bold=400)=>bold+' '+px+'px "Segoe UI","Microsoft YaHei",sans-serif';
function boundedLabel(s,x,y,w,color='#173156',size=14,align='left',bold=500){
  g.save();g.fillStyle=color;g.textAlign=align;g.textBaseline='middle';g.font=studyFont(size,bold);g.fillText(tr(s),x,y,Math.max(10,w));g.restore()
}
function studyArrow(p,q,c,width=2,head=8,dash=[]){
  if(!p||!q||!finite(p[0]+p[1]+q[0]+q[1]))return;
  const dx=q[0]-p[0],dy=q[1]-p[1],len=Math.hypot(dx,dy);
  if(len<.45)return;
  path(p[0],p[1],q[0],q[1],c,width,dash);
  head=Math.min(head,len*.46);
  g.save();g.translate(q[0],q[1]);g.rotate(Math.atan2(dy,dx));poly([[0,0],[-head,-head*.5],[-head*.86,0],[-head,head*.5]],null,0,c);g.restore()
}
function studyList(parent,items){
  return '<div class="study-facts">'+items.map(([k,v],i)=>'<div><span>'+k+'</span><b id="'+parent+i+'">'+v+'</b></div>').join('')+'</div>'
}
function drawNewton(){
  const v=newtonValues(),{a,b,pts,t,q,A,ft,partial,mean,prim,value,x0,x1,valid}=v;
  const blue=colors[0],orange='#e36a21',green='#07866e',violet='#8751db';
  const compact=W<545||H<530,short=H<428;
  G=null;handles=[];occupied=[];$('coord').textContent='';
  const banner=tool('play:travel',anim?.key==='travel'?'pause':'play',anim?.key==='travel'?'暂停':'播放',!!anim)+tool('newtonAt:100','flag','到终点')+tool('reverseAB','arrow-left-right','互换上下限')+tool('whyNewton','book-open','看推导');
  setToolbar(toolbar(banner));
  const top=mobile()?67:83,bottom=H-(short?9:16),gap=short?10:20;
  const wpad=compact?9:Math.min(54,W*.045),chartH=(bottom-top-gap)/2,chartW=W-2*wpad;
  const translate=(zh,en)=>english?en:zh;
  const L=wpad+(compact?39:62),R=W-wpad-(compact?47:70),X=x=>L+(R-L)*(x-x0)/(x1-x0);
  cache.accumX={L,R,x0,x1,top,bottom};
  if(a===b&&!valid&&finite(ft)){
    boundedLabel('a = b = '+pretty(a),W/2,H*.48,W-36,blue,20,'center',600);
    boundedLabel(translate('上下限重合，积分为 0。','The limits coincide, so the integral is zero.'),W/2,H*.48+35,W-32,green,16,'center');
    syncHTML($('accumNow'),result(translate('该点附近无法画出连续的原函数图。','There is no continuous neighbourhood available to draw the antiderivative.')));
    setReadout('');setCursor('default');return
  }
  if(!valid){
    boundedLabel('请检查函数在整个区间上的连续性',W/2,H*.48,W-36,orange,compact?16:20,'center',600);
    boundedLabel('遇到未定义点或积分估计不稳定，暂不画原函数。',W/2,H*.48+34,W-32,'#657594',14,'center');
    syncHTML($('accumNow'),result('请检查积分区间与定义域。可以先试 sin(x)，区间取 0 到 π。',true));
    setReadout('');setCursor('default');return
  }
  if(chartH<78||R-L<116){
    boundedLabel('收起面板后可看完整联动图',W/2,H*.60,W-20,blue,15,'center',600)
  }else for(const i of [0,1]){
    const topY=top+i*(chartH+gap),T=topY+(short?34:compact?41:55),B=topY+chartH-(short?21:compact?27:37);
    const color=i?green:blue,values=pts.map(p=>i?p.z+S.offset:p.y),mn=Math.min(0,...values),mx=Math.max(0,...values);
    const pad=Math.max((mx-mn)*.13,mn===mx?1:1e-13);
    const y0=mn-pad,y1=mx+pad,Y=h=>B-(h-y0)*(B-T)/(y1-y0);
    const Z=i?A:v.f;
    rounded(wpad,topY,chartW,chartH,compact?12:18,'#fbfdff','#dae4f1');
    const headerY=topY+(short?16:compact?20:26),hx=wpad+(compact?13:22);
    circ(hx,headerY,4,color);
    let title=i?'原函数 F(x)':'被积函数 f(x)';
    if(!compact)title=i?'原函数 F(x)   ·   纵向高度差':'被积函数 f(x)   ·   有向面积';
    boundedLabel(title,hx+12,headerY,chartW*.46-20,color,compact?13:16,'left',650);
    const label=i?(compact?'ΔF':'F(t) − F(a)')+' ≈ '+pretty(partial,compact?3:5):(compact?'t = ':'动点 t = ')+pretty(t,compact?3:4);
    boundedLabel(label,W-hx+2,headerY,chartW*.5-8,'#273c61',compact?13:16,'right',600);
    const step=nice((y1-y0)/Math.max(2,Math.floor((B-T)/(compact?36:48))));
    for(let j=Math.ceil(y0/step);j<=Math.floor(y1/step)&&j<100;j++){
      if(j===0)continue;
      if(prefs.grid)path(L,Y(step*j),R,Y(step*j),'#e0e9f4',1);
      boundedLabel(pretty(step*j,3),L-7,Y(step*j),L-wpad-11,'#7386a1',compact?10:12,'right')
    }
    if(prefs.grid)for(let k=1;k<8;k++)path(L+(R-L)*k/8,T,L+(R-L)*k/8,B,'#e9eff7',1);
    path(L,T,L,B,'#becbde',1.1);path(L,Y(0),R+5,Y(0),'#8496b1',1.35);
    if(x0<0&&x1>0)path(X(0),T,X(0),B,'#9eafc5',1.2);
    boundedLabel('0',L-7,Y(0),22,'#617692',compact?10:12,'right');
    if(!i){
      const s=Math.min(t,a),e=Math.max(t,a);
      for(let sign of [1,-1]){
        let list=[[X(s),Y(0)]];
        for(let k=0;k<=220;k++){
          const x=s+(e-s)*k/220;
          list.push([X(x),Y(sign*Math.max(0,sign*v.f(x)))])
        }
        list.push([X(e),Y(0)]);poly(list,null,0,(sign*(b>=a?1:-1)>0?blue:orange)+'35')
      }
    }
    if(S.showBand&&a!==b){
      g.fillStyle=violet+'15';g.fillRect(X(t),T,X(q)-X(t),B-T);
      path(X(q),T,X(q),B,violet,1.2,[3,4]);
      if(!i){
        let height=Y(mean)-Y(0);
        g.fillStyle=violet+'25';g.fillRect(X(t),Y(0),X(q)-X(t),height);
        path(X(t),Y(mean),X(q),Y(mean),violet,2.3,[5,3])
      }
    }
    poly(pts.map((p,k)=>[X(p.x),Y(values[k])]),color,compact?2.3:3.0);
    const xx=X(t),yy=Y(Z(t));
    if(i){
      const ya=Y(A(a)),yb=Y(A(b)),bx=R+(compact?11:23);
      for(let x of [a,b])circ(X(x),Y(A(x)),4.5,'white',green,2.2);
      path(X(a),ya,bx+4,ya,'#567796',1.3,[5,4]);
      path(xx,yy,bx+4,yy,green,1.25,[5,4]);
      if(abs(ya-yy)>1.5)studyArrow([bx,ya],[bx,yy],green,2,8);
      else circ(bx,ya,3,green);
      if(!compact)boundedLabel('ΔF',bx+7,(ya+yy)/2,34,green,14,'left',600);
      const half=Math.min((x1-x0)*.17,(y1-y0)*.27/Math.max(1e-16,abs(ft)));
      const tx1=Math.max(x0,t-half),tx2=Math.min(x1,t+half);
      path(X(tx1),Y(A(t)+ft*(tx1-t)),X(tx2),Y(A(t)+ft*(tx2-t)),blue,2.5);
      if(S.showBand&&a!==b){path(xx,yy,X(q),Y(A(q)),violet,2,[4,3]);circ(X(q),Y(A(q)),3.6,violet,'white',1.2)}
      if(!compact&&abs(t-b)>(x1-x0)*.18&&abs(ya-yb)>25)
        boundedLabel('F(b)',X(b)+(b>=a?-8:8),yb+(yb-T>25?-12:14),50,green,13,b>=a?'right':'left');
    }else{
      if(!compact&&abs(t-a)>.25*(x1-x0)&&abs(yy-Y(0))>24){
        let left=X(a),dx=xx-left;
        studyArrow([left+dx*.14,Y(0)],[left+dx*.8,Y(0)],'#3e5782',1.9,8);
      }
    }
    path(xx,T,xx,B,'#527dd5',1.4,[5,4]);
    circ(xx,yy,10,color+'22');circ(xx,yy,5.5,color,'white',2.2);
    if(a===b)boundedLabel('a = b = '+pretty(a),clamp(xx,L+35,R-35),B+13,R-L,'#495f82',12,'center');
    else{
      boundedLabel('a = '+pretty(a,3),X(a),B+(compact?12:17),(R-L)*.35,'#53688b',compact?11:13,'center');
      boundedLabel('b = '+pretty(b,3),X(b),B+(compact?12:17),(R-L)*.35,'#53688b',compact?11:13,'center');
      if(abs(xx-L)>50&&abs(xx-R)>50)boundedLabel('t',xx,B+(compact?12:17),20,blue,13,'center',700)
    }
    const str=(i?'斜率 ':'高度 ')+pretty(ft,3);
    const bubbleW=compact?85:119,cx=clamp(xx+(xx>(L+R)/2?-bubbleW*.69:bubbleW*.69),L+bubbleW/2,R-bubbleW/2);
    let sy=clamp(yy+(yy>(T+B)/2?-27:27),T+12,B-12);
    if(B-T>45){
      rounded(cx-bubbleW/2,sy-11,bubbleW,22,6,'#ffffffed','#d2e1fb');
      boundedLabel(str,cx,sy,bubbleW-9,blue,compact?11.4:13,'center',600)
    }
  }
  setCursor('ew-resize');
  const tval=pretty(t,5),d=pretty(partial,6);
  syncHTML($('accumNow'),'<div class="accum-card"><div class="between"><b>t = '+tval+'</b><span>f(t) ≈ '+pretty(ft,5)+'</span></div>'+
    '<div class="accum-main"><span>从 a 到 t 的积分</span><b>≈ '+d+'</b></div><div class="accum-main"><span>F(t) − F(a)</span><b>≈ '+pretty(v.F(t)-v.F(a),6)+'</b></div>'+
    '<p>'+(a===b?'上下限重合，积分为 0。':S.travel>=100?'到达 b。两端的原函数值相减，就得到定积分。':(b<a?'从右向左累积。':'从左向右累积。')+(ft*(b-a)>1e-9?'现在继续前进，积分增大。':ft*(b-a)<-1e-9?'现在继续前进，积分减小。':'此处切线水平，累积量的瞬时变化率为零。'))+'</p></div>');
  const tx=prim?prim.tex:'\\int_{'+toTex(a)+'}^{x} f(u)\\,du';
  const meanNote=S.showBand&&a!==b?section('把紫色窄带缩小')+
    fact('有向宽度 Δx',pretty(v.dt,6))+fact('窄带平均高度',pretty(mean,6))+fact('蓝色切线斜率',pretty(ft,6))+
    '<p class="small">紫色虚线在上图表示平均高度，在下图表示割线。Δx 趋近 0 时，连续的 f 使两种斜率趋于相同。</p>':'';
  setReadout(section('牛顿–莱布尼茨公式')+
    result(formula('\\int_a^b f(x)\\,dx=F(b)-F(a)')+formula('F(x)='+tx+'+C')+
    '当 f 连续且 F′ = f 时成立。'+(prim?'':'此处用数值积分绘制一个原函数。'))+
    fact('F(a)',pretty(A(a),7))+fact('F(b)',pretty(A(b),7))+fact('整个区间的积分','≈ '+pretty(value,7))+
    '<div class="small">拖动两幅图中的竖线。试着改变 C，原函数整体上下移动，两个端点的高度差不变。两图纵轴各自缩放。</div>'+meanNote)
}


function newtonSeek(px,p){
  const a=cache.accumX;if(!a||!newtonTable().valid||S.hi===S.lo)return;
  const x=a.x0+(a.x1-a.x0)*clamp((px-a.L)/(a.R-a.L),0,1);
  const target=snapAbscissa(compiled.f,x,'travel',p,{left:a.x0,right:a.x1,u:(a.R-a.L)/(a.x1-a.x0),X:v=>a.L+(v-a.x0)*(a.R-a.L)/(a.x1-a.x0)});
  const value=clamp((target-S.lo)/(S.hi-S.lo)*100,0,100);
  S.travel=extra.snap?value:+value.toFixed(4);
  updateRanges();requestDraw()
}
function newtonProof(){
  const {a,b,t,A,partial,ft,valid,value}=newtonValues();
  const verified=valid?studyList('nl',[['当前 t',pretty(t,4)],['高度 f(t)',pretty(ft,4)],['累计积分',pretty(partial,5)]]):'';
  showDialog('牛莱定理为什么成立',`<div class="stack study-proof">
    <p>设 f 在包含 a、b 的区间上连续。把上限从 a 移到 t，曲线与横轴之间的有向面积记为 A(t)。</p>
    ${formula('A(t)=\\int_a^t f(x)\\,dx')}${verified}
    <h3>1　多走一小段，会多出多少？</h3><p>再把上限挪动 h。上图的紫带是新增加的部分，带有方向。把这块有向面积除以 h，得到这一小段的平均高度。</p>
    ${formula('\\frac{A(t+h)-A(t)}h=\\frac{1}{h}\\int_t^{t+h}f(x)\\,dx')}
    <h3>2　高度变成斜率</h3><p>上式左边是下图的割线斜率。平均高度夹在这小段上 f 的最小值与最大值之间。由连续性，h 趋近 0 时两个值都趋向 f(t)，割线也趋向切线。</p>
    ${formula("A'(t)=f(t)")}
    <h3>3　为什么只用两个端点？</h3><p>任取原函数 F，它和 A 的导数相同，两者只差一个常数。A(a) 为 0，所以 A(t) = F(t) − F(a)。让 t 走到 b，得到</p>
    ${result(formula('\\int_a^b f(x)\\,dx=F(b)-F(a)')+(valid?fact('当前端点代入',pretty(A(b),5)+' − ('+pretty(A(a),5)+') ≈ '+pretty(value,5)):''))}
    <h3>再看一眼中间的点</h3><p>把路程分成几段，每段对应的原函数高度差相加。中间端点出现两次，正负相消。</p>
    ${formula('[F(c)-F(a)]+[F(b)-F(c)]')}${formula('=F(b)-F(a)')}
    <p class="small">积分反映净变化。几何面积要在从小到大的区间内积 |f|。曲线不连续、有无穷间断点时，需另行检查定理条件。</p></div>
    <div class="dialog-foot">${button('newtonThin','shrink','缩小紫带','outline')+button('newtonAt:100','flag','走到终点','primary')}</div>`)
}
Object.assign(actions,{
  newtonAt(p){if(modal.open)modal.close();saveUndo();S.travel=+p;updateRanges();requestDraw();persist()},
  reverseAB(){saveUndo();[S.lo,S.hi]=[S.hi,S.lo];updateRanges();requestDraw();persist()},
  newtonThin(){modal.close();saveUndo();S.showBand=true;S.bandWidth=Math.max(.1,S.bandWidth/10);render()},
  whyNewton:newtonProof
});
cal('area','牛莱定理 · 从高度到斜率','sin(x)','上图的高度，为什么等于下图的斜率？','拖动 t，观察面积先增大后减小。|下图的原函数可取负余弦。调整常数 C，起点与终点等量升降。|整周期的净变化为 0。',{lo:0,hi:TAU,areaMode:'ftc',travel:32});
cal('area','牛莱定理 · 三次原函数','x^2-1','曲线在横轴下面时，原函数在做什么？','从左到右扫过两个零点。|被积函数为负时原函数递减。|零点对应水平切线，比较两个端点的净变化。',{lo:-2,hi:2,areaMode:'ftc',travel:45});
cal('area','牛莱定理 · 倒走的积分','exp(x)','上限比下限小时，为什么结果为负？','从 1 走到 −1。被积函数始终为正，但步长为负。|走到终点，互换上下限，核对两次结果只差一个符号。',{lo:1,hi:-1,areaMode:'ftc',travel:75});
