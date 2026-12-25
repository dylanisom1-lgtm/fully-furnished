"use strict";
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>Array.from(p.querySelectorAll(s)), main=$('#main'),dialog=$('#overlay')
const escapeText=s=>String(s??'').replace(/[<>&"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[x]))
ICONS.VolumeOff=ICONS.VolumeOff||'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 6 6"/><path d="m22 9-6 6"/>'
ICONS.ArrowUpDown=ICONS.ArrowUpDown||'<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>'
ICONS.Hand=ICONS.Hand||'<path d="M7 11V5a1.5 1.5 0 0 1 3 0v5V3.5a1.5 1.5 0 0 1 3 0V10 5a1.5 1.5 0 0 1 3 0v6-4a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-12.6 4L2 12.8a1.7 1.7 0 0 1 2.6-2.2L7 13z"/>'
const icon=(key,size=20)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[key]||ICONS.Box)+'</svg>'
const photo=(file,alt='',fast=false)=>'<img '+(fast?'fetchpriority="high"':'loading="lazy"')+' src="art/'+file+'.webp" alt="'+escapeText(alt)+'">'
const a=(route,label,cls='',ic='')=>'<a class="'+cls+'" href="#'+route+'">'+(ic?icon(ic):'')+label+'</a>'
const keybtn=(action,text,cls='',ic='',attr='')=>'<button type="button" class="'+cls+'" data-action="'+action+'" '+attr+'>'+(ic?icon(ic):'')+text+'</button>'
const ib=(action,ic,label,cls='',attr='')=>keybtn(action,'','iconbtn '+cls,ic,'aria-label="'+label+'" title="'+label+'" '+attr)
const blockTitle=(title,lead='')=>'<div class="subhead"><h2>'+title+'</h2>'+(lead?'<p>'+lead+'</p>':'')+'</div>'
const mark='<a class="logo" href="#home"><img alt="" src="mark.svg">Fully Furnished</a>'
const routes=[['home','Home'],['studio','Studio'],['how','How it works'],['living','The living house'],['modes','Game modes'],['catalogue','Catalogue'],...(GUIDE_LIVE?[['guide','Field guide']]:[])]
const inv={furniture:DB.items,finishes:DB.finishes,styles:STYLES}
const tabs={furniture:'Furniture',finishes:'Finishes',styles:'Styles'}
const slug=(v)=>v.replace(/[^a-z0-9]/gi,'-')
const refs={};for(let [type,items]of Object.entries(inv))for(const x of items){x.type=type;x.key=type+'/'+x.id;refs[x.key]=x}
let saved=new Set,metric=false,compare=[],stopViewer=()=>{},toastID,current='',lastTarget=null
try{saved=new Set(JSON.parse(localStorage.ffSaved||'[]').filter(k=>refs[k]));metric=localStorage.ffUnits==='cm'}catch{}
const dims=v=>metric?Math.round(v*2.54*10)/10+' cm':Math.round(v*10)/10+'″'
const size=x=>x.size.map(n=>Math.round(n*(metric?2.54:1)*10)/10).join(' × ')+(metric?' cm':' in')
const weight=x=>metric?x.kg+' kg':Math.round(x.kg*2.2046)+' lb'
const useName={grip:'Movable',rug:'Rug',fixed:'Fixed or mounted'}
const groupName=x=>x.group
function announce(msg){let el=$('#toast');el.textContent=msg;el.classList.add('on');clearTimeout(toastID);toastID=setTimeout(()=>el.classList.remove('on'),2400)}
function title(t){document.title=(t?t+' · Fully Furnished':'Fully Furnished · Your floor plan. Your playground.')}
function topbar(){
 const links=routes.map(([r,t])=>'<a href="#'+r+'" '+(current===r?'aria-current="page"':'')+'>'+t+'</a>').join('')
 $('#header').innerHTML='<div class="shell nav">'+mark+'<nav aria-label="Main">'+links+'</nav><div class="utilities">'+ib('search','Search','Search')+'<a class="iconbtn favorites" href="#saved" title="Saved items" aria-label="Saved items">'+icon('Heart',21)+'<span class="counter"></span></a>'+keybtn('openFarm','Watch the demo','btn navdemo','CirclePlay')+ib('menu','Menu','Menu','mobileMenu','aria-controls="mobilelinks" aria-expanded="false"')+'</div></div><div id="mobilelinks" hidden>'+links+a('farmhouse','Watch the demo')+'</div>'
 badge()
 $('#foot').innerHTML='<div class="shell footinside">'+mark+'<nav aria-label="Footer">'+links+'</nav><div class="small">Private preview</div></div>'
}
function badge(){let n=$('.counter');n.hidden=!saved.size;n.textContent=saved.size}
function crumbs(rows){
 return '<nav class="crumbs" aria-label="Breadcrumb">'+rows.map(([url,text])=>url?a(url,text):'<span>'+escapeText(text)+'</span>').join(icon('ChevronRight',14))+'</nav>'
}
function heading(k,t,desc=''){
 return '<div class="pagehead"><div class="kicker">'+k+'</div><h1>'+t+'</h1>'+(desc?'<p class="lede">'+desc+'</p>':'')+'</div>'
}
const actStyle='<svg class="draft" viewBox="0 0 900 670" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g stroke-width="1.1"><path d="M14 401 388 235 884 370 628 639Z M37 413 389 252 855 381 621 621Z M67 390 659 607M57 385 57 151 341 16 837 130 837 412M342 22v257M847 131 881 129M636 624l-45 41M61 406l-34 25M21 425l585 226M646 632l221-233 M846 397l49 10 M647 611l-13 39M54 152l-25-6M27 141l327-136M332 4l95 23M840 129l21-27M62 374l-25-7M18 392l46 20"/><path d="M28 436l12-20M594 659 604 640M631 617l23 10M850 392l26 14M58 151h13M64 145v13M842 370h16m-8-8v16M338 23h16m-8-8v16"/></g><g stroke-dasharray="4 6"><path d="M0 363 789 642M22 107l852 181M207 122l-10 406M512 84l312 68M561 664 898 311M682 668l181-221M16 475l292 113"/></g></svg>'
const roomDiagram='<svg viewBox="0 0 600 455" class="planSketch" fill="none" stroke="currentColor" stroke-width="2.5" aria-label="Dining room layout illustration" role="img"><defs><pattern id="pgrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke-width=".6" opacity=".25"/></pattern><g id="seat"><rect x="-25" y="-22" width="50" height="42" rx="6"/><path d="M-25-14h50"/></g></defs><path fill="url(#pgrid)" d="M80 53H526V391H80Z"/><path stroke-width="11" d="M80 391V298M80 144V53H332M449 53H526V391"/><path d="M73 298V144H87V298Zm7 0V144M332 46h117v14H332zM332 53h117M80 391H526" /><g transform="translate(263 225)"><rect x="-143" y="-116" width="286" height="232" rx="4" stroke-dasharray="8 5"/><rect x="-90" y="-50" width="180" height="100" rx="3"/><circle r="14"/><use href="#seat" x="-45" y="-72"/><use href="#seat" x="45" y="-72"/><g transform="rotate(180)"><use href="#seat" x="-45" y="-72"/><use href="#seat" x="45" y="-72"/></g><use href="#seat" transform="translate(-112 0)rotate(-90)"/><use href="#seat" transform="translate(112 0)rotate(90)"/></g><rect x="113" y="357" width="111" height="28"/><circle cx="108" cy="92" r="21"/><rect x="461" y="75" width="50" height="56"/><circle cx="488" cy="102" r="20"/><path stroke-width="1" d="M80 12v28M526 12v28M65 25H540M50 40v360M35 53h30M35 391h30"/><text fill="currentColor" stroke="none" font-size="15" x="300" y="430" text-anchor="middle" letter-spacing="3">DINING ROOM · SCHEMATIC</text></svg>'
const pins=[['Dining','Dining tables',44,51],['Indoor plants','Indoor plants',59,41],['Shelving','Shelving',29,67]]
function scene(mode='room'){
 return '<div class="display '+mode+'">'+(mode==='room'?actStyle+'<div class="doll">'+photo('dining','The furnished dining room as a 3D cutaway',true)+'</div>'+pins.map(([k,name,x,y])=>'<button class="spot" data-action="group:'+k+'" aria-label="Browse '+name.toLowerCase()+'" style="left:'+x+'%;top:'+y+'%">'+icon('Plus',17)+'<span>'+name+'</span></button>').join(''):mode==='drawing'?roomDiagram:'<div class="inside">'+photo('dinein','Dining room at eye level',true)+'</div>')+'</div>'
}
function roomTabs(mode='room'){
 return [['drawing','Floor plan','Grid2x2'],['room','3D view','Box'],['inside','Walk inside','Footprints']].map(([id,t,i])=>keybtn('scene:'+id,t,'',i,'aria-pressed="'+(id===mode)+'"')).join('')
}
function landing(){
 title('')
 main.innerHTML='<section class="hero"><div class="shell heroLayout"><div class="intro"><div class="kicker">A home design sandbox</div><h1>Your floor plan.<br><em>Your playground.</em></h1><p>Upload a floor plan. Fully Furnished builds a 3D home you can decorate, walk through and play in, along with whoever else moves in.</p><div class="actions">'+a('how','See how it works','btn','House')+a('modes','Game modes','btn outline','Gamepad2')+'</div></div><div class="showcase"><div id="model">'+scene()+'</div><div class="seg heroSwitch" aria-label="Dining room view">'+roomTabs()+'</div></div></div></section>'+
 '<section class="split-section" id="farm"><div class="shell dual"><div class="introMini"><div class="kicker">The floor plan generator</div><h2>From drawing to <em>doorway.</em></h2><p>Watch the game build a two-story home from a pair of floor plans, then step inside and look around.</p>'+a('farmhouse','Watch the demo','btn','CirclePlay')+'</div><a class="teaser" href="#farmhouse" aria-label="Watch the Modern Farmhouse demo">'+photo('plan1','Farmhouse main floor')+photo('house','Modern Farmhouse exterior')+'<span>'+icon('ScanLine')+' Modern Farmhouse</span></a></div></section>'+
 '<section class="shell section"><div class="headrow"><div><div class="kicker">How it works</div><h2>A house with rules of <em>its own.</em></h2></div>'+a('how','See how it works','btn outline','House')+'</div>'+systemList()+'</section>'+
 tenants(a('living','Meet the tenants','btn'))+
 '<section class="dark section"><div class="shell"><div class="headrow"><div><div class="kicker">Game modes</div><h2>Any house, many games.</h2></div>'+a('modes','All game modes','btn pale','Gamepad2')+'</div><div class="featureModes">'+['moving-day','cat-proofing','nightwatch'].map(id=>gameCard(GAMES.find(g=>g.id===id))).join('')+'</div></section>'+
 '<section class="shell section"><div class="headrow"><div><div class="kicker">The showcase home</div><h2>Make it feel like <em>yours.</em></h2></div>'+a('studio','Explore Studio','btn outline','House')+'</div>'+tour()+'</section>'+
 '<section class="shell section divider">'+prototypeTeaser()+'</section>'+
 '<section class="shell section divider"><div class="headrow"><div><div class="kicker">The catalogue</div><h2>Find the right piece.</h2></div>'+a('catalogue','Browse catalogue','btn outline','Library')+'</div><div class="cards mini">'+['modern_arm_chair_01','it_kitchen_table_023','potted_plant_01','home_shelf'].map(id=>itemCard(refs['furniture/'+id])).join('')+'</div></section>'
}
const tourViews=[['lounge','Living room','Leather recliners, an oak floor and a long view through to the dining table.','Armchairs'],['dinein','Dining room','A trestle table, six spindle chairs and a spot for the cat.','Dining'],['showcase-kitchen','Kitchen','Timber cabinets wrap the corner beside the refrigerator.','Appliances'],['front','Front garden','Follow the driveway past the trees and up to the front steps.',''],['patio','Deck','Step outside the dining room and look over the garden.','']]
function tour(idx=0){
 let [file,name,desc,item]=tourViews[idx]
 return '<div class="tour">'+photo(file,name)+'<div class="tourlabel"><h3>'+name+'</h3><p>'+desc+'</p>'+(item?keybtn('group:'+item,'Browse '+(item==='Dining'?'dining tables':item.toLowerCase()),'btn pale','Plus'):'')+'</div><div class="tourkeys">'+ib('tour:'+(idx+4)%5,'ChevronLeft','Previous view')+ib('tour:'+(idx+1)%5,'ChevronRight','Next view')+'</div></div><div class="tourTabs">'+tourViews.map((t,i)=>keybtn('tour:'+i,t[1],i===idx?'active':'','','aria-pressed="'+(i===idx)+'"')).join('')+'</div>'
}
// One kitchen in all twelve styles, using the style photographs.
const kitchenPic=n=>artUrl(STYLES[n].pic)
const kitchenText=s=>'<div><h3>'+s.name+'</h3><p>'+s.tag+'</p></div>'+a('catalogue/'+s.key,'See the '+s.name+' style','btn outline','Palette')
function kitchens(n){
 const s=STYLES[n]
 return '<div class="kitchen" data-style="'+n+'"><div class="kitchenView"><img src="'+kitchenPic(n)+'" alt="The kitchen in '+s.name+' style"><img alt="" aria-hidden="true"><span class="status">'+s.name+'</span><div class="tourkeys">'+ib('kitchen:prev','ChevronLeft','Previous style')+ib('kitchen:next','ChevronRight','Next style')+'</div></div>'+
 '<div class="tourTabs" role="group" aria-label="Kitchen style">'+STYLES.map((x,i)=>keybtn('kitchen:'+i,x.name,i===n?'active':'','','aria-pressed="'+(i===n)+'"')).join('')+'</div><div class="kitchenText" aria-live="polite">'+kitchenText(s)+'</div></div>'
}
async function showKitchen(val){
 const box=$('.kitchen'),was=+box.dataset.style,n=val==='prev'?(was+STYLES.length-1)%STYLES.length:val==='next'?(was+1)%STYLES.length:+val,s=STYLES[n]
 if(n===was)return
 box.dataset.style=n
 $$('.tourTabs button',box).forEach((b,i)=>{b.classList.toggle('active',i===n);b.setAttribute('aria-pressed',i===n)})
 $('.status',box).textContent=s.name;$('.kitchenText',box).innerHTML=kitchenText(s)
 // Load the new picture underneath, then fade the old one away.
 const [front,back]=$$('.kitchenView img',box)
 back.src=kitchenPic(n)
 try{await back.decode()}catch{}
 if(+box.dataset.style!==n||!box.isConnected)return
 back.alt='The kitchen in '+s.name+' style';back.removeAttribute('aria-hidden')
 front.alt='';front.setAttribute('aria-hidden','true');front.before(back)
}
function loadKitchens(){
 const eye=new IntersectionObserver(([x])=>{if(x.isIntersecting){eye.disconnect();STYLES.forEach((_,i)=>{new Image().src=kitchenPic(i)})}},{rootMargin:'300px'})
 eye.observe($('.kitchen'))
 stopViewer=()=>eye.disconnect()
}
function studio(){
 title('Design Studio')
 main.innerHTML='<div class="shell page">'+heading('Design Studio','Make yourself at home.','Build from a plan, adjust the layout and fill the rooms with pieces that mean something to you.')+
 '<div class="leadfeature">'+photo('main','Cutaway of the showcase home',true)+'<div><div class="kicker">Start with a floor plan</div><h2>See what the game builds.</h2><p>Start from a blank layout, a starter house or a local blueprint. Follow the Modern Farmhouse through import before trying the tools yourself.</p>'+a('farmhouse','Watch the demo','btn','CirclePlay')+'</div></div>'+
 '<section class="section">'+blockTitle('One kitchen, twelve styles','The same room, finished twelve ways. Pick a style to see the cabinets, counters, tile and floor change.')+kitchens(3)+'</section>'+
 (GUIDE_LIVE?'<section class="divider section">'+blockTitle('Choose a project')+'<div class="guidegrid">'+['rooms','finish','furniture','kitchens','automatic','outside'].map(id=>guideCard(GUIDES.find(g=>g.id===id))).join('')+'</div></section>':'')+
 '<div class="leadfeature"><div><div class="kicker">The original site</div><h2>A change of season.</h2><p>Look at the same grounds in two seasons. The garden changes while your design stays put.</p><div class="seg">'+keybtn('season:spring','Spring','','TreeDeciduous','aria-pressed="true"')+keybtn('season:winter','Winter','','TreePine','aria-pressed="false"')+'</div></div><img id="season" src="art/spring.webp" alt="Grounds in spring"></div>'+
 '<section class="section">'+prototypeTeaser()+'</section></div>'
 loadKitchens()
}
const settings={
 'nightwatch':'nw-hero','prop-hunt':'dining','moving-day':'approach','cat-proofing':'dinein','floor-is-lava':'living','burgle':'cinema','lights-out':'bedroom','tiny-tenants':'lounge','home-alone-together':'main','interior-design-showdown':'walk','security-deposit':'joinery','midnight-snack':'showcase-kitchen'
}
function modeArt(g,fast=false){
 return '<div class="setting '+g.id+'">'+photo(settings[g.id],g.id==='nightwatch'?'Nightwatch in the dining room':'In-game setting for '+g.name,fast)+'</div>'
}
const modeFacts=g=>{const [level,parts,event]=MODE_HOUSE[g.id];return '<dl class="modeFacts"><div><dt>Danger</dt><dd>'+DANGER[level].join('. ')+'</dd></div><div><dt>What matters</dt><dd>'+parts+'</dd></div><div><dt>The house’s turn</dt><dd>'+event+'</dd></div></dl>'}
function gameCard(g){
 return '<a class="gamecard" href="#modes/'+g.id+'"><div class="gamepic">'+modeArt(g)+'</div><h3>'+g.name+'</h3><p>'+g.lead+'</p><small>'+g.type+' · '+(g.id==='nightwatch'?'Prototype':'To come')+'</small></a>'
}
// The ideas share one list: choosing a name shows its picture and rules. Nightwatch, the only one with a prototype, follows them.
const wideList=matchMedia('(min-width:901px)')
function modes(g){
 title(g?g.name:'Game modes')
 if(g?.id==='nightwatch'){nightwatch(g);return}
 const [night,...ideas]=GAMES
 main.innerHTML='<div class="shell page modesPage"><div class="pagehead"><h1>Game modes</h1><p class="lede">Your house can be cozy on Tuesday and overrun by Friday. Every mode is designed to be played in any house, including the floor plans you import.</p></div>'+
 '<section class="ideas" id="ideas"><div class="subhead"><h2>On the drawing board</h2><p>Ideas for modes to come. Rules may change.</p></div><div class="ideaList">'+
 ideas.map(x=>'<h3><button type="button" data-action="idea:'+x.id+'" aria-controls="idea-'+x.id+'" aria-expanded="false"><span>'+x.name+'</span><small>'+x.type+'</small></button></h3>'+
  '<div class="idea" id="idea-'+x.id+'">'+modeArt(x)+'<p class="ideaLead">'+x.lead+'</p><p>'+x.intro+'</p><p>'+x.detail+'</p><p class="ideaGoal"><strong>The goal</strong>'+x.goal+'</p>'+modeFacts(x)+'</div>').join('')+'</div></section>'+
 '<section class="playable"><div class="subhead"><h2>The first one we’re testing</h2></div>'+
 '<section class="nightCard">'+clip('dark','A zombie knocking out two lamps in the living room')+'<div><div class="kicker">Prototype</div><h2>'+night.name+'</h2><p>'+night.lead+'</p>'+a('modes/nightwatch','See Nightwatch','btn','Moon')+'</div></section>'+'</section>'+
 '<section class="crossing"><div>'+state('later')+'<h2 style="margin-top:16px">When a game begins, the house crosses over</h2><p>On an ordinary day the worst you’ll get is a tripped switch or a dripping tap. Start a game and the lights dip, the clocks all strike at once, and you’re standing inside a stranger version of home.</p><p>When it ends, it’s morning. The damage is gone. The tenants remember everything.</p>'+a('living','Meet the tenants','btn outline','Eye').replace('class="btn outline"','class="btn outline" style="margin-top:28px"')+'</div><dl class="levels">'+Object.entries(DANGER).map(([id,[name,line]])=>'<div><dt>'+name+'</dt><dd>'+line+'<small>'+GAMES.filter(x=>MODE_HOUSE[x.id][0]===id).map(x=>x.name).join(', ')+'</small></dd></div>').join('')+'</dl></section></div>'
 showIdea(g||(wideList.matches?ideas[0]:null))
 const stopClips=watchClips(),fill=()=>{if(wideList.matches&&!$('.idea.open'))showIdea(ideas[0])}
 wideList.addEventListener('change',fill)
 stopViewer=()=>{stopClips();wideList.removeEventListener('change',fill)}
}
function showIdea(g){
 $$('.ideaList button').forEach(b=>{
  const on=b.dataset.action==='idea:'+g?.id
  b.setAttribute('aria-expanded',on);$('#idea-'+b.dataset.action.slice(5)).classList.toggle('open',on)
 })
}
function pickIdea(id,button){
 // On a phone the list folds, so a second tap closes the open idea.
 const close=!wideList.matches&&button.getAttribute('aria-expanded')==='true',g=close?null:GAMES.find(x=>x.id===id)
 showIdea(g);title(g?g.name:'Game modes')
 history.replaceState(history.state,'','#modes'+(g?'/'+id:''))
 if(button.getBoundingClientRect().top<0)button.scrollIntoView({block:'start'})
}
const field=x=>x.id.split('.')[0]
const most=(s,k)=>DB.finishes.filter(x=>field(x)===k&&x.affinity?.[s.n]===3)
const finIcon={'Roof':'House','Windows':'Grid2x2','Exterior walls':'Building2','Exterior doors':'DoorClosed','Outdoor living':'TreePine','Interior doors':'DoorOpen','Flooring':'Grid3x3','Lighting':'LampFloor','Kitchen':'CookingPot','Bathroom':'House','Walls and ceilings':'PaintRoller','Trim and built-ins':'Warehouse','Stairs':'Layers3'}
function motif(x){
 const drawing=finishIllustration(x)
 if(drawing)return drawing
 let k=field(x),h=[...x.id].reduce((n,c)=>(n*17+c.charCodeAt(0))%2381,1),d=h%7,wood=['#be8f5f','#875d3b','#ccb99c','#8c704d','#ceaa7d','#6f6348','#a27c60'][d]
 if(x.surf&&x.surf[0]!=='sheen'&&x.surf[0]!=='pattern'){
  let [kind,tex,color]=x.surf
  const background=tex?'background-image:url(art/texture/'+tex+'.webp);':''
  return '<div class="sample '+kind+'" style="background-color:#'+color+';'+background+'"><i></i></div>'
 }
 let art='',line=(x,y,a,b)=>'<path d="M'+x+' '+y+'L'+a+' '+b+'"/>',rect=(x,y,w,h,c='#f8f6ee')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
 if(/roof|dormer|eave/.test(k)){
  let style=x.id.split('.')[1],peak=k==='roof-pitch'?(style.startsWith('flat')?56:style.startsWith('low')?46:style.startsWith('medium')?33:style.startsWith('steep')?21:8):23
  art=rect(34,61,112,39,'#fbf9ee')+rect(46,72,20,28,wood)+rect(98,71,32,18,'#c6dadb')+line(114,71,114,89)
  let form=/flat/.test(x.id)?'M22 60V51H158V60Z':/gambrel|mansard/.test(x.id)?'M22 60L40 30 90 19 140 30 158 60Z':/shed/.test(x.id)?'M22 60L158 24V60Z':/butterfly/.test(x.id)?'M22 60V29L90 51 158 29V60Z':/hip/.test(x.id)?'M21 60L57 25 123 25 159 60Z':'M20 60L90 '+peak+' 160 60Z'
  form=({'jerkinhead':'M20 60L73 34 90 22 107 34 160 60Z','dutch-gable':'M20 60L55 35 77 35 90 20 103 35 125 35 160 60Z','saltbox':'M20 60L123 19 160 60Z','mansard':'M20 60L32 28 148 28 160 60Z','turret-accent':'M20 60L40 29 64 29 64 41 118 41 138 12 160 60Z','a-frame':'M30 100L90 10 150 100 139 100 90 27 41 100Z'})[style]||form
  art+='<path d="'+form+'" fill="#537164"/>'
  if(style==='jerkinhead')art+=line(73,34,107,34)
  if(style==='pyramid')art+=line(90,peak,88,60)
  if(style==='hip')art+=line(57,25,21,60)+line(123,25,159,60)
  if((k==='dormers'&&style!=='none')||/^cross-/.test(style))art+='<path d="M75 60V43L90 31 105 43V60Z" fill="#f8f4e6"/>'+rect(84,43,12,16,'#bed7d7')
 }else if(/door|garage|opening|window|shutter|grille|entry-arrangement|casing/.test(k)){
  let win=/window|shutter|grille/.test(k),wide=win||/garage|pair|double|patio/.test(x.id),w=wide?108:52,r=90-w/2
  art=rect(r-4,15,w+8,90,wood)+rect(r,19,w,82,win?'#c8dbd8':'#e4d5b9')
  let cols=/single|slab|flush|fixed/.test(x.id)?1:/double|pair|four|six|french/.test(x.id)?2:wide?3:1,n=/six/.test(x.id)?3:/four|double-hung|two/.test(x.id)?2:win?2:1
  for(let i=0;i<n;i++)for(let j=0;j<cols;j++)art+=rect(r+3+j*w/cols,22+i*82/n,w/cols-6,82/n-6,win?'#ddeae7':wood)
  if(!win)art+='<circle cx="'+(r+w-9)+'" cy="62" r="2.5" fill="#ecc275"/>'
 }else if(/stair|interior-railing|tread/.test(k)){
  for(let i=0;i<6;i++)art+=rect(35+18*i,89-11*i,18,13+11*i,wood)+line(44+18*i,89-11*i,44+18*i,64-11*i)
  art+=line(41,66,137,7)
 }else if(/layout|shape|direction|floor-pattern/.test(k)){
  if(k==='kitchen-layout'){
   art=rect(29,22,122,21,wood)
   if(!/straight/.test(x.id))art+=rect(29,43,21,55,wood)
   if(/u-shape|auto/.test(x.id))art+=rect(130,43,21,55,wood)
   art+=rect(81,25,24,14,'#e3ece6')
  }else{
   for(let i=0;i<4;i++)for(let j=0;j<6;j++)art+=rect(30+j*20,20+i*20,20,20,(i+j)%2===0?wood:'#e3d8c8')
   art='<g transform="rotate('+(/diagonal|45|chevron|herring/.test(x.id)?-22:0)+' 90 60)">'+art+'</g>'
  }
 }else return '<div class="swatchIcon">'+icon(finIcon[x.area]||'Palette',54)+'</div>'
 return '<svg class="motif" viewBox="0 0 180 120" fill="none" stroke="#374e41" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">'+art+'</svg>'
}
function itemArt(x){
 if(x.type==='furniture')return photo('piece/'+x.id,x.name)
 if(x.type==='styles')return photo(x.pic,x.name+' kitchen').replace('<img ','<img class="kitchenStyle" ')
 return x.photo?photo('details/'+x.id,x.name).replace('<img ','<img class="cleanDetail" '):motif(x)
}
function star(x){return ib('star','Heart',(saved.has(x.key)?'Remove from saved':'Save item'),'heart', 'data-key="'+x.key+'" aria-pressed="'+saved.has(x.key)+'"')}
function compareButton(x){const on=compare.includes(x.key);return keybtn('compare',on?'Comparing':'Compare','choice'+(on?' selected':''),on?'Check':'Columns2','data-key="'+x.key+'" aria-pressed="'+on+'"')}
const cardSize=x=>x.size.map(n=>Math.round(n*(metric?2.54:1))).join(' × ')+(metric?' cm':' in')
function compareIcon(x){const on=compare.includes(x.key);return ib('compare',on?'Check':'Columns2',on?'Remove from comparison':'Compare','cmp'+(on?' selected':''),'data-key="'+x.key+'" aria-pressed="'+on+'"')}
// These choices can be picked and saved in the game, but the house doesn't change yet. Take a group out of the list once it works.
const TO_COME={'Roof shape':'roof','Roof pitch':'roof','Stair layout':'stairs','Stair construction':'stairs','Interior railing':'stairs','Tread finish':'stairs'}
const toCome=x=>x.type==='finishes'&&TO_COME[x.group]
function itemCard(x){
 const caption=x.type==='furniture'?cardSize(x):x.type==='finishes'?x.group+(toCome(x)?' · To come':''):x.tag
 return '<article class="card"><a class="openItem" href="#catalogue/'+x.key+'"><div class="artbox">'+itemArt(x)+'</div><div class="info"><h3>'+escapeText(x.name)+'</h3><span>'+escapeText(caption)+'</span></div></a><div class="cardTools">'+star(x)+compareIcon(x)+'</div></article>'
}
function measurement(){return '<div class="seg unit">'+['in','cm'].map((t,i)=>keybtn('unit:'+t,t,'','','aria-pressed="'+(metric===!!i)+'"')).join('')+'</div>'}
function attributes(x){
 let lines=[]
 if(x.type==='furniture')lines=[['Category',groupName(x)],['Width × depth × height',size(x)],['Weight at original size',weight(x)],['Handling',useName[x.move]],['Nightwatch',x.action],['Material family',x.family]]
 else if(x.type==='finishes'){
  lines=[['Area',x.area],['Selection',x.group]]
  if(x.surf){
   let [kind,tex,tint,rough,w,l,d]=x.surf
   lines.push(['Surface',kind],['Color','#'+tint],['Roughness',rough+'%'])
   if((w>0&&l>0)&&!['tint','sheen'].includes(kind))lines.push(['Repeat',dims(w)+' × '+dims(l)])
   if(field(x)==='roof-covering'&&d>0)lines.push(['Minimum game pitch',d+' in 12'])
  }
  if(x.affinity)lines.push(['Strongest matches',STYLES.filter(y=>x.affinity[y.n]===Math.max(...x.affinity)).map(y=>y.name).join(', ')||'No preference'])
  else lines.push(['Source','Additional Studio detail'])
 }else for(let key of ['roof-shape','siding-material','main-flooring','cabinet-door','cabinet-finish','backsplash','countertop','main-ceiling-fixture']){
  let picks=most(x,key)
  lines.push([DB.finishes.find(v=>field(v)===key).group,picks.length?picks.map(v=>v.name).join(', '):'No signature choice'])
 }
 return lines
}
// The page already shows the category above the name.
const details=x=>'<dl>'+attributes(x).filter(([k])=>!['Category','Selection'].includes(k)).map(([k,v])=>'<div><dt>'+escapeText(k)+'</dt><dd>'+escapeText(v)+'</dd></div>').join('')+'</dl>'
function detailPage(x){
 title(x.name)
 let guide=x.type==='furniture'?'furniture':x.type==='styles'?'automatic':({Kitchen:'kitchens',Flooring:'floors',Bathroom:'bathrooms',Lighting:'ceilings','Walls and ceilings':field(x).startsWith('ceiling')?'ceilings':'walls','Trim and built-ins':'built-ins','Interior doors':'built-ins',Windows:'built-ins','Exterior doors':'built-ins',Roof:'exterior','Exterior walls':'exterior','Outdoor living':'porches',Stairs:'levels'})[x.area]||'finish'
 let related=x.type==='styles'?DB.finishes.filter(v=>v.affinity?.[x.n]===3&&(v.photo||v.surf)):inv[x.type].filter(v=>v.id!==x.id&&v.group===x.group)
 if(x.type==='styles')related=[...new Map(related.map(v=>[v.group,v])).values()]
 const isStyle=x.type==='styles'
 let origin=history.state?.from||''
 const fromArea=x.type==='finishes'&&origin===areaLink(x.area)
 let before=fromArea||/^(catalogue|saved)(\/[^/]+)?$/.test(origin)?origin:'catalogue/'+x.type
 main.innerHTML='<div class="shell page">'+crumbs([['home','Home'],...(fromArea?[['catalogue/finishes','Finishes'],[before,x.area]]:[[before,before.startsWith('saved')?'Saved':tabs[x.type]]]),['',x.name]])+
 '<div class="product"><div class="artbox">'+itemArt(x)+star(x)+'</div><div><div class="kicker">'+escapeText(groupName(x)||'Architectural style')+'</div><h1>'+escapeText(x.name)+'</h1>'+
 (isStyle?'<p>'+x.desc+'</p>':'')+'<div class="actions">'+compareButton(x)+(isStyle?keybtn('browseStyle:'+x.n,'Matching finishes','btn','Palette'):measurement())+'</div>'+details(x)+
 '<p class="note">'+(isStyle?'The kitchen shows one in-game combination. Signature choices reflect the game’s style scores.':x.type==='furniture'?'Dimensions and handling are estimates at the original size. Placement can affect reach.':toCome(x)?'To come. You can choose this in the game, but it doesn’t change the house yet. For now, the floor plan decides the '+toCome(x)+'.':'Samples illustrate catalogue choices. Visibility and automatic placement depend on the room, clearance and property type.')+'</p>'+(GUIDE_LIVE?a('guide/'+guide,'Read the guide','plainlink','BookOpen'):'')+'</div></div>'+
 (related.length?'<section class="section">'+blockTitle(isStyle?'Explore this palette':'You may also like')+'<div class="cards mini">'+related.slice(0,4).map(itemCard).join('')+'</div></section>':'')+'</div>'
}
const filterState={q:'',category:'',kind:'',use:'',style:'',sort:'',page:1}
let filter={...filterState},catalogType='furniture',saving=false,lastList='',lastScroll=0
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
const matches=(text,query)=>norm(query).split(' ').every(word=>norm(text).includes(word))
const lookup=x=>[x.name,x.group,groupName(x),x.material,x.area,x.family,x.tag,x.action,useName[x.move]].join(' ')
const unique=(items,key)=>[...new Set(items.map(key).filter(Boolean))].sort()
function options(label,id,arr,defaultLabel){
 return '<label class="select">'+(label?'<span>'+label+'</span>':'')+'<select aria-label="'+(label||defaultLabel)+'" data-filter="'+id+'"><option value="">'+defaultLabel+'</option>'+arr.map(t=>{
 let [val,text]=Array.isArray(t)?t:[t,t]
 return '<option value="'+escapeText(val)+'" '+(filter[id]===String(val)?'selected':'')+'>'+escapeText(text)+'</option>'
 }).join('')+'</select>'+icon('ChevronDown',16)+'</label>'
}
// The side list: furniture categories, or finish areas grouped by inside and outside.
const sideRow=(on,action,name,n)=>'<li>'+(action.startsWith('#')?'<a href="'+action+'"':'<button type="button" data-action="'+escapeText(action)+'"')+(on?' aria-current="true"':'')+'><span>'+escapeText(name)+'</span><small>'+n+'</small>'+(action.startsWith('#')?'</a>':'</button>')+'</li>'
function sideList(){
 if(catalogType==='furniture')return '<ul>'+sideRow(!filter.category,'cat:','All furniture',DB.items.length)+unique(DB.items,groupName).map(c=>sideRow(filter.category===c,'cat:'+c,c,DB.items.filter(x=>x.group===c).length)).join('')+'</ul>'
 return '<ul>'+sideRow(false,'#catalogue/finishes','All finishes',DB.finishes.length)+'</ul>'+['Interiors','Exteriors'].map(s=>'<h2>'+s+'</h2><ul>'+FINISH_AREAS.filter(x=>x.section===s).map(x=>sideRow(filter.category===x.name,'#'+areaLink(x.name),x.name,DB.finishes.filter(f=>f.area===x.name).length)).join('')+'</ul>').join('')
}
// On a phone the search field stays folded behind this button until it is needed.
const searchBox=label=>ib('openSearch','Search',label,'searchKey','aria-expanded="'+!!filter.q+'"')+'<label class="searchInput">'+icon('Search',18)+'<input type="search" id="catalogSearch" placeholder="'+escapeText(label)+'" aria-label="'+escapeText(label)+'" value="'+escapeText(filter.q)+'"></label>'
function catalogue(type='furniture',keep=false,fav=false,style,area){
 if(!Object.hasOwn(inv,type))type='furniture'
 catalogType=type;saving=fav
 if(!keep)filter={...filterState}
 if(style!==undefined)filter.style=String(style)
 if(type==='finishes'&&!fav)filter.category=area?.name||''
 const name=fav?'Saved':'Catalogue',finish=type==='finishes'
 title(finish&&!fav?filter.category||'Finishes':name)
 const tabsMarkup='<nav class="catalogTabs" aria-label="'+name+'">'+Object.keys(inv).map(t=>a((fav?'saved/':'catalogue/')+t,tabs[t]+(fav?'<span>'+inv[t].filter(x=>saved.has(x.key)).length+'</span>':''),type===t?'active':'')).join('')+'</nav>'
 const side=!fav&&type!=='styles'
 const tools=type==='styles'?'':'<div class="listTools">'+(finish?finishTools():searchBox('Search furniture')+(side?'<div class="narrowOnly">'+options('','category',unique(DB.items,groupName),'All furniture')+'</div>':'')+'<div class="sortPick">'+icon('ArrowUpDown')+options('','sort',[['alpha','Name A–Z'],['reverse','Name Z–A'],['light','Lightest first'],['width','Narrowest first']],'Sort')+'</div>'+measurement())+'</div>'
 main.innerHTML='<div class="shell page listing'+(side?' withSide':'')+(filter.q?' searchOpen':'')+'"><div class="listHead"><h1>'+name+'</h1>'+tabsMarkup+'</div><div class="listBody">'+(side?'<nav class="sideList" aria-label="Categories"></nav>':'')+
 '<div class="listMain"><div class="listBar"><div><h2 id="listTitle"></h2><div id="resultsCount" role="status"></div></div>'+tools+'</div><div id="resultList" class="cards '+(type==='styles'?'styleGrid':'')+'"></div><div class="pagination"></div></div></div></div>'
 const search=$('#catalogSearch')
 if(search)search.oninput=e=>{filter.q=e.target.value;filter.page=1;results()}
 $('.listing').onchange=e=>{
  const id=e.target.dataset.filter;if(!id)return
  if(id==='category'&&finish&&!saving){go(e.target.value?areaLink(e.target.value):'catalogue/finishes');return}
  filter[id]=e.target.value;if(id==='category')filter.kind='';filter.page=1;results()
 }
 results()
}
// The unfiltered list takes one piece from each category in turn, so the first page shows a bit of everything.
let mixedList
function mixed(){
 if(mixedList)return mixedList
 const picks=['mid_century_lounge_chair','sofa_02','potted_plant_02','it_shelf_056','ceramic_vase_01','home_queen','bar_chair_round_01','bronze_whale_statue'].map(id=>refs['furniture/'+id])
 const groups=new Map();for(const x of DB.items)if(!picks.includes(x))groups.set(x.group,[...(groups.get(x.group)||[]),x])
 const rest=[],rows=[...groups.values()]
 for(let i=0;rest.length<DB.items.length-picks.length;i++)for(const r of rows)if(r[i])rest.push(r[i])
 return mixedList=picks.concat(rest)
}
function results(){
 const plain=catalogType==='furniture'&&!saving&&!filter.category&&!filter.sort&&!filter.q.trim()
 let data=(plain?mixed():inv[catalogType]).filter(x=>(!saving||saved.has(x.key))&&(!filter.q||matches(lookup(x),filter.q)))
 if(filter.category)data=data.filter(x=>catalogType==='finishes'?x.area===filter.category:groupName(x)===filter.category)
 const side=$('.sideList');if(side)side.innerHTML=sideList()
 if(catalogType==='finishes'){finishResults(data);return}
 if(filter.sort)data.sort((x,y)=>filter.sort==='alpha'?x.name.localeCompare(y.name):filter.sort==='reverse'?y.name.localeCompare(x.name):filter.sort==='light'?x.kg-y.kg:x.size[0]-y.size[0])
 const n=data.length,chunk=24,count=Math.ceil(n/chunk)
 filter.page=Math.min(Math.max(1,count),filter.page)
 const start=(filter.page-1)*chunk,list=data.slice(start,start+chunk)
 $('#listTitle').textContent=catalogType==='styles'?(saving?'':'Twelve looks for the same kitchen'):filter.category||(saving?'':'All furniture')
 $('#resultsCount').textContent=catalogType==='styles'||saving&&!n?'':n+(n===1?' piece':' pieces')+(filter.q.trim()?' for “'+filter.q.trim()+'”':'')
 const pick=$('[data-filter="category"]');if(pick)pick.value=filter.category
 $('#resultList').innerHTML=n?list.map(itemCard).join(''):'<div class="empty">'+icon(saving?'Heart':'Search',34)+'<h3>'+(saving?'Nothing saved here yet':'No matches')+'</h3><p>'+(saving?'Use the heart on any piece to keep it on this device.':'Try another word or a different category.')+'</p>'+(saving?a('catalogue/'+catalogType,'Browse '+tabs[catalogType].toLowerCase(),'btn'):keybtn('clear','Show everything','btn'))+'</div>'
 let indices=[1,filter.page-1,filter.page,filter.page+1,count].filter((x,i,ar)=>x>=1&&x<=count&&ar.indexOf(x)===i).sort((a,b)=>a-b)
 $('.pagination').innerHTML=count<=1?'':ib('page:'+(filter.page-1),'ChevronLeft','Previous page','',filter.page===1?'disabled':'')+
  indices.map((v,i)=>(i&&v-indices[i-1]>1?'<span>…</span>':'')+keybtn('page:'+v,v,'iconbtn','','aria-label="Page '+v+'" '+(v===filter.page?'aria-current="page"':''))).join('')+ib('page:'+(filter.page+1),'ChevronRight','Next page','',filter.page===count?'disabled':'')
 history.replaceState({...history.state,filter:{...filter},type:catalogType},'')
}
const toListTop=()=>{if($('.listBody').getBoundingClientRect().top<0)$('.listBody').scrollIntoView({block:'start'})}
function compareBar(){
 let bar=$('#compareBar')
 document.body.classList.toggle('comparing',!!compare.length)
 if(!compare.length){bar.innerHTML='';return}
 bar.innerHTML='<div class="shell"><div class="pickList">'+compare.map(k=>'<div class="pick">'+itemArt(refs[k])+'<span>'+escapeText(refs[k].name)+'</span>'+ib('remove:'+k,'X','Remove item')+'</div>').join('')+'</div><div class="row">'+(compare.length===1?keybtn('choose','Choose second','btn pale'):keybtn('seeCompare','Compare pair','btn pale','Columns2'))+ib('clearCompare','X','Clear comparison')+'</div></div>'
}
function compareView(){
 const pair=compare.map(k=>refs[k]),isStyle=pair[0].type==='styles'
 const lines=pair.map(x=>new Map(attributes(x)))
 const keys=Array.from(new Set(lines.flatMap(l=>[...l.keys()])))
 let select=isStyle?'<div class="comparePair">'+pair.map((x,i)=>'<label class="select"><select data-side="'+i+'" aria-label="Style '+(i+1)+'">'+STYLES.map(s=>'<option value="'+s.n+'" '+(x===s?'selected':'')+' '+(pair[1-i]===s?'disabled':'')+'>'+s.name+'</option>').join('')+'</select>'+icon('ChevronDown',16)+'</label>').join('')+'</div>':''
 popup('Compare '+(isStyle?'architectural styles':tabs[pair[0].type].toLowerCase()),(isStyle?'<p>Same kitchen, same camera. Change either style to compare the results.</p>':'')+select+
  '<div class="comparePair">'+pair.map(x=>'<div><div class="artbox">'+itemArt(x)+'</div><h3>'+escapeText(x.name)+'</h3></div>').join('')+'</div>'+
  keys.map(k=>'<div class="compareRow"><small>'+escapeText(k)+'</small><div class="comparePair">'+lines.map(t=>'<div>'+escapeText(t.get(k)||'—')+'</div>').join('')+'</div></div>').join('')+keybtn('finishCompare','Finish comparing','btn'),'wide')
 $$('select[data-side]',dialog).forEach(el=>el.onchange=()=>{compare[el.dataset.side]=STYLES[+el.value].key;compareBar();compareView()})
}
function guideCard(x){
 return a('guide/'+x.id,'<div class="category">'+icon(x.icon,20)+x.category+'</div><h3>'+x.name+'</h3><p>'+x.lead+'</p>','guidecard')
}
const guideOrder=['Getting started','Building','Decorating','Playing','Reference']
const stepText=t=>{const [h,...rest]=t.split('|');return rest.length?'<span><strong>'+h+'</strong> '+rest.join('|')+'</span>':'<span>'+t+'</span>'}
const guideTable=t=>t?'<div class="tableWrap"><table><thead><tr>'+t.head.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+t.rows.map(r=>'<tr>'+r.map((c,i)=>i?'<td>'+c+'</td>':'<th scope="row">'+c+'</th>').join('')+'</tr>').join('')+'</tbody></table></div>':''
const guideText=q=>[q.name,q.lead,q.steps.join(' '),q.deep,q.category,q.table?.rows.flat().join(' '),q.notes?.flat().join(' '),q.id==='fixes'?FIXES.flatMap(([,rows])=>rows.flat()).join(' '):''].join(' ')
function guideList(q){
 const found=GUIDES.filter(g=>!q||matches(guideText(g),q))
 if(!found.length)return '<p>No matching topics. Try a different term.</p>'
 if(q)return '<div class="guidegrid">'+found.map(guideCard).join('')+'</div>'
 return guideOrder.map(c=>'<section class="guideGroup"><h2>'+c+'</h2><div class="guidegrid">'+found.filter(g=>g.category===c&&g.id!=='generator').map(guideCard).join('')+'</div></section>').join('')
}
function guide(g){
 title(g?.name||'Field guide')
 if(!g){
  main.innerHTML='<div class="shell page">'+heading('Player handbook','Field guide','Pick a task for a quick walkthrough. Open “How it works” for the details behind it.')+
   '<a class="guideFeature" href="#guide/generator"><div><div class="category">'+icon('Layers3',20)+'Start here</div><h2>From drawing to house</h2><p>Follow one floor plan as the game finds the walls, names the rooms and puts on the roof.</p><span class="btn">'+icon('BookOpen')+'See the walkthrough</span></div><div class="teaser">'+photo('plan1','')+photo('house','')+'</div></a>'+
   '<div class="filters"><label class="searchInput">'+icon('Search')+'<input id="topic" type="search" placeholder="Find a topic or control" aria-label="Search guides"></label></div><div id="guideList">'+guideList('')+'</div></div>'
  $('#topic').oninput=e=>{$('#guideList').innerHTML=guideList(e.target.value.trim())}
  return
 }
 if(g.id==='generator'){walkthrough(g);return}
 if(g.id==='fixes'){fixes(g);return}
 let more=GUIDES.filter(q=>q.category===g.category&&q.id!==g.id&&q.id!=='generator'),at=GUIDES.filter(q=>q.category===g.category&&q.id!=='generator').indexOf(g)
 more=[...more.slice(at),...more.slice(0,at)].slice(0,3)
 const old=['import','levels','rooms','automatic','finish'].includes(g.id)
 main.innerHTML='<div class="shell page">'+crumbs([['home','Home'],['guide','Field guide'],['',g.name]])+heading(g.category,g.name,g.lead)+
 '<div class="reading"><article><ol class="directions">'+g.steps.map(t=>'<li>'+stepText(t)+'</li>').join('')+'</ol><details><summary>How it works '+icon('Plus')+'</summary><p>'+g.deep+'</p></details><div class="actions flat">'+a(g.target,({'farmhouse':'Watch the floor plan demo','studio':'Visit Studio','modes/nightwatch':'Explore Nightwatch','guide/generator':'See the full walkthrough'})[g.target]||'Explore the catalogue','btn','BookOpen')+(g.more?a(g.more[0],g.more[1],'btn outline','Moon'):'')+'</div></article><button type="button" class="illustration '+(old?'uiReference':'')+'" data-action="zoom:'+g.pic+'" data-title="'+escapeText(g.name)+'" aria-label="Enlarge picture">'+photo(g.pic,g.name,true)+'<span class="zoomHint">'+icon('Maximize2',16)+'</span></button></div>'+
 (g.id==='survival'?'<section class="guideExtra"><h2>Controls</h2>'+keyTable()+'</section>':'')+
 (g.table||g.notes?'<section class="guideExtra">'+guideTable(g.table)+(g.notes?'<div class="noteGrid">'+g.notes.map(([h,t])=>'<div><h3>'+h+'</h3><p>'+t+'</p></div>').join('')+'</div>':'')+'</section>':'')+lesson(g.id)+
 (more.length?'<div class="section divider">'+blockTitle('Related topics')+'<div class="guidegrid">'+more.map(guideCard).join('')+'</div></div>':'')+'</div>'
}
function fixes(g){
 const draw=q=>FIXES.map(([name,rows])=>{const hit=rows.filter(r=>!q||matches(r.join(' ')+' '+name,q));return hit.length?'<section class="fixGroup"><h2>'+name+'</h2>'+hit.map(([s,c,to])=>'<div class="fix"><h3>'+s+'</h3><p>'+c+'</p>'+a('guide/'+to,guideById(to).name,'plainlink','ChevronRight')+'</div>').join('')+'</section>':''}).join('')||'<p>No matching problems. Try a word such as door, stairs or paste.</p>'
 main.innerHTML='<div class="shell page">'+crumbs([['home','Home'],['guide','Field guide'],['',g.name]])+heading(g.category,g.name,g.lead)+'<div class="filters"><label class="searchInput">'+icon('Search')+'<input id="fixSearch" type="search" placeholder="Describe what you see" aria-label="Search problems"></label></div><div id="fixList">'+draw('')+'</div><p class="endnote">If your last change caused the problem, try Undo first.</p></div>'
 $('#fixSearch').oninput=e=>{$('#fixList').innerHTML=draw(e.target.value.trim())}
}
// Score the locked finishes against all twelve styles, using the same ratings and weights as the catalogue.
const LOCKS=['cabinet-door.shaker','cabinet-finish.navy-or-green-paint','kitchen-sink.farmhouse-apron-front','cabinet-door.slab','cabinet-finish.walnut-or-teak','countertop.butcher-block','backsplash.subway-tile','backsplash.arts-and-crafts-tile','range-hood.copper-or-hammered-metal']
let locked=new Set(LOCKS.slice(0,3))
function lockDemo(){
 const picks=LOCKS.map(id=>refs['finishes/'+id]),on=picks.filter(x=>locked.has(x.id)),total=on.reduce((n,x)=>n+3*x.weight,0)
 const ranks=STYLES.map(s=>({name:s.name,score:on.reduce((n,x)=>n+x.affinity[s.n]*x.weight,0)})).sort((x,y)=>y.score-x.score).slice(0,4)
 return '<div class="lockPicks">'+picks.map(x=>'<button type="button" data-action="lock:'+x.id+'" aria-pressed="'+locked.has(x.id)+'">'+icon(locked.has(x.id)?'Lock':'LockOpen',16)+escapeText(x.name)+'<small>'+x.group+'</small></button>').join('')+'</div><div class="lockScores" role="status">'+(on.length<2?'<p>Lock at least two finishes to see a match.</p>':ranks.map(r=>{const pct=Math.round(r.score/total*100);return '<div><span>'+r.name+'</span><i><b style="width:'+pct+'%"></b></i><em>'+pct+'%</em></div>'}).join(''))+'</div>'
}
function lesson(id){
 let out=''
 if(id==='automatic')out='<h3>What do your locks suggest?</h3><p>Lock a few kitchen finishes and see which styles they fit best. These are the game’s own ratings.</p><div id="lockDemo">'+lockDemo()+'</div>'
 if(id==='floors')out='<h3>Try a surface layout</h3><div class="patternDemo" id="pattern"></div><div class="seg">'+['Boards','Tile','Checkerboard'].map((t,i)=>keybtn('pattern:'+i,t,'','','aria-pressed="'+(i===0)+'"')).join('')+'</div><label class="range">Scale <input type="range" min="24" max="100" value="54" data-pitch></label>'
 if(id==='finish')out='<h3>Which paint appears on this wall?</h3><p>Change a selection or choose Inherit. The wall shows the closest override.</p><div class="inherit"><div>'+['House','Level','Room','Wall face'].map((t,i)=>'<label>'+t+'<select data-scope="'+i+'">'+(i?'<option value="">Inherit</option>':'')+['Cream','Sage','Clay','Ocean'].map((v,n)=>'<option '+((i===0&&n===0)||(i===2&&n===1)?'selected':'')+'>'+v+'</option>').join('')+'</select></label>').join('')+'</div><output id="wallColor" style="background:#c9d2af">Room · Sage</output></div>'
 if(id==='kitchens')out='<h3>Try a corner fit</h3><p>Block a side run and see the next shape Auto fit can try.</p><div id="kitchenDemo">'+kitchen(0)+'</div>'
 if(id==='outside')out='<h3>Compare the grounds</h3><img id="season" src="art/spring.webp" alt="Grounds in spring"><div class="seg">'+keybtn('season:spring','Spring','','TreeDeciduous','aria-pressed="true"')+keybtn('season:winter','Winter','','TreePine','aria-pressed="false"')+'</div>'
 const box=(label,body)=>'<section class="lesson"><span class="category">'+label+'</span>'+body+'</section>'
 return (out?box(id==='automatic'?'Try it':'Illustrated example',out):'')+(id==='automatic'?box('Three settings','<h3>How much variety do you want?</h3><p>We made 2,880 test houses and measured how closely each one followed its style. A lower score means more surprises.</p><div class="lockScores wide">'+[['Close match',94.5],['Balanced',89.5],['More variety',80.9]].map(([n,v])=>'<div><span>'+n+'</span><i><b style="width:'+v+'%"></b></i><em>'+v+'%</em></div>').join('')+'</div>')+box('Twelve styles','<h3>Compare two styles in the same kitchen</h3>'+keybtn('stylePair','Compare styles','btn','Columns2')):'')
}
function kitchen(i){return '<img src="art/'+['wrap','return','kitchen'][i]+'.webp" alt="Kitchen example"><div class="seg">'+['Both clear','One blocked','Both blocked'].map((s,n)=>keybtn('corners:'+n,s,'','','aria-pressed="'+(n===i)+'"')).join('')+'</div><p>'+['U-shaped · Main run and two returns','L-shaped · Main run and one return','Straight · One clear run'][i]+'</p>'}
function popup(t,body,cls=''){
 dialog.className=cls;dialog.innerHTML='<div class="modalHeader"><h2 id="popTitle">'+t+'</h2>'+ib('close','X','Close')+'</div><div class="modalContent">'+body+'</div>'
 if(!dialog.open){lastTarget=document.activeElement;dialog.showModal()}
 document.body.classList.add('modal');dialog.scrollTop=0
}
dialog.onclose=()=>{document.body.classList.remove('modal');if(lastTarget?.isConnected)lastTarget.focus({preventScroll:true});lastTarget=null}
dialog.onclick=e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
function search(){
 popup('Search Fully Furnished','<label class="searchInput">'+icon('Search')+'<input id="finder" type="search" aria-label="Search everything" placeholder="Try oak, farmhouse or Cat-Proofing"></label><div id="found"></div>')
 let field=$('#finder');field.focus()
 const run=()=>{
 let q=field.value.trim(),html=''
 let groups=q?[['Pages',[{name:'Floor plan demo · Modern Farmhouse',id:'farmhouse',lead:'video 3D walkthrough import'},{name:'From drawing to house',id:'guide/generator',lead:'how the floor plan generator reads walls openings rooms stairs roof'},{name:'Early web prototype',id:'prototype',lead:'play browser house walk first version'},...SYSTEMS.map(([id,,name,lead])=>({name,id:'how/'+id,lead})),...TENANTS.map(([,name,lead])=>({name,id:'living',lead})),...routes.map(([id,name])=>({name,id}))]],['Game modes',GAMES],...(GUIDE_LIVE?[['Field guide',GUIDES]]:[]),['Styles',STYLES],['Furniture',DB.items],['Finishes',DB.finishes]]:[['Popular',[
 {name:'Modern Farmhouse demo',id:'farmhouse'},GAMES[0],GUIDE_LIVE?GUIDES[0]:{name:'From drawing to house',id:'guide/generator'},STYLES[3],refs['furniture/sofa_02']]]]
 for(let [label,list]of groups){
  let rows=list.filter(x=>!q||matches([lookup(x),x.lead,x.intro,x.category,x.steps?guideText(x):''].join(' '),q))
  if(!rows.length)continue
  html+='<h4>'+label+(q?' · '+rows.length:'')+'</h4>'+rows.slice(0,label==='Game modes'?12:7).map(x=>{
   let url=x.key?'catalogue/'+x.key:GAMES.includes(x)?'modes/'+x.id:GUIDES.includes(x)?'guide/'+x.id:x.id
   return a(url,(x.key?'<div class="searchThumb">'+itemArt(x)+'</div>':icon(x.icon||'House'))+'<span>'+escapeText(x.name)+'</span><small>'+escapeText(x.group||x.category||x.tag||'')+'</small>','match')
  }).join('')
  if(rows.length>7&&label!=='Game modes')html+=keybtn('moreResults:'+label,'All '+rows.length+' results','plainlink')
 }
 $('#found').innerHTML=html||'<p>No results yet. Try a room, object or material.</p>'
 }
 field.oninput=run;field.onkeydown=e=>{if(e.key==='Enter')$('#found a')?.click()};run()
}
let jump=null,initial=true
function route(){
 if(dialog.open)dialog.close()
 stopViewer();stopViewer=()=>{}
 let dest=location.hash.slice(1)||'home'
 if(dest==='main'){main.focus();return}
 let [page,type,id]=dest.split('/')
 if(page==='guide'&&!GUIDE_LIVE&&type!=='generator')page='home'
 current=page==='farmhouse'||page==='prototype'||page==='guide'&&!GUIDE_LIVE?'studio':page
 if(!['catalogue','saved','guide','modes','studio','how','living','farmhouse','prototype','home'].includes(page))current='home'
 topbar()
 let prev=history.state,back=prev?.type&&prev?.filter
 if(back)filter={...prev.filter}
 if(page==='catalogue'&&refs[type+'/'+id])detailPage(refs[type+'/'+id])
 else if(page==='catalogue'||page==='saved'){
  if(!type&&page==='saved')type=back&&prev.type||refs[Array.from(saved)[0]]?.type
  const area=type==='finishes'&&page==='catalogue'?FINISH_AREAS.find(x=>x.slug===id):null
  catalogue(type,!!back,page==='saved',jump?.style,area)
 }else if(page==='modes')modes(GAMES.find(x=>x.id===type))
 else if(page==='guide')guide(GUIDES.find(g=>g.id===type))
 else if(page==='farmhouse')farmhouse()
 else if(page==='prototype')prototype()
 else if(page==='studio')studio()
 else if(page==='how')how(SYSTEMS.some(x=>x[0]===type)&&!prev?.scroll?type:'')
 else if(page==='living')living()
 else landing()
 if(jump?.group&&$('.sideList')){filter.category=jump.group;filter.page=1;results()}
 if(jump?.query){let t=$('#catalogSearch')||$('#topic');if(t){t.value=jump.query;t.dispatchEvent(new Event('input'))}}
 jump=null
 if(!initial)main.focus({preventScroll:true})
 initial=false
 window.scrollTo(0,prev?.scroll||0)
 if(page==='modes'&&type&&type!=='nightwatch'&&!prev?.scroll)$('#ideas')?.scrollIntoView()
 requestAnimationFrame(()=>{if(prev?.scroll)window.scrollTo(0,prev.scroll)})
}
function go(dest){
 if(dialog.open)dialog.close()
 if(dest==='main'){main.focus();return}
 if(!$('#mobilelinks').hidden)$('.mobileMenu').click()
 if(dest===location.hash.slice(1)&&!jump){
  if(dest==='catalogue/finishes')resetFilter()
  window.scrollTo(0,0);return
 }
 let from=location.hash.slice(1)||'home',state={...history.state,scroll:scrollY}
 history.replaceState(state,'')
 let prior=(!jump&&state.from===dest&&state.previous)?state.previous:null
 if(!jump&&current==='catalogue'&&catalogType==='finishes'&&$('#resultList')){
  const fromArea=FINISH_AREAS.some(a=>from===areaLink(a.name))
  const toArea=FINISH_AREAS.some(a=>dest===areaLink(a.name))
  if(toArea||fromArea&&dest==='catalogue/finishes'){
   jump={style:filter.style};prior=null
  }
 }
 history.pushState(prior||{from,previous:{type:state.type,filter:state.filter,scroll:state.scroll}},'','#'+dest)
 route()
}
history.scrollRestoration='manual'
window.addEventListener('popstate',route)
function itemToggle(k,mode){
 if(mode==='star'){
  saved.has(k)?saved.delete(k):saved.add(k)
  try{localStorage.ffSaved=JSON.stringify([...saved])}catch{}
  badge()
  $$('[data-action="star"]').filter(b=>b.dataset.key===k).forEach(b=>b.outerHTML=star(refs[k]))
  if(current==='saved'){
   const y=scrollY;catalogue(catalogType,true,true);window.scrollTo(0,y)
  }
  announce(saved.has(k)?'Saved on this device':'Removed from saved')
 }else{
  if(compare.includes(k))compare=compare.filter(x=>x!==k)
  else if(compare.length===2||compare.length&&refs[compare[0]].type!==refs[k].type){compare=[k];announce('Started a new comparison')}
  else compare.push(k)
  refreshBar()
 }
}
function refreshBar(){
 compareBar()
 $$('[data-action="compare"]').forEach(b=>b.outerHTML=(b.classList.contains('cmp')?compareIcon:compareButton)(refs[b.dataset.key]))
}
function resetFilter(){
 const area=(!saving&&catalogType==='finishes')?areaByName(filter.category):null
 filter={...filterState};catalogue(catalogType,true,saving,undefined,area)
}
document.addEventListener('click',e=>{
 let anchor=e.target.closest('a[href^="#"]')
 if(anchor&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();go(anchor.getAttribute('href').slice(1));return}
 let obj=e.target.closest('[data-item]');if(obj){go('catalogue/'+obj.dataset.item);return}
 let el=e.target.closest('[data-action]');if(!el)return
 let [key,val]=el.dataset.action.split(':')
 switch(key){
 case 'menu':{let pop=$('#mobilelinks');pop.hidden=!pop.hidden;el.setAttribute('aria-expanded',!pop.hidden);el.innerHTML=icon(pop.hidden?'Menu':'X');break}
 case 'scene':$('#model').innerHTML=scene(val);$$('.heroSwitch button').forEach(v=>v.setAttribute('aria-pressed',el===v));break
 case 'tour':{let node=$('.tour');node.nextElementSibling.remove();node.outerHTML=tour(+val);break}
 case 'kitchen':showKitchen(val);break
 case 'season':$('#season').src='art/'+val+'.webp';$('#season').alt='Grounds in '+val;$$('button',el.parentElement).forEach(b=>b.setAttribute('aria-pressed',b===el));break
 case 'group':jump={group:val};go('catalogue/furniture');break
 case 'openFarm':go('farmhouse');break
 case 'star':case 'compare': itemToggle(el.dataset.key,key);break
 case 'remove':itemToggle(val,'compare');break
 case 'clearCompare':case 'finishCompare':if(dialog.open)dialog.close();compare=[];refreshBar();break
 case 'choose':{
  const item=refs[compare[0]]
  if(item.type==='finishes'){
   const target=areaLink(item.area)
   if(location.hash.slice(1)===target){$('#resultList').scrollIntoView({block:'start'})}
   else go(target)
  }else go('catalogue/'+item.type)
  break
 }
 case 'seeCompare':compareView();break
 case 'clip':toggleClip(el);break
 case 'zoom':popup(el.dataset.title,'<img class="zoomed" src="'+artUrl(val)+'" alt="'+escapeText(el.dataset.title)+'">','wide picture');break
 case 'trace':traceView(+val);break
 case 'lock':{const had=locked.has(val);for(const id of locked)if(id.split('.')[0]===val.split('.')[0])locked.delete(id);if(!had)locked.add(val);$('#lockDemo').innerHTML=lockDemo();$('[data-action="lock:'+val+'"]').focus();break}
 case 'stylePair':compare=['styles/craftsman','styles/midcentury-modern'];refreshBar();compareView();break
 case 'browseStyle':jump={style:val};go('catalogue/finishes');break
 case 'clear':resetFilter();break
 case 'page':filter.page=+val;results();$('.listBody').scrollIntoView({block:'start'});break
 case 'cat':filter.category=val;filter.page=1;results();toListTop();break
 case 'openSearch':{const on=$('.listing').classList.toggle('searchOpen');el.setAttribute('aria-expanded',on);if(on)$('#catalogSearch').focus();else if(filter.q){$('#catalogSearch').value='';filter.q='';filter.page=1;results()}break}
 case 'idea':pickIdea(val,el);break
  case 'story':tellStory(+val,0);break
 case 'storyStep':stepStory(+val);break
 case 'breaker':flipBreaker(val,el);break
 case 'floor':showFloor(+val);break
 case 'tool':pickTool(val);break
 case 'fireReset':fireReset();break
 case 'trust':showTrust(+val);break
 case 'unit':metric=val==='cm';try{localStorage.ffUnits=val}catch{};if($('#resultList')){results();if($('.unit'))$('.unit').outerHTML=measurement()}else{let [_,u,k]=location.hash.split('/');detailPage(refs[u+'/'+k])}break
 case 'search':search();break
 case 'moreResults':jump={query:$('#finder').value};go(val==='Field guide'?'guide':'catalogue/'+val.toLowerCase());break
 case 'close':dialog.close();break
 case 'corners':$('#kitchenDemo').innerHTML=kitchen(+val);break
 case 'pattern':$('#pattern').className='patternDemo p'+val;$$('button',el.parentElement).forEach(b=>b.setAttribute('aria-pressed',b===el));break
 }
})
document.addEventListener('input',e=>{if(e.target.matches('input[data-pitch]'))$('#pattern').style.setProperty('--pitch',e.target.value+'px')})
document.addEventListener('change',e=>{
 if(!e.target.matches('select[data-scope]'))return
 let active=$$('select[data-scope]').filter(s=>s.value).at(-1)
 $('#wallColor').textContent=['House','Level','Room','Wall face'][active.dataset.scope]+' · '+active.value
 $('#wallColor').style.background={Cream:'#f4e5ce',Sage:'#c9d2af',Clay:'#eab99d',Ocean:'#a4c9ce'}[active.value]
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('#mobilelinks').hidden)$('.mobileMenu').click()
 if(!dialog.open&&e.key==='/'&&!e.target.closest('input,select,textarea')){e.preventDefault();search()}
})
route()




