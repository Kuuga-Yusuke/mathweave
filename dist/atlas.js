'use strict';
// Only one canonical card per question. A reference is book code / printed question number.
// Old sub-experiments remain directly addressable, with all local history intact.
const earlierQuestions=questions.slice();
const bookURLs={
  "21": "https://17094505.s21i.faiusr.com/61/ABUIABA9GAAgxLzahwYokrzxgAY.pdf",
  "22": "https://www.jhgk.cn/upload/file/20220608/1654690241655039895.pdf",
  "23": "https://m.jszs.com/uploads/file/202312/05/1701770434952811.pdf",
  "24": "https://gaokaohub.com/paper/2024-xinkebiao-i-math-97579-test.html",
  "25": "https://www.xuedaozhenti.com/papers/28",
  "26": "https://www.xuedaozhenti.com/papers/5",
  "18l": "https://gaokaohub.com/paper/2018-xinkebiao-i-li-math-test.html",
  "18w": "https://www.jhcee.cn/upload/file/20180827/1535367347481905.pdf",
  "19l": "https://gaokaohub.com/paper/2019-xinkebiao-i-li-math-test.html",
  "19w": "https://www.gcyls.cn/file/upload/202403/08/190059251.pdf",
  "20l": "https://cdn.att.tthaoke.com/testpaper/release/e/e32ea621052c909138c8f4c6ddab9a1e/%E7%B2%BE%E5%93%81%E8%A7%A3%E6%9E%90%EF%BC%9A2020%E5%B9%B4%E5%85%A8%E5%9B%BD%E7%BB%9F%E4%B8%80%E9%AB%98%E8%80%83%E6%95%B0%E5%AD%A6%E8%AF%95%E5%8D%B7%EF%BC%88%E7%90%86%E7%A7%91%EF%BC%89%EF%BC%88%E6%96%B0%E8%AF%BE%E6%A0%87%E2%85%A0%EF%BC%89%EF%BC%88%E5%8E%9F%E5%8D%B7%E7%89%88%EF%BC%89.pdf",
  "20w": "https://5135665.s21i.faiusr.com/61/ABUIABA9GAAgy8PlgAYoq_WcgwQ.pdf",
  "20s": "https://zy.21cnjy.com/7715058"
};
const omittedSolids={
  '18l':[7,12,18],'18w':[5,9,10,18],'19l':[12,18],'19w':[16,19],'20l':[3,10,16,18],'20w':[3,12,19],'20s':[4,16,20],
  '21':[3,12,20],'22':[4,8,9,19],'23':[12,14,18],'24':[5,17],'25':[9,17],'26':[10,15]
};
const atlasSubjects={
  x:['函数与导数','Functions & derivatives'],t:['三角函数','Trigonometry'],tri:['解三角形','Triangles'],o:['圆锥曲线','Conics'],c:['直线与圆','Lines & circles'],v:['平面向量','Vectors'],z:['复数','Complex numbers'],set:['集合与逻辑','Sets & logic'],n:['数列','Sequences'],p:['概率与计数','Probability & counting'],s:['统计与数据','Statistics'],b:['二项式定理','Binomial theorem'],i:['不等式与规划','Inequalities & optimisation'],algo:['算法与推理','Algorithms & reasoning'],pol:['极坐标与参数方程','Polar & parametric'],geo:['平面几何','Plane geometry'],app:['数学建模','Modelling']
};
const bookCodes=Object.keys(bookURLs).sort().reverse();
const bookLimit=k=>k.endsWith('l')||k.endsWith('w')?23:+k>=24?19:22;
const bookStream=k=>k==='20s'?'u':k.endsWith('l')?'l':k.endsWith('w')?'w':'u';
for(let k of bookCodes){
  const year='20'+k.slice(0,2),variant=bookStream(k);
  const names=variant==='l'?['全国Ⅰ卷 · 理科','National I · Science']:variant==='w'?['全国Ⅰ卷 · 文科','National I · Humanities']:k==='20s'?['新高考Ⅰ卷 · 山东','New I · Shandong']:+k<23?['新高考Ⅰ卷','New Gaokao I']:+k<25?['新课标Ⅰ卷','New Curriculum I']:['全国Ⅰ卷','National I'];
  papers['h'+k]=[year+' '+names[0],bookURLs[k]];
  cnPapers['h'+k]=papers['h'+k][0];paperEN['h'+k]=year+' '+names[1]
}
function canon(q){return q?.mainId?questions.find(r=>r.id===q.mainId):q}
function refNums(q){return canon(q)?.refs||[[q.paper.slice(1),parseInt(q.num)]]}
function cardYear(q){return '20'+q.paper.slice(1,3)}
function atlasTopic(q){return q.subject?L(...atlasSubjects[q.subject]):tr(q.topic)}
function shortRef(k,n){
  const p=papers['h'+k][0];
  return p+L(' · 第 '+n+' 题',' · Q'+n)
}
function fullRef(q){
  const a=refNums(q);
  if(a.length===1||q.mainId||q.level==='g')return soloMeta(q);
  const ab=a.map(([k,n])=>({l:L('理','Science'),w:L('文','Humanities')}[bookStream(k)])+L(' '+n+' 题',' Q'+n));
  return cardYear(q)+L(' 全国Ⅰ卷',' National I')+' · '+ab.join(' / ')
}
function sourceLinks(q){
  return (q.level==='g'||q.mainId?[[q.paper.slice(1),q.num]]:refNums(q)).map(([k,n],i)=>{
    const link=papers[q.level+k],caption=refNums(q).length>1&&!q.mainId?link[0]+L(' · 第 '+n+' 题',' · Q'+n):L('核对原题','Source paper');
    return `<a class="source" href="${link[1]}" target="_blank" rel="noopener noreferrer">${caption} ${I('external-link',13)}</a>`
  }).join('')
}
function decodeRef(s){
  const m=s.match(/^(\d\d[lws]?)\.(\d+)$/);if(!m||!bookURLs[m[1]])throw Error('Paper code '+s);
  return [m[1],+m[2]]
}
function duo(s){
  const a=s.split('~').map(t=>t.trim());if(a.length!==2||!a[1])throw Error('Bilingual field '+s);return a
}
function mathOption(s){
  s=s.trim();if(s.includes('~'))return duo(s);
  const t=s.includes('$')?s:'$'+s+'$';return [t,t]
}
function frameDef(str){
  let [limits,...sk]=str.trim().split('~');
  return {box:limits.trim().split(/\s+/),ink:sk.join('~').trim()}
}
function addBook(raw){
  for(const record of raw.trim().split(/\r?\n\s*(?=@)/)){
    const lines=record.split(/\r?\n/).map(t=>t.trim()).filter(Boolean);
    const meta=lines.shift().match(/^@(\S+)\s+(\S+)\s+(\S+)\s+(.+)$/);
    if(!meta)throw Error('Question header '+record.slice(0,120));
    const [,links,codes,key,name]=meta,refs=links.split(',').map(decodeRef),[[book,num]]=refs,subjects=codes.split('+'),subject=subjects[0];
    if(!atlasSubjects[subject])throw Error('Topic '+codes);
    const paper='h'+book,id=paper+'-'+num;
    if(questions.some(q=>q.id===id))throw Error('Duplicate ID '+id);
    const title=duo(name),prompt=duo(lines.shift()),choices=lines[0]?.startsWith('?')?lines.shift().slice(1).split(';').map(mathOption):null;
    const finals=[],frames=[];let lead,start,warning;
    for(let line of lines){
      if(line[0]==='='){const [expr,...ex]=line.slice(1).split('~').map(s=>s.trim());finals.push({expr,ex});continue}
      if(line[0]==='!'){lead=duo(line.slice(1));continue}
      if(line[0]==='%'){warning=duo(line.slice(1));continue}
      if(line[0]===':'){start=frameDef(line.slice(1));continue}
      let [zh,en,expr,ink,...err]=line.split('~').map(s=>s.trim());
      if(err.length||!ink||!en||!expr||!zh)throw Error('Step '+id+': '+line);
      frames.push({zh,en,expr,ink})
    }
    if(!start||!frames.length||!finals.length||choices&&choices.length!==4)throw Error('Incomplete '+id);
    const multi=key.length>1&&!key.startsWith('#')&&key!=='-',answer=choices?(multi?Array.from(key,t=>'ABCD'.indexOf(t)):'ABCD'.indexOf(key)):key.startsWith('#')?parseValue(key.slice(1)):null;
    if(choices&&[answer].flat().includes(-1)||!choices&&key!=='-'&&!key.startsWith('#'))throw Error('Bad key '+id+' '+key);
    const data={title,prompt,choices,lead,warning,finals},setup=curves(['x'],{},{walkPos:0,figureView:{x:0,y:0,z:1}});
    const q={id,level:'h',paper,num:String(num),refs,subject,subjects,topic:atlasSubjects[subject][0],data,start,frames,setup,paperChoice:!!choices,answer,manual:answer===null};
    q.written=+num>=(bookLimit(book)===19?15:17);
    localiseBook(q);questions.push(q)
  }
}
function localiseBook(q){
  const d=q.data,h=+english;
  q.title=d.title[h];q.prompt=d.prompt[h];q.options=d.choices?.map(a=>a[h]);
  q.steps=q.frames.map(a=>L(a.zh,a.en));
  q.hint=d.lead?.[h]||q.steps[0];q.trap=d.warning?.[h]||'';
}
function attachWalk(raw){
  for(const block of raw.trim().split(/\r?\n\s*(?=@)/)){
    const rows=block.trim().split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
    const [id,codes]=rows.shift().slice(1).split(' ');
    const q=earlierQuestions.find(v=>v.id===id);if(!q)throw Error('Original question '+id);
    if(codes){q.subjects=codes.split('+');q.subject=q.subjects[0]}
    q.start=frameDef(rows.shift().slice(1));
    q.frames=rows.map(row=>{
      const [zh,en,expr,ink,...err]=row.split('~');
      if(!ink||!expr||err.length)throw Error('Walk '+id+' '+row);
      return {zh,en,expr,ink}
    })
  }
}
function consolidate(){
  for(let q of earlierQuestions){
    if(q.level==='h'&&q.num.includes('（')&&q.paper!=='h20b'){
      const match=(q.paper==='h20a'?'h20l':q.paper)+'-'+parseInt(q.num),parent=questions.find(v=>v.id===match);
      if(parent){q.mainId=match;(parent.parts??=[]).push(q.id)}
    }
    if(q.paper==='h20b'&&q.num.includes('（2）'))q.mainId='h20b-22（1）'
  }
  const q2=questions.find(v=>v.id==='h20b-22（1）');if(q2)q2.parts=['h20b-22（2）'];
  for(let q of questions){
    if(q.mainId||q.level!=='h'||q.paper==='h20b')continue;
    q.tags=new Set(q.subjects||[]);
    for(let [k,n] of refNums(q)){
      if(n===(bookLimit(k)===23?21:bookLimit(k)))q.tags.add('last');
      if(q.tags.has('x')&&n>=(bookLimit(k)===19?18:19)&&!(bookLimit(k)===23&&n>21))q.tags.add('hard');
      if(bookLimit(k)===23&&n>21)q.tags.add('optional');
      if(q.tags.has('o')&&n>=(bookLimit(k)===19?15:17))q.tags.add('longConic')
    }
  }
}
