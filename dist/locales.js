'use strict';
const paperEN={
  h26:'2026 Gaokao · New Curriculum I',h25:'2025 Gaokao · National I',h24:'2024 Gaokao · New Curriculum I',h23:'2023 Gaokao · New Curriculum I',
  h20a:'2020 Gaokao · National I',h20b:'2020 Gaokao · National II',g26:'2026 Graduate Exam · Math III',g25:'2025 Graduate Exam · Math I',
  g24:'2024 Graduate Exam · Math I',g23:'2023 Graduate Exam · Math II',g22:'2022 Graduate Exam · Math II'
};
const cnQuestions=questions.map(q=>({title:q.title,prompt:q.prompt,observe:q.observe,hint:q.hint,steps:q.steps,trap:q.trap,options:q.options,cases:comparisons[q.id].map(([name,cfg,note])=>[name,note]),logic:reasoning[q.id]}));
const cnExamples=Object.fromEntries(Object.entries(examples).map(([m,es])=>[m,es.map(e=>[e.name,e.hint,...e.steps])]));
const cnCards=formulaCards.map(c=>[c.title,c.note]),cnPapers=Object.fromEntries(Object.entries(papers).map(([k,row])=>[k,row[0]]));
const windowTitle=document.title,descriptionTag=document.querySelector('meta[name="description"]'),chineseDescription=descriptionTag.content;
const headerHtml=document.querySelector('header').innerHTML;
const shellLabels=[...document.querySelectorAll('#side [title],#side [aria-label],#graph,#stage')].map(node=>[node,node.title,node.getAttribute('aria-label')]);
function applyEdition(){
  for(const [i,q] of questions.entries()){
    if(q.data){localiseBook(q);continue}
    const d=english?examEN[q.id]:cnQuestions[i];
    for(const key of ['title','prompt','observe','hint','steps','trap'])q[key]=d[key];
    if(!q.paperChoice&&cnQuestions[i].options)q.options=d.options;
    reasoning[q.id]=d.logic;
    comparisons[q.id].forEach((item,j)=>{item[0]=d.cases[j][0];item[2]=d.cases[j][1]})
  }
  for(const [m,es] of Object.entries(examples)){
    for(const [i,e] of es.entries()){
      const [name,hint,...steps]=(english?examplesEN:cnExamples)[m][i];Object.assign(e,{name,hint,steps})
    }
  }
  formulaCards.forEach((c,i)=>{[c.title,c.note]=(english?cardsEN:cnCards)[i]});
  for(let k in papers)papers[k][0]=(english?paperEN:cnPapers)[k];
  solutions['g26-19'].short=L('局部极大值 8/e²','Local max = 8/e²')
}
function changeShell(){
  langObserver.disconnect();
  document.documentElement.lang=L('zh-CN','en');document.title=L(windowTitle,'MathWeave · Interactive maths lab');
  descriptionTag.content=L(chineseDescription,'Explore graphs, conics, calculus, surfaces, complex mappings and transforms. Try LaTeX formulas and interactive past exam questions.');
  const header=document.querySelector('header');
  header.innerHTML=headerHtml;
  const lang=header.querySelector('.lang-switch');
  lang.innerHTML=languageButtonText();
  lang.title=lang.ariaLabel=L('Switch to English','切换到中文');
  for(let el of $$('[data-icon]',header))el.outerHTML=I(el.dataset.icon,+(el.dataset.size||19));
  for(let [node,t,a] of shellLabels){
    if(t)node.title=tr(t);if(a)node.setAttribute('aria-label',tr(a))
  }
  $('toast').classList.remove('show');$('toast').textContent='';
  if(english){
    localize(header);
    langObserver.observe(document.body,{childList:true,subtree:true,characterData:true,attributeFilter:localizedAttrs})
  }
  applyEdition()
}
function languageButtonText(){return L('EN','中文')}
function langInDialog(title,rebuild){
  const active=examples[S.mod][S.index];
  const map={'历年真题':showBank,'试着作答':()=>solveDialog(currentQuestion()),'关键一步':openReason,'从图像到推导':showSolution,'只看一步提示':()=>actions.hint(),
    '学习地图':learningMap,'第一次使用数境':help,'积分怎么选':integralMap,'二重积分究竟在累加什么':describeDouble,'牛莱定理为什么成立':newtonProof,'沿边界算出内部面积':greenLink,
    '曲线积分实验':fieldCaseMenu,'曲面积分实验':fieldCaseMenu,'极坐标与直角坐标':convertSteps,'参数方程与普通方程':convertSteps};
  if(rebuild)modal.reloadLanguage=rebuild;
  else if(title==='极坐标转直角坐标')modal.reloadLanguage=()=>actions.inputPolar();
  else if(active&&title===active.name)modal.reloadLanguage=lesson;
  else if(title==='示例库')modal.reloadLanguage=()=>exampleLibrary(modal.querySelector('.exlist .active')?.dataset.act.split(':')[1]||S.mod);
  else if(title==='LaTeX 试绘卡')modal.reloadLanguage=()=>cardBrowser(+(modal.querySelector('.cardnav .active')?.dataset.act.split(':')[1]||0));
  else if(title==='添加表达式'||title==='编辑表达式')modal.reloadLanguage=()=>editFormula(editSpec.key);
  else if(isFieldType()&&/^第[一二]类曲[线面]积分/.test(title))modal.reloadLanguage=fieldWhy;
  else modal.reloadLanguage=map[title];
  if(!modal.reloadLanguage)return '';
  return `<button data-act="language" data-no-i18n class="lang-switch" aria-label="${L('Switch to English','切换到中文')}" title="${L('Switch to English','切换到中文')}">${languageButtonText()}</button>`
}
function switchLanguage(){
  const scroll=$('scroll'),pos=scroll.scrollTop;
  const details=$$('details[open]',scroll).map(d=>$$('details',scroll).indexOf(d));
  const isOpen=modal.open,restore=isOpen&&modal.reloadLanguage;
  const branches=modal.open&&$('pieceEditor')&&editSpec?.rows?readPieceInputs():null;
  const recentState=modal.open&&$('recentPanel')?{open:recentOpen(),top:$('recentList').scrollTop,beforeRecall:editSpec.beforeRecall,recentPos:editSpec.recentPos}:null;
  const plainEdit=modal.open&&$('pieceEditor')&&!editSpec?.rows;
  const fields=$$('input[id],textarea[id]',modal).map(el=>[el.id,el.value,el.selectionStart,el.selectionEnd]);
  const keysTab=modal.querySelector('.keytabs .active')?.dataset.act.split(':')[1];
  const chosen=$$('.multi button',modal).map(el=>el.getAttribute('aria-pressed')==='true');
  const answer=modal.querySelector('#feedback')?.dataset.selected;
  const why=$$('.whychoices button',modal).findIndex(el=>el.getAttribute('aria-pressed')==='true');
  const spots=['modal','gallery','bank'].map(k=>[k,$(k)?.scrollTop||0]);
  stopMotion();english=!english;
  try{localStorage.setItem('mathscape.lang',english?'en':'zh')}catch{}
  changeShell();render();
  const all=$$('details',scroll);for(let i of details)if(all[i])all[i].open=true;
  if(restore){
    restore();
    if($('pieceEditor')){
      if(plainEdit&&editSpec.rows)setPieceMode(false,null,false);
      if(branches){
        if(editSpec.rows)showPieceInputs(branches,false);else setPieceMode(true,branches,false)
      }
    }
    for(let [k,v,a,b] of fields){
      const el=$(k);if(!el)continue;el.value=v;
      if(a!==null){if(k==='attempt'||k==='formula-entry')el.focus();el.setSelectionRange(a,b)}
      if(['mapSlider','ts','th'].includes(k))el.oninput?.();
      if(k==='formula-entry'){if(keysTab)renderKeys(+keysTab);previewFormula()}
    }
    if(recentState&&$('recentPanel')){
      const {open,top,beforeRecall,recentPos}=recentState;
      Object.assign(editSpec,{beforeRecall,recentPos});recentUndoState();
      if(open){toggleRecents(true,false);$('recentList').scrollTop=top}
    }
    $$('.multi button',modal).forEach((el,i)=>{if(chosen[i])el.click()});
    if(answer!==undefined)grade(answer===''?undefined:JSON.parse(answer),true);
    if(why>=0)gradeReason(why,true);
    localize(modal);
    for(const [k,n] of spots)if($(k))$(k).scrollTop=n
  }
  scroll.scrollTop=pos;requestDraw()
}
actions.language=switchLanguage;
