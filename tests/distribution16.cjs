'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8').replace(/\r\n/g,'\n');
const app=read('数境-数学实验室.html'),sheet=read('数境-LaTeX试绘卡.html'),index=read('dist/index.html');
const scripts=Array.from(index.matchAll(/<script src="([^"]+)"><\/script>/g),m=>m[1]);
assert.equal(scripts.length,new Set(scripts).size);
assert.deepEqual(scripts.filter(f=>!f.includes('/')).sort(),fs.readdirSync(path.join(__dirname,'../dist')).filter(f=>f.endsWith('.js')).sort());
for(const filename of scripts)new vm.Script(read('dist/'+filename),{filename});
for(const html of [app,sheet]){
 assert(html.startsWith('<!doctype html>'));
 assert(html.includes(read('LICENSE').trim()),'MIT notice missing');
 const markup=html.replace(/<script>[\s\S]*?<\/script>/g,'');
 assert.doesNotMatch(markup,/<script[^>]+src=|<link[^>]+rel="stylesheet"|<(?:iframe|img|video|audio)\b[^>]+src="(?!data:)|url\(['"]?https?:/i);
 assert.doesNotMatch(html,/file:\/\/\/|[A-Za-z]:[\\/]Users[\\/]/i);
 const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
 assert(inline.length>0);
 new vm.Script(inline.map(m=>m[1]).join('\n;\n'));
}
const fonts=fs.readdirSync(path.join(__dirname,'../dist/vendor/fonts')).filter(f=>f.endsWith('.woff2'));
assert.equal(fonts.length,20);
for(const name of fonts)assert.ok(app.includes(fs.readFileSync(path.join(__dirname,'../dist/vendor/fonts',name)).toString('base64')),name);
for(const vendor of ['katex','katex-fonts','complex','lucide','feather']){
 const notice=read('dist/vendor/'+vendor+'-LICENSE.txt').trim().replaceAll('--','—');
 assert(app.includes(notice),vendor+' attribution missing');
}
const cards=JSON.parse(read('new-cards.json'));
assert.equal(cards.length,76);assert.equal(cards.filter(c=>c.img).length,67);
assert(cards.every(c=>c.title&&c.en.title&&(!c.img||c.en.img)));
const version=JSON.parse(read('package.json')).version;
assert.equal(JSON.parse(read('package-lock.json')).version,version);
assert.ok(index.includes('MathWeave '+version)&&app.includes('MathWeave '+version),'Version missing from the page or bundle');
assert.equal((read('真题目录.md').match(/\(dist\/index\.html#exam\//g)||[]).length>=224,true,'Question links missing');
console.log('Validated both HTML files, '+scripts.length+' scripts, '+fonts.length+' offline fonts, licences and bilingual card data.');
