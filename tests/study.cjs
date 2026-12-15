const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
(async()=>{
  const file=process.argv[2]||__dirname+'/../dist/index.html';
  const base=pathToFileURL(file).href;
  const b=await chromium.launch({channel:'chrome',headless:true});
  try{
    const errors=[];
    const p=await b.newPage({viewport:{width:1330,height:780}});
    p.setDefaultTimeout(3500);
    p.on('pageerror',e=>{errors.push(e.stack)});
    const E=x=>p.evaluate(x),click=k=>p.locator('[data-act="'+k+'"]').first().click();
    await p.goto(base+'#exam/h24-16-2');
    assert.equal(await E('S.exam'),'h24-16（2）');
    await click('reason');await click('why:0');
    assert.equal(await E('progress[S.exam].flag'),true);
    await click('why:1');
    assert.equal(await E('progress[S.exam].reason'),true);
    await click('goTrial');
    assert.equal(await E('S.trial'),0);
    await click('exitExam');assert.equal(await E('location.hash'),'');
    await E('openModule("space",1);S.px=1.423;render()');
    await p.goto(base+'#exam/g24-17');await p.waitForFunction('S.exam==="g24-17"');
    await click('trial:0');await p.waitForTimeout(480);await p.reload();
    assert.equal(await E('S.trial'),0);await click('nextExam');assert.equal(await E('location.hash'),'#exam/g24-18-1');
    await click('exitExam');assert.equal(await E('S.px'),1.423);
    await p.goto(base+'#example/signal/0');await p.waitForFunction("S.mod==='signal'");
    await p.goto(base+'#exams');await p.waitForFunction('modal.open');
    await click('filter:h');await click('exam:h24-16');await click('exam:h24-16（2）');await click('exams');await click('review');
    assert.equal(await E("document.querySelectorAll('#bank .bankitem').length"),1);
    await click('review');await click('close');
    let ids=await E('questions.map(examHash)');assert.equal(new Set(ids).size,ids.length);assert.ok(ids.length>=240);
    for(const id of ids){
      await p.goto(base+id);await p.waitForFunction(key=>S.exam&&examHash(currentQuestion())===key,id);
    }
    console.log('Lesson routes',ids.length,'return to original graph after reload, selected comparisons and review OK.');
    for (const width of [1366,390,320]){
      await p.setViewportSize({width,height:width>400?790:680});
      const audit=await p.evaluate(()=>{
        let fails=[],count=0;
        for(const q of earlierQuestions){
          try{
            loadExam(q.id);
            const [title,correct,trial,...opts]=reasoning[q.id];
            if(opts.length!==3||!opts[correct]||!comparisons[q.id][trial])fails.push(q.id+' invalid data');
            openReason();
            for(let i=0;i<3;i++){
              gradeReason(i);count++;
              if(progress[S.exam].reason!==(i===correct)||!$('response').innerText.includes(opts[i][1].slice(0,5)))fails.push(q.id+' wrong feedback');
              if($$('.katex-error').length)fails.push(q.id+' katex');
              for(const el of $$('#modal, .whychoices, .judgement,.taskbuttons,.taskbox,.taskbox>.between, .reason-foot'))if(el.scrollWidth>el.clientWidth+3)fails.push([q.id,el.className,el.scrollWidth,el.clientWidth])
            }
            actions.goTrial();if(S.trial!==trial||modal.open)fails.push(q.id+' graph');
          }catch(e){fails.push([q.id,e.message])}
        }
        return {count,fails}
      });
      console.log('width',width,'reasoning choices checked',audit.count,'failures',audit.fails.slice(0,6));assert.equal(audit.fails.length,0);
    }
    if(process.argv[2]){
      const fake='https://mathlab.example/';
      await p.route(fake+'**',route=>route.fulfill({path:file,contentType:'text/html; charset=utf-8'}));
      await p.context().grantPermissions(['clipboard-read','clipboard-write'],{origin:fake});
      await p.goto(fake+'?extra=example#exam/h24-16-2');
      await click('copyExam');
      assert.equal(await E('navigator.clipboard.readText()'),fake+'#exam/h24-16-2');
      assert.equal(await E("document.querySelector('.taskbox').scrollWidth-document.querySelector('.taskbox').clientWidth"),0);
      console.log('HTTPS clipboard copied only the canonical lesson URL.');
    }
    assert.deepEqual(errors,[]);console.log('No JavaScript errors');
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
