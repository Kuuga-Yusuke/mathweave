const fs=require('fs'),path=require('path'),data=require('./new-cards.json'),modules=['函数绘图','解析几何','微积分','三维空间','复变函数','工程变换','工具箱'];
const output=path.resolve(__dirname,'数境-LaTeX试绘卡.html');
const names={X:'x(t)',Y:'y(t)',Z:'z(t)',weight:'ρ',vx:'P',vy:'Q',vz:'R',raw:'表达式',low:'内层下限',high:'内层上限',ma:'矩阵 A',mb:'矩阵 B',va:'向量 a',vb:'向量 b',values:'样本数据'};
const fields={x0:'x₀',h:'h',lo:'下限 a',hi:'上限 b',t0:'起点',t1:'终点',n:'阶数',span:'范围',r:'球半径',x1:'外层下限',x2:'外层上限',u1:'u 上限',v1:'v 上限',re:'实部',im:'虚部',freq:'频率',T:'T',period:'周期',N:'谐波数',sigma:'σ',omega:'ω'};
const rawLabels={plot:'f(x)',polar:'r(θ)',implicit:'完整等式',diff:'f(x)',limit:'f(x)',area:'f(x)',taylor:'f(x)',surface:'z',surfInt:'z(x,y)',double:'f(x,y)',domain:'w',series:'f(t)',fourier:'f(t)',laplace:'f(t)',compute:'算式'};
const routes={plot:'直角坐标函数',implicit:'函数绘图 → 隐式曲线',double:'二重积分'};
const help=[
 '点绘图面板顶部的四个标签切换坐标。直角坐标测试时可先隐藏其他曲线，再单独观察一条。',
 '将完整等式粘贴到「函数绘图 → 隐式曲线」。要研究相切和相交，按卡片提示在「解析几何」中设置参数。',
 '只粘贴函数本身。求导点、取样距离、积分区间与展开阶数分别在下方参数框设置。',
 '曲面输入关于 x、y 的公式。二重积分先选坐标和积分次序，再填函数与上下界。参数曲面的三行分别复制。',
 '用 z 表示复变量，i 是虚数单位。改变黑色输入点，对照输出的模与辐角。色相表示辐角，亮度与模有关。',
 '只输入时间信号 f(t)。傅里叶变换使用 Hz，拉普拉斯变换使用角频率。自定义信号按有限时间窗计算。',
 '科学计算可直接粘贴算式。矩阵与向量保留空格和换行，方程与坐标按框输入。结果以数值为主。'
];
const namesEN={X:'x(t)',Y:'y(t)',Z:'z(t)',raw:'Formula',low:'Inner lower',high:'Inner upper',ma:'Matrix A',mb:'Matrix B',va:'Vector a',vb:'Vector b',values:'Data',weight:'ρ',vx:'P',vy:'Q',vz:'R'};
const englishField={lo:'Lower a',hi:'Upper b',t0:'Start',t1:'End',n:'Degree',span:'Range',r:'Radius',x1:'Outer lower',x2:'Outer upper',u1:'Upper u',v1:'Upper v',re:'Real',im:'Imaginary',freq:'Frequency',period:'Period',N:'Harmonics'};
const enHelp=[
 'Use the four tabs in Graphs to switch coordinates. Hide other curves to check a Cartesian graph on its own.',
 'Paste an equation in Graphs → Implicit. To study tangents and crossings, use the same parameters in Geometry.',
 'Paste only the function. Set the point, spacing, limits or degree separately. The last three cards open the fundamental theorem view.',
 'Surfaces use x and y. For a double integral, set the coordinates and order first. For a line or surface integral, compare both orientations. Enter components separately.',
 'Use z for the input and i for the imaginary unit. Move the black point. Hue shows the argument and brightness tracks modulus.',
 'Enter only the signal f(t). Fourier transforms use Hz. Laplace transforms use angular frequency. Custom signals use a finite window.',
 'Use a full expression in Calculator. Keep spaces and line breaks for matrices and vectors. Enter coefficients and coordinates separately.'
];
const translated=data.map((d,id)=>{
 const e=d.en,tag=({plot:'Cartesian graph',implicit:'Graphs → Implicit',param:'Parametric surface',diff:'Derivative'})[d.type]||e.caption;
 const suffix=d.preset==='ftc'?' · Fundamental theorem':d.type==='double'?' · '+({xy:'y first',yx:'x first',polar:'Polar'})[d.mode]:d.type==='pathInt'?' · '+(d.entries.vx?'Work':'Arc length'):d.type==='surfInt'?' · '+(d.entries.vx?'Flux':'Surface area'):'';
 const labels=Object.keys(d.entries).map(k=>k==='raw'?({implicit:'Equation',compute:'Input',surfInt:'z(x,y)'})[d.type]||rawLabels[d.type]:d.type==='param'?k.toLowerCase()+'(u,v)':namesEN[k]);
 const pars=Object.keys(d.fields).map(k=>englishField[k]||fields[k]||k.replace('p.','').toLowerCase());
 return {title:e.title,note:e.note,tag:String(id+1).padStart(2,'0')+'　'+tag+suffix,labels,pars,img:d.img&&d.img!==e.img?e.img:null}
});

