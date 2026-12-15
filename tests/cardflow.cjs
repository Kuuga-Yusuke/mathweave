'use strict';
const {chromium}=require('playwright-core'),path=require('path'),{pathToFileURL}=require('url'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    const p=await browser.newPage({viewport:{width:1100,height:590},deviceScaleFactor:1}),errors=[],requests=[];
    p.setDefaultTimeout(6000);const url=pathToFileURL(process.argv[2]||__dirname+'/../dist/index.html').href;
    p.on('pageerror',e=>errors.push(e.stack));p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
    await p.goto(url);await p.evaluate(()=>document.fonts.ready);
    let data=[],count=await p.evaluate(()=>formulaCards.length);
    for(let id=0;id<count;id++){
      try{
        const e=await p.evaluate(id=>{
          openFormulaCard(id);
          const st=validateProject(JSON.parse(JSON.stringify(pack())));
          if(st.card!==id)throw Error('restore');
          if(S.type==='domain'){extra.exporting=true;cache.colorKey=null}
          if(S.type==='polar'&&S.raw.includes('5\\theta'))S.t=.38;
          redraw();
          if($$('.katex-error').length)throw Error('KaTeX');
          const info={...formulaCards[id],caption:variations[S.mod][S.type]};
          if(!info.caption)throw Error('module');
          if(S.mod==='kit'&&$('kitcontent').querySelector('.warning'))throw Error('kit '+$('kitcontent').innerText);
          if(S.mod==='kit'&&S.type==='compute')info.value=extra.calcValue;
          if(S.type==='implicit'&&!cache.segments.length)throw Error('no contour');
          if(S.type==='double'&&!finite(cache.model.intVal))throw Error('integral');
          if(isFieldType()&&(fieldData().bad||!finite(fieldData().total)))throw Error('line or surface integral');
          if(inNewton()&&!newtonValues().valid)throw Error('FTC');
          if(S.mod==='space'&&!isFieldType()&&!cache.model.faces.length)throw Error('surface');
          if(S.mod!=='kit')info.img=canvas.toDataURL('image/webp',.91);
          actions.undo();if(S.type!=='plot'||S.card!=null)throw Error('undo');
          return info
        },id);data.push(e)
      }catch(e){errors.push([id+1,e.message.slice(0,210)])}
    }
    if(process.argv[3]&&data.length===count){
      await p.evaluate('switchLanguage()');
      for(let [id,record]of data.entries()){
        record.en=await p.evaluate(id=>{
          openFormulaCard(id);if(S.type==='domain'){extra.exporting=true;cache.colorKey=null}
          if(S.type==='polar'&&S.raw.includes('5\\theta'))S.t=.38;redraw();
          const card=formulaCards[id],info={title:card.title,note:card.note,caption:tr(variations[S.mod][S.type])};
          if(S.mod!=='kit')info.img=canvas.toDataURL('image/webp',.91);
          actions.undo();return info
        },id)
      }
      await p.evaluate('switchLanguage()')
    }
    console.log('Loaded cards',data.length,errors);await p.goto(url+'#card/60');await p.waitForFunction('S.card===59');
    assert.equal(await p.evaluate('S.type'),'param2');
    await p.locator('[data-act=examples]').first().click();
    await p.locator('#modal [data-act="formulaCards:0"]').first().click();await p.locator('[data-act="card:54"]').click();
    assert.equal(await p.evaluate('S.card'),54);
    assert.equal(await p.evaluate('compiled.curves[0].model.kind'),'wave');
    await p.locator('[data-act=undo]').first().click();assert.equal(await p.evaluate('S.card'),59);
    console.log('Tested cards',count,'rendered',data.length,'graph previews',data.filter(o=>o.img).length,'errors',errors,'requests',requests);
    assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
    if(process.argv[3])fs.writeFileSync(path.resolve(process.argv[3]),JSON.stringify(data))
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
