'use strict';
// A row points to the actual stages of the existing construction. Multiple
// letters share a row only when a single test deals with all of them.
const guideMap=new Map();
function addGuides(source){
 let current;
 const begin=id=>{current=[];guideMap.set(id,current)};
 for(const raw of source.trim().split('\n')){
   const line=raw.trim();if(!line)continue;
   if(line[0]==='@'){begin(line.slice(1));continue}
   const [zh,en]=line.split('~'),tokens=zh.split(' ');
   const label=tokens.shift(),common=label[0]==='+';
   if(common)begin(label.slice(1));
   const [start,end=start]=(common?'1-0':tokens.shift()).split('-').map(Number);
   current.push({label:common?'*':label,start,end,zh:tokens.join(' '),en})
 }
}
function guideRows(q){
 const raw=guideMap.get(q.id);
 if(!raw)return [];
 return raw.map(r=>{
   let label=r.label==='*'?'ABCDEFG'.slice(0,q.options?.length||0):r.label;
   const choice=/^[A-G]+$/.test(label);
   const sub=label.match(/^(\d)([ab])$/);
   const short=choice?(label==='ABCD'?'A–D':label.split('').join('·')):label==='0'?L('整题','Problem'):label==='all'?L('共用','Start'):sub?sub[1]+(sub[2]==='a'?'①':'②'):label;
   const name=choice?L('选项 '+short,'Choice'+(label.length>1?'s ':' ')+short):
     label==='0'?L('解题思路','Approach'):label==='all'?L('共同条件','Common givens'):q.id==='h20s-17'?L('条件 '+short,'Condition '+short):sub?L('第 '+sub[1]+' 问 · '+short.slice(1),'Part '+label):L('第 '+short+' 问','Part '+short);
   const end=r.end||q.frames.length;
   const range=r.start===end?L('第 '+r.start+' 步','Step '+r.start):L('第 '+r.start+'–'+end+' 步','Steps '+r.start+'–'+end);
   return {...r,label,choice,name,range,short,end}
 })
}
function guideName(groups){
 if(groups[0]?.choice)return L('选项思路','Option hints');
 if(groups.length===1&&groups[0].label==='0')return L('解题思路','Approach');
 return L('分问思路','Hints by part')
}
function guideLinks(q){
 const rows=guideRows(q);
 if(!rows.length)return '';
 const title=guideName(rows);
 const tabs=rows.map((r,i)=>{
   const text=r.label==='0'?L('看提示','Hint'):r.label==='ABCD'?L('A–D 共用','A–D'):r.choice||r.label==='all'?r.short:'('+r.short[0]+')'+r.short.slice(1);
   return '<button data-act="ideas:'+i+'" title="'+esc(r.name+' · '+r.range)+'" aria-label="'+esc(r.name+' · '+r.range)+'">'+text+'</button>'
 }).join('');
 return '<div class="idea-strip"><span>'+I('lightbulb',15)+title+'</span><div>'+tabs+'</div></div>'
}
function guideChoices(q,r){
 if(!r.choice)return '';
 const cols=r.label.split('').map(letter=>{
   const j='ABCDEFG'.indexOf(letter);
   const label=q.paperChoice?publishedOption(q,j):q.options[j];
   return '<div><b>'+letter+'</b><span>'+(choiceVisuals[q.id]?.(j)||'')+rich(label)+'</span></div>'
 });
 return '<div class="idea-options">'+cols.join('')+'</div>'
}
function showIdeas(index=0){
 const q=currentQuestion(),groups=guideRows(q);
 if(!groups.length)return actions.hint();
 const n=clamp(+index||0,0,groups.length-1),part=groups[n],more=groups.length>1;
 const nav=more?'<div class="idea-nav">'+groups.map((r,i)=>'<button aria-pressed="'+(i===n)+'" data-act="ideas:'+i+'">'+esc(r.name)+'</button>').join('')+'</div>':'';
 const text='<div class="idea-body"><span class="small">'+qaMeta(q)+'</span><h2>'+esc(q.title)+'</h2>'+
   '<div class="prompt">'+rich(q.prompt)+'</div>'+nav+guideChoices(q,part)+
   '<div class="idea-method"><b>'+I('route',17)+esc(part.name)+(part.choice&&part.label.length>1?L(' · 一起判断',' · Shared test'):'')+'</b>'+
   '<p>'+rich(L(part.zh,part.en))+'</p></div>'+
   '<details class="idea-work"><summary>'+L('展开对应推导','See the reasoning')+' <span>'+part.range+'</span></summary><div class="walk-list">'+
   Array.from({length:part.end-part.start+1},(_,i)=>stepRow(q,part.start+i)).join('')+'</div></details></div>';
 const footer='<div class="dialog-foot">'+button('close','',L('回到图像','Back'),'outline')+
   button('walk:'+part.start,'play-circle',L('看演示 · ','View · ')+part.range,'primary')+'</div>';
 showDialog(guideName(groups),text+footer,false,()=>showIdeas(n));
 modal.classList.add('idea-dialog');
 if(more&&modal.querySelector('.idea-nav').getBoundingClientRect().bottom>innerHeight*.58)modal.querySelector('.idea-nav').scrollIntoView({block:'center'})
}
actions.ideas=showIdeas;
function stageGuide(q,pos){
 if(!pos)return '';
 const rows=guideRows(q);
 if(rows.length<2)return '';
 const matching=rows.filter(r=>r.start<=pos&&pos<=r.end);
 if(!matching.length)return '';
 const best=matching.sort((a,b)=>(a.end-a.start)-(b.end-b.start))[0];
 return '<span class="guide-part">'+esc(best.name)+'</span> '
}
