const {chromium}=require('playwright-core');
(async()=>{let b=await chromium.launch({channel:'chrome',headless:true});
try{
const p=await b.newPage({});
p.on('pageerror',e=>console.error(e));
await p.goto(require('url').pathToFileURL(process.argv[2]||__dirname+'/../dist/index.html').href);
for(const [width,height] of [[320,640],[360,740],[390,844],[430,932],[600,850],[768,1024],[820,1180],[906,850],[975,780],[1024,768],[1081,778],[1150,820],[1190,810],[1200,810],[1220,900],[1280,720],[1440,900],[1600,900],[1920,1080]]){
await p.setViewportSize({width,height});await p.waitForTimeout(45);let s=await p.evaluate(()=>{
let out=[];
for(const m of ['plot','geo','space','calc','kit','signal']){
openModule(m,0);size();redraw();
const diff=el=>Math.ceil(el.scrollWidth-el.clientWidth);
if(m==='plot')out.push('header '+diff(document.querySelector('header'))+' scroll '+diff($('scroll'))+' last '+Math.round($('guide').getBoundingClientRect().bottom-innerHeight));
if(diff($('scroll'))>1)out.push(m+' side '+diff($('scroll')));
if(document.querySelector('.toolbar')&&diff(document.querySelector('.toolbar'))>1)out.push(m+' toolbar '+diff(document.querySelector('.toolbar')));
for(let k of $$('.seg button'))if(diff(k)>4)out.push(k.innerText+' '+diff(k));
}
return out
});console.log(width,s.join('   '))}
}finally{await b.close()}
})()
