'use strict';
// Append after the previous examples so that saved indices and existing cards remain valid.
const checkmarkIndex=examples.plot.length;
fx('对勾函数与水平线',['x+a/x','k'],{a:1,k:2.5},
'拖动水平线，观察两个交点怎样合为一个切点。',
'先取 a > 0。虚线 y = x 是斜渐近线，x = 0 不在定义域内。两支关于原点对称。|在正半轴，f(x) − 2√a = (x − √a)² / x ≥ 0。最低点是 (√a, 2√a)。由奇性，左支最高点是 (−√a, −2√a)。|让水平线 y = k 上下移动。交点满足 x² − kx + a = 0。判别式 k² − 4a 从负变正，交点由 0 个变成 1 个再变成 2 个。|有两个交点时，两横坐标之积为 a。调大 a，看同一条水平线还能否碰到曲线。',
{checkmark:true,tickAsymptote:false,view:{x:0,y:0,z:.81},ranges:{a:[.16,4,.01],k:[-5,5,.01]}});
examplesEN.plot.push(['Checkmark curve and a level line','Move the horizontal line and watch two intersections merge into a tangent.',
'Start with a > 0. The dashed line y = x is a slant asymptote. Zero is excluded. The branches are symmetric about the origin.',
'For positive x, f(x) − 2√a = (x − √a)² / x ≥ 0. The minimum is (√a, 2√a). Odd symmetry gives the other turning point (−√a, −2√a).',
'Move y = k. The roots of x² − kx + a = 0 give the intersections. As k² − 4a crosses zero, their number goes from zero to one to two.',
'The two roots have product a. Increase a and see whether the same line can still reach the graph.']);
// The slant asymptote and turning points belong to f. Their visibility
// does not depend on the level line, the current tool or the analysis eye.
function checkmarkSource(){
 if(!S.checkmark||S.exam||S.type!=='plot')return;
 const c=S.curves[0];
 if(c?.raw==='x+a/x'&&!c.hidden)return c
}
function checkmarkReady(){
 if(!checkmarkSource()||S.curves.length!==2||S.selectedLine!=null)return false;
 return ['x+a/x','k'].every((raw,i)=>{
   const c=S.curves[i];
   return c.raw===raw&&!c.locked&&!c.local&&Object.entries(c.tune||{}).every(([key,val])=>val===(key==='gain'?1:0))
 })
}
function checkmarkOptions(){
 if(!checkmarkSource())return '';
 return '<div class="tick-options">'+
   check('tickAsymptote',L('渐近线','Asymptote'),S.tickAsymptote!==false)+
   check('tickCoords',L('极值点坐标','Extrema labels'),S.tickCoords!==false)+'</div>'
}
function checkmarkStats(){
 const {a,k}=S.p,r=Math.sqrt(a),d=k*k-4*a;
 const tangent=Math.abs(d)<=16*Number.EPSILON*Math.max(k*k,Math.abs(4*a));
 const large=(k+(k<0?-1:1)*Math.sqrt(Math.max(0,d)))/2;
 const roots=a===0?(k?[k]:[]):tangent?[k/2]:d<0?[]:[large,a/large].sort((x,y)=>x-y);
 return {a,k,r,d,roots}
}
function checkmarkPanel(){
 const level=S.curves[1].hidden?L('水平线已隐藏','Level hidden'):L('水平线高度','Level');
 return '<div class="tick-lab"><div class="between"><b>'+L('对勾函数','Checkmark curve')+'</b>'+button('lesson','book-open',L('为什么？','Why?'),'tiny')+'</div>'+
 '<div class="sliders smart-sliders">'+slider('p.a','a',.16,4,.01,L('曲线参数','Coefficient'))+slider('p.k','k',-5,5,.01,level)+'</div>'+
 '<div class="tick-choices">'+[['left',L('左支相切','Left tangent')],['none',L('无交点','No roots')],['right',L('右支相切','Right tangent')],['two',L('两交点','Two roots')]].map(([k,v])=>button('tickLevel:'+k,'',v,'tiny')).join('')+'</div><div id="tickInfo"></div>'+button('tickExam','arrow-right',L('试一试 · 2018 理科第 21 题','Try 2018 Science · Q21'),'tiny')+'</div>'
}
actions.tickExam=()=>actions.atlasGo('18l',21);
actions.tickLevel=key=>{
 if(!checkmarkReady())return;
 if(!(S.p.a>0))return toast(L('先把 a 调为正数。','Set a positive value for a first.'));
 const h=2*Math.sqrt(S.p.a);
 const hidden=S.curves[1].hidden;
 inputNumber('p.k',({left:-h,right:h,none:0,two:h+.5})[key]);
 // inputNumber has already taken the undo snapshot for both changes.
 if(hidden){S.curves[1].hidden=false;render()}
};

function checkmarkGuides(){
 const c=checkmarkSource();
 if(!c)return [];
 const {a}=curveEnv(c),{gain=1,dx=0,dy=0}=c.tune||{};
 if(!finite(a)||!gain)return [];
 if(a!==0&&S.tickAsymptote!==false)straight(gain,dy-gain*dx,'#91a4bf',1.6,[6,6]);
 if(a<=0)return [];
 const r=Math.sqrt(a);
 return [{name:'M',x:dx+r,y:dy+2*gain*r},{name:'N',x:dx-r,y:dy-2*gain*r}]
}
function drawCheckmarkPoints(extrema,drawn){
 const c=checkmarkSource();
 if(!c)return;
 for(const p of extrema){
   // Suppress a duplicate only if an analysis point actually occupies
   // this position. Hiding a tangent must immediately reveal M or N.
   if(drawn.some(q=>locDist(p,q)*G.u<.5))continue;
   const label=S.tickCoords===false?p.name:p.name+'  '+pointCanvas(p,3);
   graphDot(p.x,p.y,colors[2],label,p.name==='M'?'se':'nw',true)
 }
 if(curveEnv(c).a===0)graphDot(c.tune?.dx||0,c.tune?.dy||0,c.color,L('不取','Excluded'),'sw');
 const el=$('tickInfo');if(!el)return;
 let html='';
 if(checkmarkReady()&&!S.curves[1].hidden){
   const {a,d,roots}=checkmarkStats(),count=roots.length;
   const discr=count===1&&a>0?'0':pretty(d,5);
   const info=a===0?L('原式在 0 无定义','Zero stays excluded'):'Δ = k² − 4a = '+discr;
   html='<div class="between"><span>'+info+'</span><b>'+L(count+' 个交点',count+(count===1?' intersection':' intersections'))+'</b></div>'
 }
 if(S.tickCoords!==false&&extrema.length)html+='<div>'+extrema.map(p=>p.name+' '+pointCanvas(p,3)).join('　')+'</div>';
 if(!extrema.length)html+='<div>'+L('正参数时出现两个转折点。','Both turns require a positive a.')+'</div>';
 syncHTML(el,html)
}
