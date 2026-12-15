const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),fs=require('fs'),path=require('path');
(async()=>{let b=await chromium.launch({channel:'chrome',headless:true}),errors=[],totals={};
try{
 let p=await b.newPage({viewport:{width:1420,height:907},offline:true});p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
 await p.goto(pathToFileURL(process.argv[2]?path.resolve(process.argv[2]):__dirname+'/../dist/index.html').href);await p.evaluate('document.fonts.ready');
 for(const lang of ['en','zh']){
  await p.evaluate(lang=>{if((lang==='en')!==english)switchLanguage();openModule('plot',0)},lang);
  const heads={};for(let w of [320,342,360,376,390,405,430,520,580,630,760,768,890,906,920,960,981,1001,1030,1081,1110,1141,1161,1200,1241,1251,1260,1300,1361,1390,1440,1451,1500,1700]){
   await p.setViewportSize({width:w,height:840});let excess=await p.evaluate('(()=>{let h=document.querySelector("header");let b=h.lastElementChild.getBoundingClientRect(); return Math.ceil(Math.max(h.scrollWidth-h.clientWidth,b.right-window.innerWidth+4))})()');
   if(excess>0)heads[w]=excess
  }totals[lang+'heads']=heads;
  for(const w of [320,390,768,910,1366]){
   await p.setViewportSize({width:w,height:w===320?704:856});
   const out=await p.evaluate(async({w,lang})=>{
    await new Promise(r=>requestAnimationFrame(r));let issues={},nk=0;
    const scan=async name=>{
      await Promise.resolve();nk++;
      for(const e of $$('#controls,#scroll,#guide,#tools,.toolbar,button,.row,.seg,#modal .body,#modal,.taskbuttons,.study-row,#corner,.panel-head,.between,.slide-top,.var,#readout,.cardnav,.dialog-foot,#bank,.key-box>.formula,.exlayout,.dialog-head,.excard')){
        if(e.clientWidth<=0||!e.offsetHeight||e.matches('.math-btn,.source-button,.study-formula,.tipcard,.excard,.bankitem'))continue;
        let ov=Math.ceil(e.scrollWidth-e.clientWidth);
        if(ov>3){
         const cl=(e.tagName==='BUTTON'?e.dataset.act?.split(':')[0]:'')||e.id||e.className.split(' ')[0];if(!cl)continue;
         const key=cl+(e.dataset.act?.startsWith('tool')?e.dataset.act:'');
         if(!issues[key]||issues[key][0]<ov)issues[key]=[ov,name,e.textContent.replace(/\s+/g,' ').slice(0,34)]
        }
      }
      let tools=$('tools').getBoundingClientRect(),settings=$('topright').getBoundingClientRect();
      if(!modal.open&&tools.width&&tools.right>settings.x&&settings.width&&tools.bottom>settings.y)issues.overlap=[name,tools.right-settings.x];
    };
    const close=()=>{if(modal.open)modal.close();modal.innerHTML=''};
    for(let [m,es]of Object.entries(examples)){
     for(let i=0;i<es.length;i++){
      let e=es[i];
      if(i&&!e.data.lh&&es[i-1].type===e.type&&!(i===13&&m==='calc')&&!(m==='space'&&[14,20,25].includes(i))&&!['polar','implicit','param2'].includes(e.type))continue;
      openModule(m,i);await scan(m+i);
      if(!i){exampleLibrary(m);await scan('examples'+m);close();cardBrowser(Object.keys(modules).indexOf(m));await scan('cards'+m);close()}
     }
    }
    for(let f of [learningMap,help,showBank,integralMap]){f();await scan(f.name);close()}
    for(let i of ['h24-7','h26-11','g25-14','g24-13','g22-16','h24-16（2）','g24-1','h23-19（2）','h20b-22（1）']){
      loadExam(i);await scan(i);solveDialog(currentQuestion());await scan(i+'solve');close();openReason();await scan(i+'why');close();showSolution();await scan(i+'steps');close();answerVisit();await scan(i+'answer');exitExam()
    }
    return issues
   },{w,lang});
   totals[lang+w]=out;console.log(lang,w,Object.keys(out).length)
  }
 }
 console.log('errors',errors.slice(0,4));fs.writeFileSync(__dirname+'/bissues.json',JSON.stringify(totals));if(errors.length||Object.values(totals).some(v=>Object.keys(v).length))process.exitCode=1
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
