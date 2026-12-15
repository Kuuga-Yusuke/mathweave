'use strict';
// All dictionaries ship with the app. User input, formulas and saved work stay local.
let english=false;
try{english=localStorage.getItem('mathscape.lang')==='en'}catch{}
const L=(zh,en)=>english?en:zh;
const lexicon=new Map(), han=/[\u3400-\u9fff]/;
function vocabulary(pairs){for(const [source,target] of pairs)lexicon.set(source,target)}
function say(s){return english?(lexicon.get(s)??s):s}
function tr(s){
  if(!english||typeof s!=='string'||!han.test(s))return s;
  const core=s.trim();
  if(!core||core==='中文')return s;
  const result=lexicon.get(core)??phrasesEN(core);
  return result&&result!==core?s.replace(core,()=>result):s
}
function phrasesEN(s){
  let a;
  if((a=s.match(/^播放或暂停 (.+)$/)))return 'Play or pause '+tr(a[1]);
  if((a=s.match(/^调节 (.+)$/)))return 'Adjust '+tr(a[1]);
  if((a=s.match(/^(.+?) 的数值$/)))return 'Value of '+tr(a[1]);
  if((a=s.match(/^选中 (.+?) 并调整参数$/)))return 'Select '+a[1]+' to adjust its parameters';
  if((a=s.match(/^点击编辑 (.*)$/)))return 'Edit '+a[1];
  if((a=s.match(/^向右走 1，纵坐标变化 (.+)。$/)))return 'One step right changes y by '+a[1]+'.';
  if((a=s.match(/^定义域为 (.*)$/)))return 'Domain  '+a[1];
  if((a=s.match(/^排除 (.*)$/)))return 'Exclude '+a[1];
  if((a=s.match(/^可用变量 (.*?)。选中内容再点根号或分式/)))return 'Available variables are '+tr(a[1])+'. Select part of the expression to wrap it in a root or fraction.';
  if((a=s.match(/^([②③]) 消元得到(.*)$/)))return a[1]+' Eliminate the parameter · '+tr(a[2]);
  if(s.endsWith('实际轨迹还受参数区间限制。'))return tr(s.replace(/\s*实际轨迹还受参数区间限制。$/,''))+' The parameter range still restricts the path.';
  if((a=s.match(/^普通方程描述候选轨迹。当前只绘出参数从 (.*?) 到 (.*?) 的/)))return 'The Cartesian equation gives possible points. This graph uses only parameter values from '+a[1]+' to '+a[2]+'. Check the original range, denominators and signs after eliminating the parameter.';
  if((a=s.match(/^以 (.*) 为中心$/)))return 'Centre '+a[1];
  if((a=s.match(/^同一块区域，积分仍约为 (.*)$/)))return 'Same region. Integral ≈ '+a[1];
  if((a=s.match(/^换成(.*)$/)))return 'Switch to '+tr(a[1]);
  if((a=s.match(/^第 (.*) 次谐波幅值$/)))return 'Harmonic '+a[1]+' magnitude';
  if((a=s.match(/^无穷上限的收敛域\s*(.*)$/)))return 'Convergence at infinity  '+a[1];
  if(s.startsWith('夹角约为 '))return 'Angle ≈ '+s.slice(5);
  if((a=s.match(/^(.+?) 至 (.+)$/)))return a[1]+' to '+a[2];
  if(s.startsWith('试绘 '))return 'Card '+s.slice(3);
  if(s.endsWith(' 已答对'))return s.replace(' 已答对',' correct');
  if((a=s.match(/^偶次幂要求 x、y 非负，分别不超过 (.+?) 和 (.*?)。/)))return 'Even powers restrict x to [0, '+a[1]+'] and y to [0, '+a[2]+']. Keep those bounds when eliminating t.';
  if(s.startsWith('作平方差，t²'))return 'Subtract the squares to cancel t² and its reciprocal. Exclude t = 0. Positive and negative t trace separate branches.';
  if((a=s.match(/^参数 (.*) 的滑块范围/)))return 'Slider range for '+a[1];
  if((a=s.match(/^请输入 (.+?) 到 (.+?) 的整数/)))return 'Enter an integer from '+a[1]+' to '+a[2]+'.';
  if((a=s.match(/^无法识别 “(.+)”$/)))return 'Unknown symbol “'+a[1]+'”';
  if((a=s.match(/^请检查 “(.*?)” 附近的写法/)))return 'Check the expression near “'+a[1]+'”.';
  if((a=s.match(/^暂不支持命令 (.*?)，/)))return 'Unsupported command '+a[1]+'. See the input guide.';
  if((a=s.match(/^此处不能使用 (.*?)。可用变量为 (.*)/)))return 'Cannot use '+a[1]+' here. Available variables are '+tr(a[2]).replaceAll('、',', ')+'.';
  if((a=s.match(/^(.*?) 需要 (\d+) 个参数/)))return a[1]+' takes '+a[2]+(+a[2]===1?' argument.':' arguments.');
  if((a=s.match(/^平移后，纵截距为 (.*)/)))return 'Shifted y-intercept  '+a[1];
  if((a=s.match(/^当前视窗内未找到孤立(.+?)。$/)))return 'No isolated '+({'零点':'roots','交点':'intersections','极值':'extrema','截距':'intercepts'}[a[1]]||'points')+' found in this view.';
  if((a=s.match(/^确认后转到(.*?)，可撤销返回。$/)))return 'Confirm to open '+tr(a[1])+'. Undo to return.';
  if((a=s.match(/^两个分量线性相关/)))return 'The components are linearly related, so the path is only a line segment.';
  if((a=s.match(/^从(横|纵)坐标解出 t，/)))return 'Solve the '+(a[1]==='横'?'x':'y')+' equation for t, substitute into the other and keep the original bounds.';
  if(s.startsWith('分别解出 cos t 与 sin t'))return 'Solve for cos t and sin t. Their squared sum is 1, eliminating t. Increasing t traces the path '+(s.includes('逆时针')?'anticlockwise.':'clockwise.');
  if((a=s.match(/^方向向量为 (.*?)。从 t = 0 到当前点的距离为 (.*)/)))return 'Direction '+a[1]+'. Distance from the point at t = 0 is '+a[2].replace('。','.');
  if(s.endsWith('（取相反数）'))return tr(s.slice(0,-6))+' (negated)';
  if(s.includes('曲线已固定。'))return 'Curve locked. '+tr(s.split('。').slice(1).join('。'));
  if((a=s.match(/^(.*)（弧度）$/)))return tr(a[1])+' (rad)';
  if((a=s.match(/^(.*)轴平移$/)))return 'Shift along '+tr(a[1]);
  if((a=s.match(/^离心率恒为 (.*)。$/)))return 'Eccentricity is always '+a[1]+'.';
  if((a=s.match(/^椭圆离心率/)))return 'Ellipses require 0 ≤ e < 1.';
  if(s.includes('（取相反数）'))return tr(s.replace('（取相反数）',' (negated)'));
  return s.replace(/[\u3400-\u9fff]+/g,c=>lexicon.get(c)??c).replace(/　/g,'  ')
}
function localAttr(el,key){
  const v=el.getAttribute(key);
  if(v&&han.test(v)){const t=tr(v);if(t!==v)el.setAttribute(key,t)}
}
const localizedAttrs=['title','aria-label','placeholder','alt','aria-description','aria-valuetext'];
function localize(el){
  if(!english||!el)return;
  if(el.nodeType===3){
    if(han.test(el.data)){const t=tr(el.data);if(el.data!==t)el.data=t}
    return
  }
  if(el.nodeType!==1||['SCRIPT','STYLE','CODE','svg','math'].includes(el.tagName)||el.classList.contains('katex')||el.hasAttribute('data-no-i18n'))return;
  if(el.hasAttributes())for(let attr of localizedAttrs)if(el.hasAttribute(attr))localAttr(el,attr);
  if(el.tagName==='TEXTAREA')return;
  for(let c=el.firstChild;c;c=c.nextSibling)localize(c)
}
const langObserver=new MutationObserver(changes=>{
  if(!english)return;
  for(let change of changes){
    const el=change.target;
    if(!el.isConnected||el.tagName==='TEXTAREA'||el.tagName==='CODE')continue;
    if(change.type==='attributes')localAttr(el,change.attributeName);
    else if(change.type==='characterData'){if(!el.parentElement?.closest('textarea,code,.katex'))localize(el)}
    else for(let node of change.addedNodes)if(node.isConnected)localize(node)
  }
});
