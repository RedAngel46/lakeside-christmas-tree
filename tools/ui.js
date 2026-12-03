/* UI changes preserve the original buttons and their event handlers. */
function hudDrawer(parent,label,ids){const d=document.createElement('details');d.className='hudDrawer';const s=document.createElement('summary');s.textContent=label;d.append(s);const panel=document.createElement('div');panel.className='hudPanel';d.append(panel);parent.append(d);for(const [id,label] of ids){const b=document.getElementById(id);if(b){b.dataset.label=label;b.setAttribute('aria-label',label);panel.append(b)}}d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.hudDrawer').forEach(o=>{if(o!==d)o.open=false})});for(const ev of ['pointerdown','pointerup','click','touchstart','wheel'])d.addEventListener(ev,e=>e.stopPropagation(),{passive:ev!=='click'});return d}
const bar=document.getElementById('bar');
hudDrawer(bar,'Decorate',[['presets','Presets'],['undo','Undo'],['redo','Redo'],['clear','Clear tree']]);
hudDrawer(bar,'Atmosphere',[['wx','Weather'],['dim','Room lights']]);
const cameraDrawer158=hudDrawer(bar,'Camera & Audio',[['music','Music on/off'],['skip','Next song'],['mute','Sound on/off']]);
bar.append(document.getElementById('snap'));
for(const [id,label] of [['goals','Stars & goals'],['lobB','Lobby'],['me','Your name']]){const b=document.getElementById(id);b.title=label;b.setAttribute('aria-label',label)}
const side=document.getElementById('vSide');hudDrawer(side,'Camera & View',[['vMyHome','Go to my house'],['vView','Change view'],['vBino','Binoculars'],['vQual','Graphics quality'],['vInv','Invite friends'],['vPk','Picnic']]);
const hint158=document.createElement('div');hint158.id='townHint';hint158.textContent=COARSE?'Joystick: walk · drag: look · tap gold pill: interact':'WASD: walk · mouse: look · E: interact · F: eat / drink';document.getElementById('vil').append(hint158);
if(UI_PREVIEW){const badge=document.createElement('div');badge.id='previewBadge';badge.textContent='TEST v158 · separate $250 practice wallet · live game unchanged';document.body.append(badge)}
const tool=document.createElement('div');tool.id='hudTooltip';tool.hidden=true;document.body.append(tool);
function hudTip(el){if(!el||!el.title)return;tool.textContent=el.title;tool.hidden=false;const r=el.getBoundingClientRect();tool.style.left=Math.max(8,Math.min(innerWidth-tool.offsetWidth-8,r.left))+'px';tool.style.top=Math.min(innerHeight-tool.offsetHeight-8,r.bottom+8)+'px'}
document.addEventListener('pointerover',e=>hudTip(e.target.closest('[title]')));document.addEventListener('focusin',e=>hudTip(e.target.closest('[title]')));for(const ev of ['pointerout','focusout','pointerdown'])document.addEventListener(ev,()=>tool.hidden=true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.hudDrawer[open]')){e.stopImmediatePropagation();document.querySelectorAll('.hudDrawer').forEach(d=>d.open=false);tool.hidden=true}},true);
const _treatUI158=vTreatsUI;vTreatsUI=function(){_treatUI158();document.querySelectorAll('#vTreats>span').forEach((el,i)=>{const tasted=prog.vil.t.includes(TREATS[i][0]);el.tabIndex=0;el.title=ITEMS[TREATS[i][0]][1]+(tasted?' · tasted':' · not tasted yet')+(i===0?' · $4 unlocks a cocoa mug for your tree':' · collect all five for the Market foodie star');el.setAttribute('aria-label',el.title)})};vTreatsUI();
// Touch has no hover; the same label stays visible until the next tap.
document.getElementById('vTreats').addEventListener('click',e=>{const el=e.target.closest('span');if(el){e.stopPropagation();hudTip(el)}});
document.getElementById('vTreats').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();hudTip(e.target)}});
const _needUI158=czUI;czUI=function(){_needUI158();document.querySelectorAll('#vNeed>span').forEach((el,i)=>{el.tabIndex=0;el.setAttribute('aria-label',el.title);if(!el.querySelector('.needLabel')){const t=document.createElement('span');t.className='needLabel';t.textContent=['Drink','Food','Warmth'][i];el.prepend(t)}})};
/* Preview-only RPC adapter prevents any practice purchase from changing real accounts. */
let practice158;try{practice158=JSON.parse(localStorage.getItem('lakePreviewWallet158'))}catch(e){}if(!practice158||!Number.isFinite(practice158.balance))practice158={balance:250,ledger:[],notices:[],name:'Practice wallet'};
if(UI_PREVIEW)ecRpc=async function(fn,args){if(fn==='econ_open'||fn==='econ_seen')return practice158;if(fn!=='market_buy')throw new Error('This action is unavailable in the UI preview; your live wallet is unchanged');const id=args.p_item,cost=Number((PRICE[id]||'').slice(1));if(!Number.isFinite(cost)||cost<=0)throw new Error('This item is unavailable in the preview');if(practice158.balance<cost)throw new Error('Not enough practice dollars for this treat');practice158={...practice158,balance:practice158.balance-cost,ledger:[{amount:-cost,kind:'shop',memo:ITEMS[id][1],created_at:new Date().toISOString()},...practice158.ledger]};localStorage.setItem('lakePreviewWallet158',JSON.stringify(practice158));return practice158};
let buying158=false;const _buy158=v3Buy;v3Buy=async function(id,a){if(buying158)return;buying158=true;try{if(!isKid()){const st=await ecRpc('market_buy',ecA({p_item:id}));ecSet(st)}_buy158(id,a)}catch(e){v3Msg(e.message,3500)}finally{buying158=false}};
ecOpen();
const journey=document.createElement('div');
setInterval(()=>hint158.hidden=!!V3.inH,1000);
