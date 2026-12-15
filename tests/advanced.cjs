const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
  const p=await b.newPage({viewport:{width:1366,height:812}}),errors=[];
  const base=pathToFileURL(process.argv[2]||__dirname+'/../dist/index.html').href;
  p.on('pageerror',e=>errors.push(e.stack));p.setDefaultTimeout(4200);
  await p.goto(base+'#exams');await p.waitForTimeout(160);
  const E=x=>p.evaluate(x),q=k=>p.locator('[data-act="'+k+'"]').first(),click=k=>q(k).click();
  const paperIds=await E('Array.from(new Set(bookCodes.flatMap(code=>buildIndex(code).filter(it=>it.q).map(it=>it.q.id)))).sort()');
  assert.deepEqual(await E('filteredExams().map(q=>q.id).sort()'),await E('questions.filter(q=>q.level===\'h\'&&!q.mainId&&q.paper!==\'h20b\'&&focusedQuestion(q)).map(q=>q.id).sort()'));
  await click('scope');assert.ok(paperIds.length>=210);assert.deepEqual(await E('filteredExams().map(q=>q.id).sort()'),paperIds);
  await p.selectOption('#paper','h26');
  assert.deepEqual(await E('filteredExams().map(q=>q.id)'),await E("buildIndex('26').filter(it=>it.q).map(it=>it.q.id)"));
  await p.selectOption('#topic','c');
  assert.ok(await E("filteredExams().every(q=>q.subjects.includes('c'))"));await click('exam:h26-11');await click('trial:1');
  assert.equal(await E('cache.chords.filter(c=>c.length>0).length'),1);
  await click('trial:0');assert.ok(await E('cache.chords.every(c=>abs(c.length-1)<1e-8)'));
  await click('trial:2');assert.ok(await E('abs(cache.chords.reduce((s,c)=>s+c.length,0)-2*Math.sqrt(21)/3)<1e-8'));
  await click('tool:pan');await click('tool:line');await click('answer');
  await click('selectAnswer:1');await click('grade');assert.ok(await E('!progress[S.exam].correct&&progress[S.exam].flag'));
  await click('selectAnswer:2');await click('selectAnswer:3');await click('grade');assert.ok(await E('progress[S.exam].correct'));
  await click('close');await click('exams');await p.selectOption('#topic','o');
  assert.ok(await E("filteredExams().every(q=>q.subjects.includes('o'))"));
  const lastConic=await E("filteredExams().at(-1).id");await click('exam:'+lastConic);await click('nextExam');assert.equal(await E('S.exam'),'h26-5');
  await click('trial:1');assert.ok(await E('compiled.curves[0].fn(4)===8&&compiled.curves[2].fn(4)===8'));
  await click('exams');await click('filter:g');assert.equal(await E('filteredExams().length'),22);
  await p.selectOption('#paper','g26');assert.equal(await E('filteredExams().length'),4);
  await click('exam:g26-19');await click('trial:1');assert.ok(await E('abs(compiled.height(S.px,S.py)-8/Math.E**2)<1e-9'));
  await E("loadExam('h24-16（2）')");await p.locator('[data-check=vertical]').click();
  assert.ok(await E("S.c===3&&cache.features.some(c=>c.name==='B'&&abs(c.y+1.5)<1e-7)"));
  await p.locator('[data-check=altitude]').click();assert.ok(await E("document.querySelector('#readout').innerText.includes('4.5')"));
  await p.locator('[data-check=vertical]').click();assert.ok(await E('abs(S.c+1.2)<1e-12'));
  await E("loadExam('g24-17')");await click('trial:0');
  assert.ok(await E('abs(readSlice(90).lo-.6)<1e-10&&abs(readSlice(90).value-(Math.sqrt(1.64)-1))<1e-8'));
  await click('play:cut');await p.waitForTimeout(325);await click('play:cut');assert.ok(await E('S.cut>90'));
  await click('view:side');await p.waitForTimeout(150);assert.ok(await E('S.scan&&S.yaw===-PI/2'));
  const analytic=await p.evaluate(()=>{
    let n=0;
    for(const id of ['g24-17','g23-20','g22-15']){
      loadExam(id);actions.trial(0);
      const estimate=simpson(s=>readSlice(s).value,0,100,128)*(S.x2-S.x1)/100;
      if(abs(estimate-currentQuestion().answer)>1e-6)throw Error('slice '+id);
      n++
    }
    for(const k of [-2,-.1,0,.82,2.4]){
      for(const b of [-.7,0,.8,1.3]){
        for(const v of chordData(k,b)){
          if(!v.length)continue;
          for(const [x,y] of [v.u,v.v]){
            if(abs(Math.hypot(x-v.x,y-v.y)-1)>1e-6||abs(k*x+b-y)>1e-6)throw Error('chord');
            n++
          }
        }
      }
    }
    for(const id of ['h26-9','h26-11']){
      loadExam(id);const q=currentQuestion();solveDialog(q);
      for(let mask=1;mask<16;mask++){
        const guess=[0,1,2,3].filter(i=>mask&(1<<i));grade(guess);
        if(progress[q.id].correct!==(mask===(id==='h26-9'?13:14)))throw Error('selection');
        n++
      }modal.close()
    }
    return n;
  });
  for (const width of [320,390,760,1366]){
    await p.setViewportSize({width,height:800});await E('showBank()');
    await p.selectOption('#paper','h26');await p.waitForTimeout(45);
    assert.ok(await E("document.querySelector('dialog').scrollWidth<=document.querySelector('dialog').clientWidth+1"));
    await p.locator('#bank [data-act="exam:h26-11"]').click();await click('solution');await p.waitForTimeout(45);
    assert.ok(await E("document.querySelectorAll('.katex-error').length===0"));await click('close')
  }
  assert.deepEqual(errors,[]);
  console.log('Exam filters, geometry, multi-select, vertical chord, animated integral slices and',analytic,'analytical checks passed. Page errors',errors)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
