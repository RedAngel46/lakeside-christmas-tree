from pathlib import Path
root=Path(__file__).resolve().parents[1]
s=(root/'before.html').read_text()
s=s.replace("const BUILD='157'","const BUILD='158-preview'; const UI_PREVIEW=true")
# Preview is a separate origin and release channel.
s=s.replace("function verCheck(boot){fetch(","function verCheck(boot){return;fetch(")
s=s.replace(" {id:'treats',t:"," {id:'firsttreat',t:'A taste of Old Town',d:'Buy your first market treat · earn a star for your tree',f:()=>prog.vil.t.length>0},\n {id:'treats',t:")
s=s.replace("if(c.d.buy)vBtn(","if(c.d.buy)vBtn(")
s=s.replace("+' · '+PRICE[id],String(n++),()=>v3Buy(id,c.a)","+' · '+PRICE[id]+(id==='cocoa'?' · unlock cocoa ornament':!prog.ch.includes('firsttreat')?' · first treat: +1 star':''),String(n++),()=>v3Buy(id,c.a)")
s=s.replace("if(id==='cocoa')unlock('v1','You had your first hot chocolate in the village!');","if(id==='cocoa')unlock('v1','Your hot chocolate unlocked a cocoa mug ornament for your living room tree!');checkCh();")
s=s.replace("for(const q of SPEC)if(!prog.got.includes(q.id))prog.got.push(q.id);refreshSpecials();","refreshSpecials();")
s=s.replace("if(/HeadlessChrome/.test(navigator.userAgent)&&!/[?&]auth\\b/.test(location.search))AU.ready=true;else auBoot();","AU.ready=true; /* Standalone UI preview: no account login. */")
css=(root/'tools/ui.css').read_text()+'\n'+(root/'tools/finish-ui.css').read_text()
js=(root/'tools/ui.js').read_text()+'\n'+(root/'tools/finish-ui.js').read_text()
s=s.replace('</head>','<style>'+css+'</style></head>',1)
s=s.replace('</body>','<script>'+js+'</script></body>')
(root/'index.html').write_text(s)
(root/'version.json').write_text('{"v":"158-preview"}\n')
print('Built v158-preview from v157')
