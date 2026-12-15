'use strict';
// Append after the previous examples so that saved indices and existing cards remain valid.
const checkmarkIndex=examples.plot.length;
fx('对勾函数与水平线',['x+a/x','k'],{a:1,k:2.5},
'拖动水平线，观察两个交点怎样合为一个切点。',
'先取 a > 0。虚线 y = x 是斜渐近线，x = 0 不在定义域内。两支关于原点对称。|在正半轴，f(x) − 2√a = (x − √a)² / x ≥ 0。最低点是 (√a, 2√a)。由奇性，左支最高点是 (−√a, −2√a)。|让水平线 y = k 上下移动。交点满足 x² − kx + a = 0。判别式 k² − 4a 从负变正，交点由 0 个变成 1 个再变成 2 个。|有两个交点时，两横坐标之积为 a。调大 a，看同一条水平线还能否碰到曲线。',
{checkmark:true,view:{x:0,y:0,z:.81},ranges:{a:[.16,4,.01],k:[-5,5,.01]}});
examplesEN.plot.push(['Checkmark curve and a level line','Move the horizontal line and watch two intersections merge into a tangent.',
'Start with a > 0. The dashed line y = x is a slant asymptote. Zero is excluded. The branches are symmetric about the origin.',
'For positive x, f(x) − 2√a = (x − √a)² / x ≥ 0. The minimum is (√a, 2√a). Odd symmetry gives the other turning point (−√a, −2√a).',
'Move y = k. The roots of x² − kx + a = 0 give the intersections. As k² − 4a crosses zero, their number goes from zero to one to two.',
'The two roots have product a. Increase a and see whether the same line can still reach the graph.']);
function checkmarkReady(){
 if(!S.checkmark||S.exam||S.type!=='plot'||S.curves.length!==2||S.selectedLine!=null)return false;
 return ['x+a/x','k'].every((raw,i)=>{
   const c=S.curves[i];
   return c.raw===raw&&!c.locked&&!c.local&&!c.hidden&&Object.entries(c.tune||{}).every(([key,val])=>val===(key==='gain'?1:0))
 })
}
function checkmarkStats(){
 const {a,k}=S.p,r=Math.sqrt(a),d=k*k-4*a;
 const tangent=Math.abs(d)<=16*Number.EPSILON*Math.max(k*k,Math.abs(4*a));
 const large=(k+(k<0?-1:1)*Math.sqrt(Math.max(0,d)))/2;
 const roots=a===0?(k?[k]:[]):tangent?[k/2]:d<0?[]:[large,a/large].sort((x,y)=>x-y);
 return {a,k,r,d,roots}
}
function checkmarkPanel(){
 return '<div class="tick-lab"><div class="between"><b>'+L('对勾函数','Checkmark curve')+'</b>'+button('lesson','book-open',L('为什么？','Why?'),'tiny')+'</div>'+
 '<div class="sliders smart-sliders">'+slider('p.a','a',.16,4,.01,L('曲线参数','Coefficient'))+slider('p.k','k',-5,5,.01,L('水平线高度','Level'))+'</div>'+
 '<div class="tick-choices">'+[['left',L('左支相切','Left tangent')],['none',L('无交点','No roots')],['right',L('右支相切','Right tangent')],['two',L('两交点','Two roots')]].map(([k,v])=>button('tickLevel:'+k,'',v,'tiny')).join('')+'</div><div id="tickInfo"></div>'+button('tickExam','arrow-right',L('试一试 · 2018 理科第 21 题','Try 2018 Science · Q21'),'tiny')+'</div>'
}
actions.tickExam=()=>actions.atlasGo('18l',21);
actions.tickLevel=key=>{
 if(!checkmarkReady())return;
 if(!(S.p.a>0))return toast(L('先把 a 调为正数。','Set a positive value for a first.'));
 const h=2*Math.sqrt(S.p.a);
 inputNumber('p.k',({left:-h,right:h,none:0,two:h+.5})[key])
};

function checkmarkGuides(){
 const {r,k,a,d,roots}=checkmarkStats();
 if(a!==0)straight(1,0,'#91a4bf',1.6,[6,6]);
 if(a>0&&!S.hideFeatures){
   for(const s of [-1,1]){
     const y=2*s*r,x=s*r;
     segment(x,0,x,y,colors[2],1.5,[5,4]);
     segment(0,y,x,y,colors[2],1.5,[5,4]);
     if(S.analysis!=='peak'&&!(S.analysis==='cross'&&Math.abs(k-y)<1e-8)){
       graphDot(x,y,colors[2],W<500?(s===1?'M':'N'):(s===1?'M  ':'N  ')+coordText(x,y,3),s===1?'se':'nw',true)
     }
   }
 }
 if(!a)graphDot(0,0,colors[0],L('不取','Excluded'),'sw');
 const el=$('tickInfo');if(!el)return;
 const count=roots.length,discr=count===1&&a>0?'0':pretty(d,5);
 const info=a===0?L('原式在 0 无定义','Zero stays excluded'):'Δ = k² − 4a = '+discr;
 const levels=a>0?'M '+coordText(r,2*r,3)+'　N '+coordText(-r,-2*r,3):L('正参数时出现两个转折点。','Both turns require a positive a.');
 syncHTML(el,'<div class="between"><span>'+info+'</span><b>'+L(count+' 个交点',count+(count===1?' intersection':' intersections'))+'</b></div><div>'+levels+'</div>');
}
