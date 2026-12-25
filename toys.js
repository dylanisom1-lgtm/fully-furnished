// Two small things to try on the How it works page: the floors, and a room that catches fire.
// Floor numbers: dragging comes from the Nightwatch prototype, compared with tile. Footsteps by floor are planned.
const FLOOR_TRIAL=[['Tile',12,1],['Wood',10,1.1],['Concrete',9,1.5],['Carpet tile',7,1.9],['Carpet',5,2.6],['Rug',4,2.9]]
const floorWords={Tile:'The sofa glides. So does the sound of your shoes.',Wood:'A good all-rounder, apart from the one board that squeaks.',Concrete:'Fine for the garage, and honest about it.','Carpet tile':'A little of both, and nobody will compliment it.',Carpet:'You could sneak past anyone. You won’t get the sofa past anyone.',Rug:'Nearly silent, and it holds on to furniture like a grudge.'}
const floorToy=()=>'<div class="floorToy"><div class="seg" role="group" aria-label="Choose a floor">'+FLOOR_TRIAL.map(([n],i)=>keybtn('floor:'+i,n,'','','aria-pressed="'+(i===1)+'"')).join('')+'</div><div class="floorOut" aria-live="polite"></div></div>'
function showFloor(i){
 const [name,steps,drag]=FLOOR_TRIAL[i],box=$('.floorToy');if(!box)return
 $$('.seg button',box).forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
 if(!$('.floorOut svg',box))$('.floorOut',box).innerHTML='<svg viewBox="0 0 600 360" aria-hidden="true"><circle class="ring" cx="180" cy="180" r="0"/><g class="shoes"><path d="M168 190q-9-26 0-34 11-3 13 10 1 14-3 25zM170 197l9 1q1 12-6 12-7-1-3-13zM190 212q-4-28 6-33 11 0 11 14-1 13-7 22zM191 219l9 2q-1 11-8 10-6-2-1-12z"/></g><path class="tick" d="M180 180H400"/><text class="big" x="412" y="176"></text><text class="far" x="412" y="200">and you’re heard</text></svg><div class="dragMeter"><div><span>Effort to drag a sofa</span><strong></strong></div><i><b></b></i></div><p></p>'
 const r=steps*13,svg=$('svg',box)
 $('.ring',svg).style.r=r+'px';$('.tick',svg).setAttribute('d','M'+(180+r)+' 180H400');$('.big',svg).textContent=steps+' feet away'
 $('.dragMeter strong',box).textContent=drag===1?'Easiest':drag+' times tile';$('.dragMeter b',box).style.width=drag/2.9*100+'%'
 $('.floorOut p',box).textContent=floorWords[name]
}
// The fire room, seen from above. Times are half the planned ones, so nobody has to wait.
const BURN={fabric:[3,20],mixed:[5,30],wood:[7,40]},REACH=46,JUMP=4
const FIRE_ROOM=[['curtain','the curtains','fabric',64,10,150,18],['curtain','the other curtains','fabric',330,10,150,18],['sofa','the sofa','fabric',88,52,236,92],['table','the side table','wood',342,66,54,54],['chair','the armchair','fabric',40,196,96,98],['table','the coffee table','wood',176,206,156,74],['shelf','the bookcase','wood',792,44,50,200],['table','the dining table','wood',560,300,176,100],['seat','a dining chair','wood',584,240,48,46],['seat','a dining chair','wood',664,240,48,46],['mimic','a dining chair','wood',584,414,48,46],['seat','a dining chair','wood',664,414,48,46],['lamp','the steel lamp','metal',414,62,40,40],['glass','the glass cabinet','glass',570,12,176,40],['piano','the piano','wood',150,486,190,58],['stool','the piano stool','mixed',214,432,62,40],['plant','the fern','mixed',40,470,66,66]]
const TOOLS=[['bowl','Fruit bowl'],['rug','Rug'],['blow','Blow on it'],['dragon','Wake the dragon']]
const furnitureTop=([kind,,m,x,y,w,h])=>{
 const fill={sofa:'#486a86',chair:'#a9432f',curtain:'#d9a441',table:'#a8703f',shelf:'#8a5a34',seat:'#b98350',mimic:'#b98350',lamp:'#c3cac5',glass:'#bfd9dc',piano:'#2d2723',stool:'#4d3820',plant:'#c65b3a'}[kind],r=kind==='lamp'?w/2:kind==='curtain'?5:kind==='sofa'||kind==='chair'?16:7
 const box=R(x,y,w,h,fill,r)
 const inner={sofa:R(x+14,y+26,w-28,h-34,'#5b7f9c',10)+LN('M'+(x+w/2)+' '+(y+28)+'v'+(h-38),'#3b5a74',2),chair:R(x+26,y+16,w-34,h-32,'#c25a42',10),table:R(x+7,y+7,w-14,h-14,'#bd8350',4),shelf:[0,1,2,3].map(i=>R(x+7,y+9+i*47,w-14,39,'#6d4526',2)+[0,1,2,3,4].map(k=>R(x+12,y+13+i*47+k*7,w-26-(k*i)%3*5,5,['#d9a441','#a9432f','#c9bfa2','#3f6d5b','#486a86'][(k+i)%5])).join('')).join(''),seat:R(x+6,y+(y<300?4:h-12),w-12,8,'#8a5a34',3),mimic:R(x+6,y+h-12,w-12,8,'#8a5a34',3),lamp:'<circle cx="'+(x+w/2)+'" cy="'+(y+h/2)+'" r="8" fill="#fff3c4"/>',glass:LN('M'+(x+w/2)+' '+y+'v'+h+'M'+(x+14)+' '+(y+h-10)+'l20-20','#eef7f6',2),piano:R(x+8,y+7,w-16,17,'#f7f5ea',2)+LN(Array.from({length:12},(_,i)=>'M'+(x+20+i*13.5)+' '+(y+7)+'v10').join(''),'#2d2723',4),curtain:LN(Array.from({length:9},(_,i)=>'M'+(x+13+i*15.5)+' '+(y+3)+'v12').join(''),'#b98228',2),plant:'<circle cx="'+(x+33)+'" cy="'+(y+33)+'" r="24" fill="#3f7d55"/>'+LN([0,1,2,3,4,5,6,7].map(i=>{const t=i*Math.PI/4;return 'M'+(x+33)+' '+(y+33)+'l'+(31*Math.cos(t)).toFixed(1)+' '+(31*Math.sin(t)).toFixed(1)}).join(''),'#5f9e70',6)}[kind]||''
 return box+inner
}
const fireToy=()=>'<div class="fireToy"><div class="fireRoom"><svg viewBox="0 0 880 560" role="group" aria-label="A living and dining room seen from above">'+R(0,0,880,560,'#e9d3a6')+LN(Array.from({length:13},(_,i)=>'M0 '+(i*43+22)+'h880').join(''),'#d8bd88',2)+LN(Array.from({length:26},(_,i)=>'M'+((i*137)%860)+' '+((i%13)*43+22)+'v43').join(''),'#d8bd88',2)+
 FIRE_ROOM.map((p,i)=>{const [,name,m,x,y,w,h]=p,s=Math.min(1.7,Math.max(.75,Math.min(w,h*1.5)/62));return '<g class="burnable" data-i="'+i+'" role="button" tabindex="0" aria-label="'+escapeText(name)+'">'+furnitureTop(p)+'<g class="onFire">'+(w>140&&h>40?tonguesAt(x+w*.27,y+h*.72,s)+tonguesAt(x+w*.72,y+h*.8,s):h>140?tonguesAt(x+w/2,y+h*.32,s)+tonguesAt(x+w/2,y+h*.82,s):tonguesAt(x+w/2,y+h*.85,s))+'</g></g>'}).join('')+'</svg></div>'+
 '<div class="fireSide"><p class="fireSay" aria-live="polite"></p><div class="tools" role="group" aria-label="Choose how to put it out">'+TOOLS.map(([id,name],i)=>keybtn('tool:'+id,name,'','','aria-pressed="'+!i+'"')).join('')+'</div>'+keybtn('fireReset','Put everything back','btn outline','RotateCcw')+'</div></div>'
