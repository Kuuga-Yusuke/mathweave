'use strict';
// Preserve the existing expression parser, including fractions, roots and π.
// The first press walks to the adjacent integer even from a negative fraction.
function stepInputs(root){
 const targets='input[data-num]:not(#orderValue),input[data-gb-value],#gbCaseSlope,#r0,#r1,#r2,#lx,#lc,#lk,#polR,#polT,#pointX,#ts,#th';
 for(const field of root.querySelectorAll(targets)){
  if(field.closest('.number-step'))continue;
  const box=document.createElement('span');box.className='number-step';
  const rail=document.createElement('span');rail.className='number-rail';
  const title=field.getAttribute('aria-label')||field.closest('label')?.textContent.trim()||L('数值','Value');
  for(const dir of [1,-1]){
   const b=document.createElement('button');b.type='button';b.tabIndex=-1;
   b.dataset.numberStep=dir;
   b.title=title+' · '+(dir>0?L('上调 ↑','Increase ↑'):L('下调 ↓','Decrease ↓'));
   b.setAttribute('aria-label',b.title);
   b.innerHTML='<svg width="12" height="9" viewBox="0 0 12 9" aria-hidden="true"><path d="'+(dir>0?'M2.5 6 6 2.5 9.5 6':'M2.5 3 6 6.5 9.5 3')+'" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>';
   b.onmousedown=e=>e.preventDefault();
   b.onclick=e=>{e.preventDefault();stepNumber(field,dir)};
   rail.append(b)
  }
  field.before(box);box.append(field,rail)
 }
}
function stepNumber(el,dir){
 if(el.readOnly||el.matches(':disabled'))return;
 const key=el.dataset.num;
 try{
  let x=el.value.trim()?parseValue(el.value):0;
  if(!finite(x))throw Error(L('请先输入有效数值','Enter a valid number first'));
  if(key&&[fmt(get(key),6),fmt(get(key),7)].includes(el.value))x=get(key);
  if(abs(x-Math.round(x))<1e-10)x=Math.round(x);
  let v=dir*(Math.floor(dir*x)+1);
  const bar=el.closest('.slider')?.querySelector('input[data-range]');
  // A constrained eccentricity may have no valid adjacent integer.
  const quick=el.closest('.gb-quick')?.dataset;
  const formE=el.dataset.gbValue==='e'&&quick?.method!=='eccLine';
  if(bar&&+bar.min>=0&&+bar.max<=1&&bar.step<1){
   v=+clamp(x+dir*Number(bar.step),+bar.min,+bar.max).toFixed(10)
  }else if(formE&&quick?.kind==='ellipse'){
   v=+clamp(x+dir*.01,.01,.99).toFixed(10)
  }else if(v<=1&&dir<0&&(formE&&quick?.kind==='hyperbola'||bar&&+bar.min>1&&/\.(?:ecc|args\.e)$/.test('.'+key))){
   v=+Math.max(1.01,x-.01).toFixed(10)
  }else if(v<=0&&dir<0&&(el.dataset.gbValue==='e'||key?.endsWith('.args.e'))){
   v=+Math.max(.01,x-.01).toFixed(10)
  }
  if(abs(v)>1e7||!finite(v))throw Error(L('数值超出范围','Value out of range'));
  if(key){
   stopMotion();
   if(v!==get(key))inputNumber(key,v);
   el.value=fmt(get(key),7)
  }else{
   el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}));
   el.dispatchEvent(new Event('change',{bubbles:true}))
  }
 }catch(e){toast(e.message)}
}
document.addEventListener('keydown',e=>{
 if(e.isComposing||e.altKey||e.metaKey||e.ctrlKey||!['ArrowUp','ArrowDown'].includes(e.key)||
    !e.target.matches('.number-step input'))return;
 e.preventDefault();e.stopPropagation();stepNumber(e.target,e.key==='ArrowUp'?1:-1)
},true);
