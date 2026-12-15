'use strict';
const fs=require('fs'),path=require('path');
const base=path.join(__dirname,'dist');
const read=f=>fs.readFileSync(path.join(base,f),'utf8');
const b64=f=>fs.readFileSync(path.join(base,f)).toString('base64');
let html=read('index.html');
html=html.replaceAll('logo.svg','data:image/svg+xml;base64,'+b64('logo.svg'));
html=html.replace(/<link rel="stylesheet" href="(.+?)">/g,(line,file)=>{
 let css=read(file);
 if(file.includes('katex')){
   css=css.replace(/url\((fonts\/[^)]+\.woff2)\) format\("woff2"\),[^}]+/g,(_,name)=>'url("data:font/woff2;base64,'+b64('vendor/'+name)+'") format("woff2")');
 }
 return '<style>\n'+css+'\n</style>'
});
html=html.replace(/<script src="(.+?)"><\/script>/g,(_,file)=>'<script>\n'+read(file).replace(/<\/script/gi,'<\\/script').replace(/^\/\/# sourceMappingURL=.+$/gm,'')+'\n</script>');
let notices=fs.readFileSync(path.join(__dirname,'LICENSE'),'utf8')+'\n\n'+['katex','katex-fonts','lucide','feather','complex'].map(k=>k+'\n'+read('vendor/'+k+'-LICENSE.txt')).join('\n');
html=html.replace('</head>','<!--\n'+notices.replaceAll('--','—')+'\n-->\n</head>');
if(/<script src=|href="vendor|src="logo|url\(fonts\//.test(html))throw Error('local reference left');
const file=path.resolve(__dirname,'数境-数学实验室.html');
fs.writeFileSync(file,html,'utf8');
console.log(file,fs.statSync(file).size,(html.match(/data:font\/woff2/g)||[]).length+' fonts');
