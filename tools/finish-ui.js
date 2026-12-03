/* The welcome and challenge HUD use the existing saved progress and challenge list. */
journey.remove();
const welcome158=document.createElement('dialog');welcome158.id='welcome158';welcome158.setAttribute('aria-labelledby','welcomeTitle158');welcome158.innerHTML='<button class="welcomeClose" aria-label="Dismiss welcome">×</button><small>WELCOME TO LAKE OSWEGO</small><h2 id="welcomeTitle158">Make yourself at home</h2><ol><li><b>Decorate your tree</b><span>Drag ornaments and lights from the tray, or try a preset.</span></li><li><b>Earn stars</b><span>Complete challenges and catch Santa’s sleigh for special rewards.</span></li><li><b>Visit Old Town</b><span>Explore the plaza. A hot chocolate unlocks an ornament for your tree.</span></li></ol><button class="welcomeDone">Start decorating</button>';document.body.append(welcome158);
function dismissWelcome158(){localStorage.setItem('lakeWelcomeComplete158','yes');welcome158.close()}
welcome158.querySelectorAll('button').forEach(b=>b.onclick=dismissWelcome158);welcome158.addEventListener('cancel',e=>{e.preventDefault();dismissWelcome158()});welcome158.addEventListener('click',e=>{if(e.target===welcome158){const r=welcome158.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismissWelcome158()}});
if(localStorage.getItem('lakeWelcomeComplete158')!=='yes')welcome158.showModal();
const how158=document.createElement('button');how158.textContent='❔ How to play';how158.onclick=()=>{cameraDrawer158.open=false;welcome158.showModal()};cameraDrawer158.querySelector('.hudPanel').append(how158);
const goals158=document.getElementById('goals');goals158.title='Your Christmas · Advent calendar, Challenges & Star rewards';goals158.setAttribute('aria-label',goals158.title);
const progress158=document.createElement('details');progress158.id='progress158';progress158.innerHTML='<summary title="Show or hide your active challenge"><span></span></summary><div><b class="next158"></b><p></p><button>All challenges</button><button class="welcomeAgain158">Welcome guide</button></div>';document.body.append(progress158);
function updateProgress158(){const next=CHL.find(c=>!prog.ch.includes(c.id));progress158.querySelector('summary span').textContent='★ '+stars()+' · '+(next?next.t:'All challenges complete');progress158.querySelector('.next158').textContent=next?'Next: '+next.t:'Beautifully done!';progress158.querySelector('p').textContent=(next?next.d+'. ':'')+'Challenges earn stars; catching Santa’s sleigh unlocks rare decorations. '+prog.vil.t.length+'/5 market treats tasted.'}
progress158.querySelector('button').onclick=()=>{document.getElementById('goals').click();progress158.open=false};progress158.querySelector('.welcomeAgain158').onclick=()=>welcome158.showModal();for(const ev of ['pointerdown','pointerup','click','touchstart','wheel'])progress158.addEventListener(ev,e=>e.stopPropagation(),{passive:ev!=='click'});updateProgress158();setInterval(updateProgress158,900);
/* Keep the lobby, character editor and name controls in the same existing modal. */
document.getElementById('me').hidden=true;
for(const id of ['lobB','vLobB']){const b=document.getElementById(id);b.innerHTML='👥 Visit & Share<b class="lobN"></b>';b.title='Your name, character and multiplayer lobbies';b.setAttribute('aria-label','Visit & Share')}
const lbDraw158=lbDraw;lbDraw=function(){const r=lbDraw158.apply(this,arguments);if(!LB.open)return r;const el=lbEl();el.setAttribute('aria-label','Visit & Share');let info=el.querySelector('#visitIntro158');if(!info){info=document.createElement('section');info.id='visitIntro158';info.innerHTML='<p>A lobby is a shared town: see friends walking, chat, visit houses and explore together. Your tree stays yours. You can also play solo.</p><label for="visitName158">Your player name</label><div class="visitNameRow"><input id="visitName158" maxlength="24" autocomplete="nickname" placeholder="Name on your tree and postcards"><button type="button" class="pill">Save name</button></div><p class="visitSaved158" role="status"></p><p class="previewOnline158">This test copy runs solo with a practice wallet. Online lobbies are available on the live game.</p>';el.querySelector('.lbH').after(info);const input=info.querySelector('input');for(const ev of ['keydown','keyup','keypress'])input.addEventListener(ev,e=>e.stopPropagation());const save=()=>{const name=input.value.replace(/\s+/g,' ').trim().slice(0,24);if(!name){input.focus();return}who=name;showWho();saveNow();const lbInput=el.querySelector('#lbIn');if(lbInput)lbInput.value=name;info.querySelector('[role=status]').textContent='Name saved: '+name};input.addEventListener('input',()=>{const field=el.querySelector('#lbIn');if(field)field.value=input.value});info.querySelector('button').onclick=save;input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();save()}})}if(document.activeElement!==info.querySelector('input'))info.querySelector('input').value=who||'';info.querySelector('.previewOnline158').hidden=!UI_PREVIEW;info.hidden=LB.mode==='look';if(LB.mode!=='look')el.querySelector('h3').textContent='Visit & Share';return r};
/* Keep discovery bounded without replacing real lobby results or stopping retries. */
let lobbyOpened158=0,lobbyTimer158;
const toggleLobby158=lbToggle;lbToggle=function(on){const opening=on==null?!LB.open:on;if(opening&&!LB.open){lobbyOpened158=performance.now();clearTimeout(lobbyTimer158);lobbyTimer158=setTimeout(()=>{if(LB.open)lbDraw()},2500)}return toggleLobby158.apply(this,arguments)};
async function copyInvite158(url){try{await navigator.clipboard.writeText(url);return true}catch(_){prompt('Copy this link and send it to a friend:',url);return false}}
const drawPick158=lbDrawPick;lbDrawPick=function(el){
 drawPick158(el);const list=el.querySelector('.lbL'),empty=!LB.list.some(p=>p.id!==LB.id);
 if(empty&&(LB.ok||performance.now()-lobbyOpened158>=2500)){
  const note=document.createElement('p');note.className='lbE';note.textContent='No open lobbies right now';
  const old=list.querySelector('.lbE');if(old)old.replaceWith(note);else list.prepend(note)
 }
 // Reuse the existing join path and only copy a live invite after it succeeds.
 const oldCreate=list.querySelector('.lbNew');if(oldCreate)oldCreate.remove();
 const create=document.createElement('button');create.type='button';create.className='lbCp';create.id='createInvite158';create.textContent='Create lobby & copy invite link';list.insertBefore(create,list.querySelector('#lbSolo'));
 create.onclick=async()=>{
  const name=lbName();if(!name){el.querySelector('#visitName158').focus();return}
  create.disabled=true;const code=lbCode(),title=poss(name)+' lobby';
  try{
   if(UI_PREVIEW){const u=new URL(location.href);u.search='';u.searchParams.set('lobby',code);u.searchParams.set('n',title);await copyInvite158(u.href);el.querySelector('.visitSaved158').textContent='Test invite ready. This preview runs solo.'}
   else{await lbEnter(code,title);if(LB.on&&LB.lobby===code){await copyInvite158(lbInvite());lbNote('Lobby created. Your invite link is ready.')}}
  }finally{create.disabled=false}
 }
};
/* Loading reflects real phases and the Three.js asset manager; there is no invented percentage. */
const load158=document.getElementById('vLoad');load158.innerHTML='<section><small>LAKESIDE · OLD TOWN</small><h2>Getting the plaza ready</h2><progress aria-label="Loading Old Town"></progress><p role="status">Building streets and market stalls…</p><p class="loadTip158">A little holiday tip: buy a hot chocolate to bring home a cocoa mug ornament.</p></section>';
(function hookLoading158(){if(!window.THREE){setTimeout(hookLoading158,30);return}const manager158=THREE.DefaultLoadingManager;for(const event of ['onProgress','onLoad']){const previous=manager158[event];manager158[event]=function(url,loaded,total){if(previous)previous.apply(this,arguments);const p=load158.querySelector('progress');if(!p)return;if(event==='onProgress'){p.max=total;p.value=loaded;load158.querySelector('[role=status]').textContent='Loading scenery · '+loaded+' of '+total+' assets'}else{p.max=1;p.value=1;load158.querySelector('[role=status]').textContent='Ready to explore'}}}
})();
/* Capture scene pixels only; borders and sharing operate on one immutable source image. */
let photoSource158=null,photoPortrait158=null,photoBusy158=false,photoGeneration158=0;
const modal158=document.getElementById('modal'),photo158=document.getElementById('photo');
modal158.setAttribute('role','dialog');modal158.setAttribute('aria-label','Photo Mode');
const photoTools158=document.createElement('div');photoTools158.className='photoTools158';photoTools158.innerHTML='<div class="photoOption158"><label for="photoFrame158">Framing</label><select id="photoFrame158"><option value="portrait">Portrait (Tree close-up)</option><option value="wide">Wide (Full room)</option></select></div><div class="photoOption158"><label for="postcard158">Postcard border</label><select id="postcard158"><option value="none">None · clean photo</option><option value="pine" selected>Pine & gold</option><option value="snow">Winter postcard</option></select></div><label class="photoStats158"><input id="photoStats158" type="checkbox" checked> Show stats footer</label>';
modal158.insertBefore(photoTools158,modal158.querySelector('.row'));document.getElementById('save').textContent='Save photo';
const share158=document.createElement('button');share158.id='sharePhoto158';share158.textContent='Share';share158.type='button';share158.hidden=true;modal158.querySelector('.row').insertBefore(share158,document.getElementById('close'));
async function renderPhoto158(){
 if(!photoSource158)return;
 const generation=++photoGeneration158,style=document.getElementById('postcard158').value,stats=document.getElementById('photoStats158').checked;
 const rect=document.getElementById('photoFrame158').value==='portrait'?photoPortrait158:{x:0,y:0,w:photoSource158.width,h:photoSource158.height};
 const c=document.createElement('canvas'),g=c.getContext('2d'),w=Math.round(rect.w),h=Math.round(rect.h),edge=style==='none'?0:Math.round(w*.045),footer=Math.round(w*(style==='none'?(stats?.065:0):(stats?.185:.14)));
 c.width=w+edge*2;c.height=h+edge*2+footer;g.fillStyle=style==='pine'?'#153b31':'#f6f1e7';g.fillRect(0,0,c.width,c.height);g.drawImage(photoSource158,rect.x,rect.y,rect.w,rect.h,edge,edge,w,h);
 if(style!=='none'){
  g.strokeStyle=style==='pine'?'#dec78b':'#9bb2c6';g.lineWidth=Math.max(2,w*.003);g.strokeRect(edge*.45,edge*.45,c.width-edge,c.height-edge);g.fillStyle=style==='pine'?'#f3dfa8':'#243b51';g.textAlign='center';g.font='600 '+Math.round(w*.034)+'px Georgia,serif';g.fillText('Season’s greetings from Lake Oswego',c.width/2,h+edge*2+w*.06);g.font=Math.round(w*.022)+'px system-ui';g.fillText(who?poss(who)+' lakeside postcard':'A little lakeside magic',c.width/2,h+edge*2+w*.102)
 }
 if(stats){g.fillStyle=style==='pine'?'#f3dfa8':'#243b51';g.textAlign='center';g.font=Math.round(w*.021)+'px system-ui';g.fillText(statLine(),c.width/2,h+edge*2+w*(style==='none'?.041:.151))}
 const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)throw new Error('Photo could not be created. Please try again.');if(generation!==photoGeneration158)return;
 photoBlob=blob;const url=c.toDataURL('image/png');photo158.src=url;document.getElementById('save').href=url;const f=new File([blob],PNAME,{type:'image/png'});share158.hidden=!(navigator.share&&navigator.canShare&&navigator.canShare({files:[f]}));document.getElementById('saveNote').textContent='Save your photo'+(share158.hidden?'. On a phone, press and hold the image if needed.':', or share it with another app.');return c
}
async function capturePhoto158(){
 if(photoBusy158)return;photoBusy158=true;let roomLayout158=false;V3.keys={};document.querySelectorAll('.hudDrawer').forEach(d=>d.open=false);document.body.classList.add('photoCapture158');
 try{
  await new Promise(requestAnimationFrame);const town=V3.on&&S3,source=town?document.getElementById('v3c'):cv;
  if(town){S3.ren.render(S3.scene,S3.cam)}else{setLights(null);drag=null;roomLayout158=true;layout(1440,900);frame(performance.now(),true)}
  photoSource158=document.createElement('canvas');const ratio=Math.min(1,1800/source.width);photoSource158.width=Math.round(source.width*ratio);const sourceH=town?source.height:Math.max(1,source.height-document.getElementById('tray').offsetHeight*DPR);photoSource158.height=Math.round(sourceH*ratio);photoSource158.getContext('2d').drawImage(source,0,0,source.width,sourceH,0,0,photoSource158.width,photoSource158.height);
  if(town){const h=photoSource158.height,w=Math.min(photoSource158.width,h*.75);photoPortrait158={x:(photoSource158.width-w)/2,y:0,w,h}}else{
   const x=Math.max(0,(offX+Math.max(0,TCX-390)*sc)*DPR*ratio),y=Math.max(0,(offY+40*sc)*DPR*ratio);
   photoPortrait158={x,y,w:Math.min(Math.min(VW,780)*sc*DPR*ratio,photoSource158.width-x),h:photoSource158.height-y}
  }
  if(roomLayout158){layout();roomLayout158=false}
  document.querySelector('#photoFrame158 option[value="portrait"]').textContent=town?'Portrait (Scene close-up)':'Portrait (Tree close-up)';document.querySelector('#photoFrame158 option[value="wide"]').textContent=town?'Wide (Full scene)':'Wide (Full room)';
  prog.photo=1;checkCh();await renderPhoto158();sfx.shutter();modal158.style.display='flex'
 }catch(e){tip('Could not capture photo: '+e.message,5000)}finally{if(roomLayout158)layout();document.body.classList.remove('photoCapture158');photoBusy158=false}
}
document.getElementById('snap').onclick=capturePhoto158;for(const id of ['postcard158','photoFrame158','photoStats158'])document.getElementById(id).onchange=()=>renderPhoto158().catch(e=>{document.getElementById('saveNote').textContent=e.message});
// Replace the original share-first download handler so Download always downloads.
const saveOriginal158=document.getElementById('save'),save158=saveOriginal158.cloneNode(true);saveOriginal158.replaceWith(save158);save158.addEventListener('click',()=>{setTimeout(()=>{document.getElementById('saveNote').textContent='On a phone, you can also press and hold the image to save it.'},0)});
document.getElementById('sharePhoto158').onclick=async()=>{if(!photoBlob)return;try{await navigator.share({files:[new File([photoBlob],PNAME,{type:'image/png'})],title:'A lakeside holiday postcard'})}catch(e){if(e.name!=='AbortError')document.getElementById('saveNote').textContent='Sharing was unavailable. Use Save photo instead.'}};
const townPhoto158=document.createElement('button');townPhoto158.id='vPhoto158';townPhoto158.textContent='📷';townPhoto158.dataset.label='Photo';townPhoto158.title='Capture Old Town without the HUD';townPhoto158.onclick=capturePhoto158;document.querySelector('#vSide .hudPanel').append(townPhoto158);
// Modal keyboard shortcuts must not move the character or leave town.
for(const ev of ['keydown','keyup','keypress'])for(const el of [welcome158,modal158])el.addEventListener(ev,e=>e.stopPropagation());
document.addEventListener('keydown',e=>{if(welcome158.open){if(e.key==='Escape'){e.preventDefault();dismissWelcome158()}e.stopImmediatePropagation()}else if(modal158.style.display==='flex'){if(e.key==='Escape'){e.preventDefault();modal158.style.display='none'}e.stopImmediatePropagation()}},true);

for(const ev of ['pointerdown','pointerup','click','touchstart','wheel'])modal158.addEventListener(ev,e=>e.stopPropagation(),{passive:ev!=='click'});
