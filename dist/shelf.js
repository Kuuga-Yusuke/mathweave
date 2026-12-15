'use strict';
consolidate();
const qaMeta=q=>fullRef(q);
const shelfTopics={last:['压轴题','Final problems'],o:['圆锥曲线','Conics'],longConic:['圆锥曲线大题','Long conic problems'],pol:['极坐标与参数方程','Polar & parametric'],hard:['函数大题','Long calculus problems'],optional:['全部选考题','Electives']};
// Keep direct links, old projects, review flags and the per-paper index intact.
function focusedQuestion(q){
 if(q.level!=='h'||q.tags?.has('last')||q.tags?.has('o')||q.tags?.has('pol'))return true;
 const topics=q.subjects||[];
 if(topics.includes('p')||topics.includes('s'))return false;
 return !topics.includes('set')||topics.includes('n')
}
function resetSearch(level=examFilter.level){examFilter={level,topic:'全部',paper:'',review:false,year:'',stream:'',tag:'',search:'',type:'',full:false}}
function isReview(q){return [q.id,...(q.parts||[])].some(k=>progress[k]?.flag)}
function bankStatus(q){
  const rec=progress[q.id]||{};
  return rec.correct?L('答对','Correct'):rec.self?L('自评掌握','Self-checked'):rec.draft?L('草稿','Draft'):''
}
function sameVariant(q,k){
  if(!k)return true;
  if(k==='h20a')return q.paper==='h20l'&&parseInt(q.num)===22;
  return q.paper===k||refNums(q).some(([book])=>q.level+book===k)
}
function selectBank(id,label,options,chosen){
  return `<select id="${id}" title="${label}" aria-label="${label}">${[['',label],...options].map(([value,t])=>`<option value="${esc(String(value))}"${value===chosen?' selected':''}>${esc(t)}</option>`).join('')}</select>`
}
function booksInScope(){
  const {level,year,stream}=examFilter;
  return level==='g'?Object.keys(papers).filter(k=>k[0]==='g'&&(!year||k.slice(1)===year.slice(2))).sort().reverse():bookCodes.filter(k=>(!year||'20'+k.slice(0,2)===year)&&(!stream||bookStream(k)===stream)).map(k=>'h'+k)
}
function showBank(){
  const {level,review,year,stream,search,type}=examFilter,h=level==='h';
  const years=[...new Set(questions.filter(q=>q.level===level).map(cardYear))].sort().reverse();
  showDialog('历年真题',`<div class="shelf">
    <div class="between"><div class="row examTabs">${['h','g'].map((k,i)=>button('filter:'+k,'',i?'考研数学':'高考数学',level===k?'active':'')).join('')}</div>
    <div class="row">${h?button('atlas','grid-3x3',L('逐卷索引','By paper'),'outline atlas-open'):''}${button('review','bookmark-check','待复习',review?'active':'outline')}</div></div>
    ${h?'<div class="quick-tags">'+Object.entries(shelfTopics).map(([k,v])=>button('quickTag:'+k,'',L(...v),examFilter.tag===k?'active':'')).join('')+(review?'':button('scope',examFilter.full?'circle-check':'sliders-horizontal',L('完整题库','Full bank'),examFilter.full?'scope active':'scope',L('包含基础集合题、统计与概率题','Include basic sets, statistics and probability')).replace('<button ','<button aria-pressed="'+!!examFilter.full+'" '))+'</div>':''}
    <div class="shelf-filters">
      ${selectBank('year',L('全部年份','All years'),years.map(k=>[k,k]),year)}
      ${h?selectBank('stream',L('全部科类','All streams'),[['l',L('理科','Science')],['w',L('文科','Humanities')],['u',L('不分文理','Unified')]],stream):''}
      <select id="paper" aria-label="${L('试卷','Paper')}"></select><select id="topic" aria-label="${L('考点筛选','Topic')}"></select>
      ${selectBank('questionType',L('全部题型','All formats'),[['one',L('单选','Single answer')],['many',L('多选','Multiple answers')],['blank',L('填空','Fill in')],['proof',L('解答','Written')]],type)}
    </div>
    <div class="shelf-find"><label>${I('search',16)}<input id="examFind" type="search" autocomplete="off" value="${esc(search||'')}" aria-label="${L('搜索真题','Search')}" placeholder="${L('搜知识点、题目关键词或题号','Search topics, prompts or question numbers')}"></label>
    ${button('bankClear','rotate-ccw',L('清除筛选','Clear'),'tiny')}<span id="bankmeta" class="small" aria-live="polite"></span></div>
    <div id="bank"></div>
    <div class="bank-note small">${h?L('全国Ⅰ卷 · 2018–2026　勾选「完整题库」可查看基础集合、统计与概率等题。立体几何暂不收录。','National I · 2018–26. Select Full bank for basic sets, statistics and probability. Solid geometry is excluded.'):L('保留原有考研真题及其分问实验。','Existing graduate exam questions and interactive experiments.')} ${L('题意重述，解析自编，进度只存本机。','Paraphrased tasks and original solutions. Progress stays on this device.')}${h?button('exam:h20b-22（1）','',L('保留旧例 · 2020 Ⅱ卷','Earlier example · 2020 II'),'tiny'):''}</div>
    </div>`,true);
  modal.classList.add('atlas-modal');
  $('year').onchange=()=>{
    examFilter.year=$('year').value;examFilter.paper='';
    if(!booksInScope().length&&$('stream'))examFilter.stream=$('stream').value='';
    populatePapers()
  };
  if($('stream'))$('stream').onchange=()=>{
    examFilter.stream=$('stream').value;examFilter.paper='';
    if(!booksInScope().length)examFilter.year=$('year').value='';
    populatePapers()
  };
  $('questionType').onchange=()=>{examFilter.type=$('questionType').value;showBankList()};
  $('examFind').oninput=()=>{examFilter.search=$('examFind').value;showBankList()};
  populatePapers()
}
function populatePapers(){
  const paper=$('paper'),codes=booksInScope();
  if(examFilter.paper&&!codes.includes(examFilter.paper))examFilter.paper='';
  const opts=codes.map(k=>[k,papers[k][0]]);
  paper.innerHTML='<option value="">'+L('全部试卷','All papers')+'</option>'+opts.map(([k,t])=>`<option value="${k}">${esc(t)}</option>`).join('');
  paper.value=examFilter.paper;paper.onchange=()=>{examFilter.paper=paper.value;populateTopics()};
  populateTopics()
}
function byShelf(q){
  const {level,paper,year,stream}=examFilter;
  if(!examFilter.review&&!examFilter.full&&!focusedQuestion(q))return false;
  return !q.mainId&&q.level===level&&(!year||cardYear(q)===year)&&sameVariant(q,paper)&&(!stream||refNums(q).some(([k])=>bookStream(k)===stream))&&(q.paper!=='h20b'||paper==='h20b'||examFilter.review&&isReview(q))
}
function populateTopics(){
  const sel=$('topic'),h=examFilter.level==='h';
  const opts=[...new Set(questions.filter(byShelf).flatMap(q=>h?q.subjects||[]:[q.topic]))].map(k=>[k,h?L(...atlasSubjects[k]):tr(k)]).sort((a,b)=>a[1].localeCompare(b[1],L('zh-CN','en')));
  sel.innerHTML='<option value="全部">'+L('全部考点','All topics')+'</option>'+opts.map(([k,label])=>`<option value="${esc(k)}">${esc(label)}</option>`).join('');
  if(!opts.some(([k])=>examFilter.topic===k))examFilter.topic='全部';
  sel.value=examFilter.topic;sel.onchange=()=>{examFilter.topic=sel.value;showBankList()};
  showBankList()
}
function shelfNumber(q){
  const ref=refNums(q).find(([k])=>(!examFilter.paper||q.level+k===examFilter.paper)&&(!examFilter.stream||bookStream(k)===examFilter.stream));
  return ref||refNums(q)[0]
}
function shelfTag(q,k){
  if(!q.tags?.has(k))return false;
  if(k!=='last')return true;
  return refNums(q).some(([p,n])=>(!examFilter.paper||examFilter.paper==='h'+p)&&(!examFilter.stream||examFilter.stream===bookStream(p))&&n===(bookLimit(p)===23?21:bookLimit(p)))
}
function filteredExams(){
  const {topic,level,review,tag,type,search=''}=examFilter;
  return questions.filter(q=>{
    if(!byShelf(q)||!(!topic||topic==='全部'||q.subjects?.includes(topic)||q.topic===topic)||review&&!isReview(q)||tag&&!shelfTag(q,tag))return false;
    if(type&&type!==(q.paperChoice?Array.isArray(q.answer)?'many':'one':isWritten(q)?'proof':'blank'))return false;
    if(!search.trim())return true;
    const full=[q.title,qaMeta(q),q.prompt,atlasTopic(q),...(q.data?.title||[]),...(q.subjects||[]).flatMap(k=>atlasSubjects[k]),...(q.parts||[]).map(k=>questions.find(v=>v.id===k).title)].join(' ').toLowerCase();
    return search.trim().toLowerCase().split(/\s+/).every(term=>{
      const n=term.match(/^(?:第|q)?(\d{1,2})(?:题)?$/);
      return n?refNums(q).some(([k,i])=>i===+n[1]&&(!examFilter.paper||q.level+k===examFilter.paper)&&(!examFilter.stream||bookStream(k)===examFilter.stream)):full.includes(term)
    })
  }).sort((a,b)=>cardYear(b).localeCompare(cardYear(a))||shelfNumber(a)[0].localeCompare(shelfNumber(b)[0])||shelfNumber(a)[1]-shelfNumber(b)[1])
}
function showBankList(){
  const arr=filteredExams(),count=arr.filter(q=>progress[q.id]?.correct||progress[q.id]?.self).length;
  $('bank').scrollTop=0;$('bankmeta').textContent=L(arr.length+' 题 · 掌握 '+count,arr.length+' tasks · '+count+' done');
  $('bank').innerHTML=arr.map(q=>{
    const status=bankStatus(q),rec=progress[q.id]||{},tag=shelfTag(q,'last')?L('压轴','Final'):q.tags?.has('optional')?L('选考','Elective'):q.tags?.has('longConic')?L('圆锥曲线大题','Conic problem'):'';
    return `<button class="bankitem" data-act="exam:${q.id}"><span class="between full"><span class="small">${qaMeta(q)}</span>${I(isReview(q)?'bookmark-check':rec.correct||rec.self?'circle-check':'circle-dashed',17)}</span><b>${esc(q.title)}</b><span class="bankfoot">${tag?'<em>'+tag+'</em>':''}${atlasTopic(q)} · ${examCategory(q)}${status?'<span class="reason-done">'+status+'</span>':''}${rec.reason===true?'<span class="reason-done">思路 ✓</span>':rec.reason===false?'<span class="reason-review">重看思路</span>':''}</span></button>`
  }).join('')||'<div class="empty-bank"><p class="small">'+L('当前条件下没有题目。可放宽条件或切换到完整题库。','No matches. Try fewer filters or the full bank.')+'</p>'+button('bankClear','','清除筛选','light')+'</div>';
  if(english)localize($('bank'))
}
function buildIndex(k){
  const entries=Array.from({length:bookLimit(k)},(_,j)=>j+1).map(n=>{
    const q=questions.find(q=>!q.mainId&&q.level==='h'&&refNums(q).some(([p,i])=>p===k&&i===n));
    return {n,q}
  });
  return entries
}
function paperIndex(){
  const total=bookCodes.reduce((s,k)=>s+bookLimit(k),0),inc=bookCodes.reduce((s,k)=>s+buildIndex(k).filter(t=>t.q).length,0),uniq=questions.filter(q=>q.level==='h'&&!q.mainId&&q.paper!=='h20b').length;
  showDialog(L('逐卷索引','Paper index'),`<div class="stack">
    <div class="between"><b>${L(bookCodes.length+' 份卷 · '+uniq+' 道独立真题',bookCodes.length+' papers · '+uniq+' distinct questions')}</b>${button('exams','arrow-left',L('返回筛选','Filters'),'light')}</div>
    <p class="small">${L('原卷 '+total+' 个题号，收录 '+inc+' 个，合并 '+(inc-uniq)+' 个重复题号。点数字看题，点卷名筛选。',inc+' of '+total+' question numbers covered, with '+(inc-uniq)+' shared entries merged. Choose a number to open a problem or a title to filter.')}</p>
    <div class="refkey"><i></i>${L('已收录','Included')}<i class="paired"></i>${L('文理同题','Shared')}<i class="last"></i>${L('压轴','Final')}<i class="omit"></i>${L('立体几何','Solid geometry')}</div>
    ${bookCodes.slice().sort((a,b)=>b.slice(0,2).localeCompare(a.slice(0,2))||a.localeCompare(b)).map(k=>`<div class="paper-row"><div class="between">${button('bookSelect:'+k,'',papers['h'+k][0],'tiny')}<a class="source" href="${bookURLs[k]}" target="_blank" rel="noopener noreferrer">${L('核对原卷','Paper')} ${I('external-link',13)}</a></div>
      <div class="book-index">${buildIndex(k).map(({n,q})=>{
        const desc=q?q.title:omittedSolids[k].includes(n)?L('立体几何','Solid geometry'):L('未收录','Missing');
        return `<button ${q?'data-act="atlasGo:'+k+':'+n+'"':'disabled'} class="${!q?'omit':n===(bookLimit(k)===23?21:bookLimit(k))?'last':refNums(q).length>1?'paired':''}" title="${esc(desc)}" aria-label="${n} · ${esc(desc)}">${n}</button>`
      }).join('')}</div></div>`).join('')}
    <div class="small">${L('老全国卷的第 21 题是必考压轴，第 22、23 题为选考。新高考不分文理，按原卷末题标记压轴。','On the older papers Q21 closes the compulsory part. Q22 and Q23 are electives. On unified papers the final numbered question is marked.')}</div>
    </div>`,true,paperIndex)
}
Object.assign(actions,{
  exams:showBank,filter:k=>{resetSearch(k);showBank()},bankClear:()=>{resetSearch();showBank()},
  scope:()=>{examFilter.full=!examFilter.full;showBank()},
  quickTag:k=>{examFilter.tag=examFilter.tag===k?'':k;examFilter.topic='全部';showBank()},
  atlas:paperIndex,bookSelect:k=>{resetSearch('h');examFilter.full=true;examFilter.year='20'+k.slice(0,2);examFilter.paper='h'+k;showBank()},
  atlasGo(k,n){resetSearch('h');examFilter.full=true;examFilter.paper='h'+k;examFilter.year='20'+k.slice(0,2);loadExam(buildIndex(k)[n-1].q.id)}
});
