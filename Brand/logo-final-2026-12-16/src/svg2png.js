// usage: node svg2png.js dir job1 job2 ...   job = file.svg:out.png:width:height
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const [dir,...jobs]=process.argv.slice(2);
for(const j of jobs){const [svg,png,w,h]=j.split(':');const p=await b.newPage({viewport:{width:+w,height:+h},deviceScaleFactor:1});
const src=fs.readFileSync(`${dir}/${svg}`,'utf8').replace(/width="[^"]*" height="[^"]*"/,`width="${w}" height="${h}"`);
await p.setContent(`<html><body style="margin:0;background:transparent">${src}</body></html>`);await p.screenshot({path:`${dir}/${png}`,omitBackground:true,clip:{x:0,y:0,width:+w,height:+h}});await p.close();}
await b.close();})();
