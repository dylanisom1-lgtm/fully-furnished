// The static site and desktop Studio share a mesh export, never a live save.
function floorViewer(host){
 const canvas=host.querySelector('canvas'),render=houseRenderer(canvas),btn=q=>host.querySelector(q)
 let level=0,shot=0,view='model',labels=false,frame=0,drag=null,mode='all',pan=false,angle,tilt,zoom,x,y,focus
 const config={
  all:()=>[level?-2.57:-.715,level?.845:.818,1,null],
  main:()=>[level?-2.85:-2.57,.89,level?4.2:6.2,level?[38.3,42.4,-2]:[71.4,42.4,5.6]],
  side:()=>[level?-.21:-2.86,level?.989:.943,level?3.6:5.5,level?[61,45.9,-3]:[94.3,45.9,5.6]],
  gallery:()=>[-2.65,.886,1.89,[31.5,30,0]]
 }
 function camera(next){
  mode=next;[angle,tilt,zoom,focus]=config[mode]();x=0;y=0;pan=false
 }
 function update(fast=false){
  cancelAnimationFrame(frame)
  frame=requestAnimationFrame(()=>{if(view==='model'&&canvas.isConnected)render({level,angle,tilt,zoom,focus,x,y,labels,fast})})
 }
 function sync(){
  const model=view==='model',image=btn('[data-still]')
  const scenes=[['house','Exterior','The game generates an exterior and estimates the roof from the plan.'],['farmstairs','Main stair','The first flight turns at the intermediate landing under a tall window.'],['farmhall','Upper landing','At the top of the return flight the railing continues along the stair opening.'],['gallery','Foyer overlook','The upper gallery looks down into the double-height foyer.']]
  btn('.gameViews').hidden=view!=='game'
  btn('.gameViews').innerHTML=scenes.map(([file,name],i)=>'<button data-shot="'+i+'" aria-pressed="'+(shot===i)+'">'+name+'</button>').join('')
  image.parentElement.hidden=model;canvas.hidden=!model
  image.parentElement.classList.toggle('rendered',view==='game'&&shot===0)
  image.parentElement.classList.toggle('interiorShot',view==='game'&&shot>0)
  btn('.expandPlan').hidden=view!=='plan'
  if(!model){image.src='art/'+(view==='plan'?'plan'+(level+1):scenes[shot][0])+'.webp';image.alt=view==='plan'?(level?'Upper':'Main')+' floor drawing':'Modern Farmhouse in the game, '+scenes[shot][1]}
  btn('.spinTools').hidden=!model;btn('.floorLevel').hidden=view==='game'
  btn('.focusBar').hidden=!model;btn('[data-focus="gallery"]').hidden=!level
  host.querySelectorAll('[data-view],[data-level],[data-focus]').forEach(el=>{
   const k=el.dataset
   el.setAttribute('aria-pressed',k.view?k.view===view:k.focus?k.focus===mode:Number(k.level)===level)
  })
  btn('[data-op="labels"]').setAttribute('aria-pressed',labels)
  btn('[data-op="pan"]').setAttribute('aria-pressed',pan)
  canvas.classList.toggle('pan',pan)
  let note=mode==='main'?'The main stair turns at a landing after 10 risers. Nine more lead to the gallery.':
   mode==='side'?'The second stair rises in a straight run along the garage wall.':
   mode==='gallery'?'The upper gallery passes between the great room and foyer. Both spaces are open to the floor below.':
   level?'Look through the gallery railings to see both floor openings and the stairs below.':'Two staircases connect the main floor to the rooms above.'
  btn('[data-explain]').textContent=model?note+(pan?' Drag to pan. Select the hand again to rotate.':' Drag to rotate.') :view==='plan'?'The original drawing. Change floors to inspect the second sheet.':scenes[shot][2]
  if(model)update()
 }
 host.onclick=e=>{
  const el=e.target.closest('button');if(!el)return
  const {level:v,view:tab,op,focus:which}=el.dataset
  if(v!==undefined){level=+v;camera('all')}
  if(tab)view=tab
  if(el.dataset.shot!==undefined)shot=+el.dataset.shot
  if(which)camera(which)
  if(op==='left')angle-=.28;if(op==='right')angle+=.28
  if(op==='in')zoom=Math.min(9,zoom*1.23);if(op==='out')zoom=Math.max(.58,zoom/1.23)
  if(op==='reset'){camera('all');labels=false}
  if(op==='labels')labels=!labels
  if(op==='pan')pan=!pan
  sync()
 }
 canvas.onpointerdown=e=>{
  if(drag||e.button!==0)return
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,angle,tilt,ox:x,oy:y,pan:pan||e.shiftKey}
  canvas.setPointerCapture(e.pointerId)
 }
 canvas.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(drag.pan){
   const maxX=canvas.clientWidth*(zoom+.2)/2,maxY=canvas.clientHeight*(zoom+.2)/2
   x=Math.max(-maxX,Math.min(maxX,drag.ox+dx));y=Math.max(-maxY,Math.min(maxY,drag.oy+dy))
  }else{
   angle=drag.angle+dx*.009;tilt=Math.max(.31,Math.min(.999,drag.tilt+dy*.004))
  }
  update(true)
 }
 canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>{if(drag?.id===e.pointerId){drag=null;update()}}
 canvas.onkeydown=e=>{
  let cmd={ArrowLeft:'left',ArrowRight:'right','+':'in','=':'in','-':'out',Home:'reset'}[e.key]
  if(cmd){e.preventDefault();btn('[data-op="'+cmd+'"]').click()}
 }
 const observer=new ResizeObserver(()=>{if(view==='model')update()});observer.observe(canvas)
 camera('all');sync()
 return ()=>{observer.disconnect();cancelAnimationFrame(frame)}
}