const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M4 16c-1 0-1-1-1-2V6a3 3 0 0 1 3-3h8q2 0 2 2"/></svg>';
const logo=fs.readFileSync(path.join(__dirname,'dist/logo.svg')).toString('base64');
const cards=data.map((d,id)=>{
 let inputs=Object.entries(d.entries).map(([k,v])=>{
 const title=k==='raw'?rawLabels[d.type]:d.type==='param'?k.toLowerCase()+'(u,v)':names[k];
 return `<div class="entry"><small>${title}</small><code>${esc(v)}</code><button class="copy" title="复制 ${title}">${icon}<span>复制</span></button></div>`
 }).join('');
 const pars=Object.entries(d.fields).map(([k,v])=>`<button class="param" title="复制这个值"><span>${fields[k]||k.replace('p.','').toLowerCase()} = </span><code>${esc(v)}</code></button>`).join('');
 const result=['1.61803398875','1','5','120','2√2，−√2','det A = 1','90°','均值 3','r = 2　θ = 60°'][id-44]||'';
 let t=routes[d.type]||d.caption;
 if(d.preset==='ftc')t+=' · 牛莱定理';
 if(d.type==='pathInt')t+=d.entries.vx?' · 做功':' · 弧长';
 if(d.type==='surfInt')t+=d.entries.vx?' · 通量':' · 面积';
 if(d.type==='double')t+=' · '+({xy:'先积 y',yx:'先积 x',polar:'极坐标'})[d.mode];
 return `<article data-group="${d.group}"><div class="info"><div class="head"><span class="tag">${String(id+1).padStart(2,'0')}　${t}</span><label><input type="checkbox" value="${id}">已测试</label></div><h2>${d.title}</h2>
 ${inputs}${pars?'<div class="params">'+pars+'</div>':''}<p>${esc(d.note)}</p><a class="jump" href="数境-数学实验室.html#card/${id+1}" target="_blank" rel="noopener">载入绘图 ↗</a></div>
 ${d.img?`<button class="zoom" aria-label="放大查看${d.title}"><img loading="lazy" alt="${d.title}参考图" src="${d.img}"><b>＋</b></button>`:`<div class="out"><small>预期结果</small><strong>${result}</strong></div>`}</article>`
}).join('');
let html=`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>数境 · LaTeX 试绘卡</title>
<style>
*{box-sizing:border-box}body{margin:0;color:#162846;background:#f3f6fc;font:15px/1.55 "Segoe UI","Microsoft YaHei",sans-serif}main,header>div{max-width:1080px;margin:auto;padding:0 24px}header{padding:19px 0 27px;background:#fff;border-bottom:1px solid #dee5f2}header>div,.head,.bar,.entry,.brand,.find,.copy,label,.out,.top{display:flex;align-items:center}header>div{display:block}.top,.head,.bar{justify-content:space-between}.brand{font-size:21px;gap:8px;font-weight:700}.brand img{width:36px}.meter{font-size:13px;color:#526a8b}progress{accent-color:#285ff4;width:116px;vertical-align:middle;margin-left:12px;height:10px}h1{margin:18px 0 6px;font-size:30px;letter-spacing:.02em}p{margin:0;color:#475d7e}button,input{font:inherit;color:inherit}button{cursor:pointer;border:none;background:none;border-radius:8px}button:focus-visible{outline:2px solid #326bed;outline-offset:2px}button:hover{background:#e6eeff;color:#1759de}nav{display:flex;gap:5px;flex-wrap:wrap;padding:17px 0 12px}nav button{padding:8px 14px;font-size:14px;font-weight:550}nav button.on{background:#245ef6;color:white}nav button span{font-size:12px;opacity:.72;margin-left:6px}.stick{position:sticky;top:0;z-index:3;background:#f3f6fcf7;backdrop-filter:blur(10px);padding-bottom:12px}.find{gap:10px;flex-wrap:wrap}.find input[type=search]{border:1px solid #d7e2f4;padding:7px 12px;border-radius:9px;width:220px;background:white;font-size:14px}.find input:focus{outline-color:#7b9cfb}#hint{font-size:14px;padding:11px 15px;background:#e6efff;color:#2b527e;margin:0 0 14px;border-radius:11px}article{background:white;border:1px solid #dee6f3;border-radius:16px;padding:21px;display:grid;grid-template-columns:minmax(0,1fr) 35%;gap:24px;align-items:center;margin-bottom:15px;box-shadow:0 3px 8px #1a335403}article[hidden]{display:none}.head{gap:7px}.tag{font-size:13px;font-weight:570;color:#245fed}.info{min-width:0}.info p{margin-top:12px;font-size:14px}h2{font-size:20px;margin:6px 0 12px}code{font-family:Consolas,monospace;font-size:15px}.entry{gap:10px;background:#f5f8fd;border:1px solid #e1e8f6;border-radius:10px;padding:8px 8px 8px 13px;margin:6px 0;min-height:50px}.entry code{white-space:pre-wrap;overflow-wrap:anywhere;flex:1;user-select:all}.entry small{min-width:46px;color:#627496}.copy{padding:7px 10px;background:white;border:1px solid #dce5f7;color:#1f59db;gap:5px;font-size:13px;flex:none}.copy.ok,.param.ok{color:#037452;background:#e0f8ef}.params{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.param{border-radius:6px;padding:4px 9px;color:#235380;background:#edf3fd;font-size:13px}.param code{font-size:14px}label{gap:5px;color:#536885;cursor:pointer;font-size:13px}input[type=checkbox]{accent-color:#2462eb;width:16px;height:16px}article:has(input:checked){border-color:#9bdacb}article:has(input:checked) label{color:#0b825e}.zoom{border:1px solid #e5ebf6;border-radius:11px;position:relative;overflow:hidden;width:100%;padding:0}.zoom img{display:block;width:100%;height:auto;aspect-ratio:754/516;object-fit:contain;background:white}.zoom b{display:grid;place-items:center;position:absolute;right:8px;top:8px;color:#235efa;background:#ffffffed;border:1px solid #dae5f6;border-radius:8px;width:27px;height:27px}.out{background:linear-gradient(130deg,#eef4ff,#edf8f7);border-radius:12px;flex-direction:column;gap:10px;padding:28px}.out strong{font-size:24px;font-weight:500}.out small{color:#526d85}.bar{align-items:center;gap:12px;flex-wrap:wrap}.bar small{color:#566c8e}#pop{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#193257;color:white;padding:8px 16px;border-radius:9px;z-index:7}#pop:empty{display:none}dialog{border:none;border-radius:15px;max-width:min(900px,96vw);color:#172547;padding:17px}dialog img{display:block;max-width:100%;max-height:76dvh;margin:auto}dialog button{padding:7px 11px;background:#edf4ff}dialog::backdrop{background:#111e38a8}footer{padding:15px 0 32px;color:#536a8d;font-size:13px}
@media(max-width:810px){.stick{position:relative}article{grid-template-columns:minmax(0,1fr);gap:14px;padding:16px}.zoom{max-width:520px;justify-self:center}main,header>div{padding:0 14px}h1{font-size:25px}.meter progress{display:none}nav{gap:3px}nav button{padding:6px 9px}nav button span{display:none}.entry{gap:5px;flex-wrap:wrap;padding:8px}.entry code{font-size:14px}.entry small{width:100%;font-size:12px}.copy{padding:7px}.copy span{display:none}.find{gap:6px}.find input[type=search]{width:186px}.bar small{font-size:12px}header{padding:14px 0 18px}.head{flex-wrap:wrap}.info p,header p{font-size:14px}}
.jump{display:inline-flex;align-self:flex-start;color:#225ff0;font-weight:600;background:#edf4ff;border-radius:8px;text-decoration:none;font-size:13px;margin-top:9px;padding:6px 10px}.jump:hover{background:#dce9ff}#locale{min-width:44px;color:#225ee3;background:#f1f6ff;font-weight:600;font-size:14px;margin-left:auto;margin-right:18px;height:34px;border:1px solid #dae5fb}
html[lang=en] h1{letter-spacing:-.02em}
html[lang=en] .entry small{max-width:85px;line-height:1.25}
html[lang=en] .head label{white-space:nowrap}
#hint{line-height:1.6}
@media(max-width:650px){.top{gap:4px;flex-wrap:wrap}.brand{font-size:18px;letter-spacing:-.03em}.brand img{width:31px}.meter progress{display:none}#locale{margin:0 0 0 auto;min-width:35px;font-size:13px}.meter{font-size:12px;margin-left:7px}.bar{flex-wrap:wrap;gap:4px}.bar .find{gap:7px;flex:1}.bar .find input[type=search]{width:108px;flex:1}.bar small{font-size:12px}.entry{gap:6px;padding:8px}.entry .copy{padding:7px}html[lang=en] .entry small{font-size:12px;max-width:58px}html[lang=en] nav button{padding-inline:8px}}
@media(max-width:360px){html[lang=en] .top .brand{font-size:16px;gap:5px}.bar small{width:100%;text-align:right}html[lang=en] .entry .copy span{display:none}.top{gap:2px}.meter{margin-left:4px}}
</style>
<header><div><div class="top"><div class="brand"><img alt="" src="data:image/svg+xml;base64,${logo}">数境</div><button id="locale" lang="en">EN</button><div class="meter"><span id="score"></span><progress max="${data.length}" value="0"></progress></div></div>
<h1>LaTeX 试绘卡</h1><p>复制一条公式，粘贴到数境的相应输入框。点图可放大核对。两份网页放在同一文件夹时，点「载入绘图」可直接打开实验室。</p></div></header>
<main><div class="stick"><nav>${modules.map((name,i)=>`<button data-id="${i}">${name}<span>${data.filter(o=>o.group===i).length}</span></button>`).join('')}<button data-id="-1">全部<span>${data.length}</span></button></nav>
<div class="bar"><div class="find"><input id="query" type="search" aria-label="查找公式" placeholder="搜索名称、函数或公式"><label><input type="checkbox" id="left">只看未测</label></div><small id="total"></small></div></div>
<div id="hint"></div><section>${cards}</section><div id="empty" hidden>该组暂无符合条件的试绘卡，可更换分组或清除筛选。</div>
<footer>参考图由本机版数境绘制，视窗和标注可能因设备不同而变化。所有测试记录仅保存在当前浏览器。数值采用近似计算。</footer></main>
<dialog><div class="head"><b id="caption"></b><button id="close">关闭</button></div><img alt="放大参考图"></dialog><div role="status" id="pop"></div>
<script>
const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),help=${JSON.stringify(help)};
const labs=all('article'),inputs=all('article input'),navs=all('nav button'),dlg=one('dialog');
let group=0,timer=0;const key='shujing.latex.cards.v1';
try{const done=JSON.parse(localStorage.getItem(key)||'[]');for(const el of inputs)el.checked=done.includes(el.value)}catch{}
const engCards=${JSON.stringify(translated)},enHelp=${JSON.stringify(enHelp)},cats=['Graphs','Geometry','Calculus','3D space','Complex','Transforms','Toolkit','All'];
const originalText=new WeakMap(),chineseImages=new WeakMap();
let en=false;
try{en=localStorage.getItem('mathscape.lang')==='en'}catch{}
function put(el,value){
 if(!el)return;
 if(!originalText.has(el))originalText.set(el,el.textContent);
 el.textContent=en?value:originalText.get(el)
}
function setLocale(){
 document.documentElement.lang=en?'en':'zh-CN';
 document.title=en?'MathWeave · LaTeX cards':'数境 · LaTeX 试绘卡';
 const switcher=one('#locale');
 switcher.textContent=en?'中文':'EN';switcher.setAttribute('aria-label',en?'切换到中文':'Switch to English');
 put(one('.brand').lastChild,'MathWeave');
 put(one('h1'),'LaTeX cards');
 put(one('header p'),'Copy a formula into the matching field or click Open graph to load the whole card. Keep both HTML files together. Click a plot to enlarge it.');
 put(one('#left').parentElement.lastChild,'Untested only');
 put(one('#close'),'Close');put(one('#empty'),'No matching cards. Change the group or clear the filters.');
 put(one('footer'),'Reference plots were drawn in MathWeave. Labels and scale may vary by screen. Completion records stay in this browser. Numerical values are approximate.');
 one('dialog img').alt=en?'Enlarged reference plot':'放大参考图';
 one('#query').placeholder=en?'Search cards or formulas':'搜索名称、函数或公式';
 one('#query').setAttribute('aria-label',en?'Search formulas':'查找公式');
 navs.forEach((b,i)=>put(b.firstChild,cats[i]));
 labs.forEach((el,i)=>{
  const t=engCards[i],find=s=>el.querySelector(s);
  if(!el.dataset.search)el.dataset.search=[t.title,t.note,t.tag,find('h2').textContent,find('p').textContent,find('.tag').textContent].join(' ');put(find('h2'),t.title);put(find('p'),t.note);put(find('.tag'),t.tag);put(find('label').lastChild,'Tested');
  const a=find('.jump');a.setAttribute('href','数境-数学实验室.html#'+(en?'en':'zh')+'/card/'+(i+1));put(a,'Open graph ↗');
  const img=find('img'),title=find('h2').textContent;
  if(img){
    if(t.img){if(!chineseImages.has(img))chineseImages.set(img,img.src);const next=en?t.img:chineseImages.get(img);if(img.src!==next)img.src=next}
    img.alt=en?title+' reference plot':title+'参考图';
    find('.zoom').setAttribute('aria-label',en?'Enlarge '+title:'放大查看'+title)
  }else{
    put(find('.out small'),'Expected result');
    if(i===48||i===51)put(find('.out strong'),i===48?'2√2, −√2':'Mean 3')
  }
  el.querySelectorAll('.entry').forEach((row,n)=>{
   const label=row.querySelector('small');put(label,t.labels[n]);
   const b=row.querySelector('button');b.title=(en?'Copy ':'复制 ')+label.textContent;put(b.querySelector('span'),'Copy')
  });
  el.querySelectorAll('.param').forEach((b,n)=>{put(b.querySelector('span'),t.pars[n]+' = ');b.title=en?'Copy this value':'复制这个值'})
 });
 one('#pop').textContent='';refresh()
}
one('#locale').onclick=()=>{
 const visible=labs.find(el=>!el.hidden&&el.getBoundingClientRect().bottom>one('.stick').getBoundingClientRect().bottom);
 const y=visible?.getBoundingClientRect().top;en=!en;try{localStorage.setItem('mathscape.lang',en?'en':'zh')}catch{}
 setLocale();
 if(visible&&!visible.hidden&&window.scrollY>90)window.scrollBy(0,visible.getBoundingClientRect().top-y)
};

function refresh(){
 const search=one('#query').value.toLowerCase().trim(),left=one('#left').checked;let count=0;
 for(const card of labs){card.hidden=(group!==-1&&+card.dataset.group!==group)||(left&&card.querySelector('input').checked)||(search!==''&&!card.textContent.toLowerCase().includes(search)&&!card.dataset.search.toLowerCase().includes(search));if(!card.hidden)count++}
 for(const b of navs)b.classList.toggle('on',+b.dataset.id===group);
 let done=inputs.filter(b=>b.checked).length;
 one('#score').textContent=(en?'Tested ':'已测试 ')+done+' / '+labs.length;
 one('progress').value=done;one('#total').textContent=en?count+' shown':'当前显示 '+count+' 张';
 one('#hint').textContent=en?(enHelp[group]||'Use a separate field for each expression. Angles are in radians. Hide other graphs to compare with the reference.'):help[group]||'同一张卡中的公式分框填写。请使用弧度制。作图前可以先隐藏其他曲线，以便和参考图比较。';
 one('#empty').hidden=count>0
}
function notifyUser(msg){clearTimeout(timer);one('#pop').textContent=msg;timer=setTimeout(()=>one('#pop').textContent='',1700)}
async function copy(b){
 let el=b.classList.contains('copy')?b.parentElement.querySelector('code'):b.querySelector('code');
 try{await navigator.clipboard.writeText(el.textContent)}catch{
   const range=document.createRange(),s=window.getSelection();range.selectNodeContents(el);s.removeAllRanges();s.addRange(range);
   if(!document.execCommand('copy')){notifyUser(en?'Selected. Press Ctrl+C to copy.':'已选中，请按 Ctrl+C 复制');return}
 }
 b.classList.add('ok');setTimeout(()=>b.classList.remove('ok'),1100);notifyUser(en?'Copied':'已复制')
}
for(const b of all('.copy,.param'))b.onclick=()=>copy(b);
for(const b of navs)b.onclick=()=>{group=+b.dataset.id;one('#query').value='';window.scrollTo(0,0);refresh()};
one('#query').oninput=refresh;one('#left').onchange=refresh;
for(const el of inputs)el.onchange=()=>{try{localStorage.setItem(key,JSON.stringify(inputs.filter(i=>i.checked).map(i=>i.value)))}catch{}refresh()};
for(const b of all('.zoom'))b.onclick=()=>{one('dialog img').src=b.querySelector('img').src;one('#caption').textContent=b.closest('article').querySelector('h2').textContent;dlg.showModal()};
one('#close').onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});setLocale();
</script></html>`;
const license=fs.readFileSync(path.join(__dirname,'LICENSE'),'utf8');
fs.writeFileSync(output,html.replace('<!doctype html>','<!doctype html>\n<!--\n'+license+'\n-->\n'));console.log(output,fs.statSync(output).size);
