from pathlib import Path
import argparse
parser=argparse.ArgumentParser()
parser.add_argument('--release',action='store_true',help='Build production flags; does not deploy')
parser.add_argument('--output',default='index.html')
args=parser.parse_args()
root=Path(__file__).resolve().parents[1]
s=(root/'before.html').read_text()
build='158' if args.release else '158-preview'
s=s.replace("const BUILD='157'",f"const BUILD='{build}'; const UI_PREVIEW={'false' if args.release else 'true'}")
# Preview is a separate origin and release channel.
s=s.replace("function verCheck(boot){return;fetch(","function verCheck(boot){fetch(") if args.release else s
s=s.replace(" {id:'treats',t:"," {id:'firsttreat',t:'A taste of Old Town',d:'Buy your first market treat · earn a star for your tree',f:()=>prog.vil.t.length>0},\n {id:'treats',t:")
s=s.replace("if(c.d.buy)vBtn(","if(c.d.buy)vBtn(")
s=s.replace("+' · '+PRICE[id],String(n++),()=>v3Buy(id,c.a)","+' · '+PRICE[id]+(id==='cocoa'?' · unlock cocoa ornament':!prog.ch.includes('firsttreat')?' · first treat: +1 star':''),String(n++),()=>v3Buy(id,c.a)")
s=s.replace("if(id==='cocoa')unlock('v1','You had your first hot chocolate in the village!');","if(id==='cocoa')unlock('v1','Your hot chocolate unlocked a cocoa mug ornament for your living room tree!');checkCh();")
s=s.replace("for(const q of SPEC)if(!prog.got.includes(q.id))prog.got.push(q.id);refreshSpecials();","refreshSpecials();")
# Render the room at postcard size even on a narrow phone, then restore its layout.
s=s.replace('function layout(){','function layout(photoW,photoH){',1)
s=s.replace('W=innerWidth;H=innerHeight;cv.width=', 'W=Number.isFinite(photoW)?photoW:innerWidth;H=Number.isFinite(photoH)?photoH:innerHeight;cv.width=',1)
if not args.release:
    s=s.replace("if(/HeadlessChrome/.test(navigator.userAgent)&&!/[?&]auth\\b/.test(location.search))AU.ready=true;else auBoot();","AU.ready=true; /* Standalone UI preview: no account login. */")
css=(root/'tools/ui.css').read_text()+'\n'+(root/'tools/finish-ui.css').read_text()
js=(root/'tools/ui.js').read_text()+'\n'+(root/'tools/finish-ui.js').read_text()
s=s.replace('</head>','<style>'+css+'</style></head>',1)
s=s.replace('</body>','<script>'+js+'</script></body>')
output=Path(args.output)
if not output.is_absolute(): output=root/output
output.write_text(s)
if args.output=='index.html': (root/'version.json').write_text('{"v":"'+build+'"}\n')
print('Built v'+build+' from v157: '+str(output))