const tonguesAt=(x,y,s)=>'<g transform="translate('+x.toFixed(0)+' '+y.toFixed(0)+') scale('+s.toFixed(2)+')">'+tongues(0,0)+'</g>'
const gapOf=(p,q)=>Math.hypot(Math.max(0,p[3]-q[3]-q[5],q[3]-p[3]-p[5]),Math.max(0,p[4]-q[4]-q[6],q[4]-p[4]-p[6]))
let fire=null
function fireReset(){
 fire={state:FIRE_ROOM.map(()=>''),heat:FIRE_ROOM.map(()=>0),since:FIRE_ROOM.map(()=>0),t:0,last:-9,tool:fire?.tool||'bowl',used:{},lit:false}
 $$('.burnable').forEach(g=>{g.setAttribute('class','burnable');g.style.transform=''})
 $$('.tools button').forEach(b=>b.disabled=false);pickTool(fire.tool);fireSay('Tap something to set it alight. Then pick a way to put it out, and tap the flames.')
}
const fireSay=t=>{const p=$('.fireSay');if(p&&p.textContent!==t)p.textContent=t}
function pickTool(id){fire.tool=id;$$('.tools button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.action==='tool:'+id))}
function fireMark(i,s){fire.state[i]=s;fire.since[i]=fire.t;const g=$('.burnable[data-i="'+i+'"]');if(g)g.setAttribute('class','burnable '+s)}
const burning=()=>fire.state.flatMap((s,i)=>s==='hot'?[i]:[])
function fireTap(i){
 const [,name,m]=FIRE_ROOM[i],Name=name[0].toUpperCase()+name.slice(1),plural=/curtains/.test(name)
 if(fire.state[i]!=='hot'){
  if(burning().length){fireSay('There’s already a fire. Tap the flames to put them out.');return}
  if(!BURN[m]){fireSay(Name+' won’t burn. Try something softer.');return}
  if(fire.state[i]){fireSay(Name+(plural?' have':' has')+' had enough for one day.');return}
  fire.lit=true;fireMark(i,'hot');fire.last=fire.t;fireSay(Name+(plural?' are':' is')+' on fire. Things close by will catch next.');return
 }
 if(fire.tool==='dragon'){
  burning().forEach(k=>fireMark(k,'wet'));$('[data-action="tool:dragon"]').disabled=true;pickTool('bowl');fireSay('The dragon inhales the lot and burps. He won’t be hungry again today.');return
 }
 if(fire.tool==='blow'){
  let n=0;FIRE_ROOM.forEach((q,k)=>{if(k!==i&&!fire.state[k]&&BURN[q[2]]&&gapOf(FIRE_ROOM[i],q)<=REACH*1.6&&n<2){fireMark(k,'hot');n++}})
  fireSay(n?'That made it bigger.':'It didn’t help, but nothing else was close enough to catch.');return
 }
 if(fire.tool==='rug'){fireMark(i,'wet');$('[data-action="tool:rug"]').disabled=true;pickTool('bowl');fireSay('Smothered. That was your only rug.')}
 else{fireMark(i,'wet');fireSay('Splash. '+Name+(plural?' smell':' smells')+' of oranges now.')}
}
function fireTick(dt){
 if(!fire||!burning().length)return
 fire.t+=dt;const hot=burning()
 for(const i of hot){
  const p=FIRE_ROOM[i]
  if(p[0]==='mimic'&&fire.t-fire.since[i]>1.3){fireMark(i,'ran');fireSay('That chair was the mimic. It has gone to find the bathtub.');continue}
  if(fire.t-fire.since[i]>BURN[p[2]][1])fireMark(i,'burnt')
 }
 FIRE_ROOM.forEach((p,i)=>{
  if(fire.state[i]||!BURN[p[2]]||!hot.some(k=>gapOf(p,FIRE_ROOM[k])<=REACH))return
  fire.heat[i]+=dt
  if(fire.heat[i]>=BURN[p[2]][0]&&fire.t-fire.last>=JUMP){fire.last=fire.t;fireMark(i,'hot');fireSay((p[1][0].toUpperCase()+p[1].slice(1))+' caught.')}
 })
 if(!burning().length){const lost=fire.state.filter(s=>s==='burnt').length;fireSay(lost?'It’s out. You lost '+lost+(lost===1?' piece.':' pieces.')+' Put everything back brings the room home again.':'It’s out, and nothing was lost.')}
}
function startToys(){
 showFloor(1);fireReset()
 let last=0,frame=0,seen=false
 const loop=now=>{fireTick(Math.min(.1,(now-last)/1000));last=now;frame=seen?requestAnimationFrame(loop):0}
 const eye=new IntersectionObserver(([x])=>{seen=x.isIntersecting;if(seen&&!frame){last=performance.now();frame=requestAnimationFrame(loop)}},{threshold:.1})
 const room=$('.fireRoom');eye.observe(room)
 room.onclick=e=>{const g=e.target.closest('.burnable');if(g)fireTap(+g.dataset.i)}
 room.onkeydown=e=>{const g=e.target.closest('.burnable');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();fireTap(+g.dataset.i)}}
 return()=>{eye.disconnect();cancelAnimationFrame(frame);seen=false}
}
