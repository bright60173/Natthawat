// captions -> transparent PNGs (Kanit, documentary style)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const T=JSON.parse(fs.readFileSync(__dirname+'/timeline.json'));fs.mkdirSync(__dirname+'/caps',{recursive:true});
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
fs.writeFileSync(__dirname+'/_c.html',`<link rel=stylesheet href=fonts.css><style>*{margin:0}body{background:transparent;width:1080px;height:1920px;position:relative;font-family:Kanit;text-align:center}
#w{position:absolute;left:70px;right:70px;top:1235px;transform:translateY(-50%)}#t{font-weight:800;font-size:76px;line-height:1.35;color:#fff;text-shadow:0 2px 5px rgba(0,0,0,.85),0 0 26px rgba(0,0,0,.65)}
#t b{color:#ffc75a;font-weight:800}#e{font-weight:500;font-size:35px;letter-spacing:.3px;color:#e9ebf2;margin-top:6px;text-shadow:0 1px 4px rgba(0,0,0,.95),0 0 16px rgba(0,0,0,.8)}
.big #t{font-size:150px;line-height:1.25}.big #e{font-size:44px}</style><div id=w><div id=t></div><div id=e></div></div>`);
await p.goto('file://'+__dirname+'/_c.html');
for(let i=0;i<T.captions.length;i++){const c=T.captions[i];await p.evaluate(c=>{const w=document.getElementById('w');w.className=c.th=='คุณคือดาว'?'big':'';w.style.top=c.a>36.7?'480px':'1235px';const t=document.getElementById('t');t.innerHTML=c.key?c.th.replace(c.key,'<b>'+c.key+'</b>'):c.th;document.getElementById('e').textContent=c.en;let f=c.th=='คุณคือดาว'?150:76;t.style.fontSize=f+'px';t.style.whiteSpace='nowrap';while(t.scrollWidth>940&&f>40){f-=2;t.style.fontSize=f+'px'}},c);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(60);await p.screenshot({path:`${__dirname}/caps/${String(i).padStart(2,'0')}.png`,omitBackground:true});}
fs.unlinkSync(__dirname+'/_c.html');await b.close()})();
