// Small schematic previews for catalogue choices without individual meshes.
function finishIllustration(x){
 const name=x.id.split('.')[1],group=x.group
 const frame=(content,stroke='#434a41')=>'<svg class="motif" viewBox="0 0 180 120" fill="none" stroke="'+stroke+'" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+content+'</svg>'
 const plot=(d,fill='none')=>'<path d="'+d+'" fill="'+fill+'"/>'
 const line=(x,y,X,Y)=>plot('M'+x+' '+y+'L'+X+' '+Y)
 const box=(x,y,w,h,c='#ce9b6b')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
 const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const turn=(angle,content,c='90 60')=>'<g transform="rotate('+angle+' '+c+')">'+content+'</g>'
 const none=()=>frame('<circle cx="90" cy="60" r="25"/>'+line(72,78,108,42),'#8a998c')
 if(/^(no-|none)/.test(name))return none()
 if(group==='Stair layout'){
  let art=''
  const run=(x,y,count)=>box(x,y,29,count*7)+times(count-1,i=>line(x,y+7+i*7,x+29,y+7+i*7))
  if(name==='straight')art=run(75,14,13)
  else if(name.startsWith('l-')){
   art=run(45,46,8)+turn(-90,run(45,46,8),'45 46')+box(45,17,29,29)
   if(name.endsWith('winders'))art+=line(74,46,45,27)+line(74,46,63,17)
  }else if(name.startsWith('u-'))art=box(58,15,64,27)+run(58,42,9)+run(93,42,9)
  else if(name==='spiral'){
   art=times(13,i=>turn(i*25,plot('M90 60L90 16A44 44 0 0 1 108.6 20.1Z',i%2?'#c58f5a':'#ddac79')))+'<circle cx="90" cy="60" r="6" fill="#5b4a39"/>'
  }else art=times(11,i=>turn(i*9,plot('M49 100H83L83.4 95L49.8 89.8Z','#d3a472'),'115 100'))
  return frame(art)
 }
 if(group==='Stair construction'||group==='Tread finish'){
  const stone=/tile|stone/.test(name),fabric=/carpet/.test(name)
  const tread=stone?'#d3c9b2':fabric?'#718579':name==='all-painted'?'#fffefa':'#bc8151'
  const riser=/painted/.test(name)?'#fffcf1':stone?'#aca493':fabric?'#5d756d':'#9d6239'
  let s=''
  if(name==='closed-stringer')s+=plot('M25 95L115 25 148 32 56 107Z','#965b33')
  if(name==='open-stringer')s+=plot('M48 99L132 24 138 33 57 105Z','#534639')
  for(let i=0;i<6;i++){
   let x=28+i*11,y=89-i*13
   if(!/open-riser|floating/.test(name))s+=box(x,y,63,13,riser)
   s+=plot('M'+x+' '+y+'h63l11 -8h-63Z',tread)+box(x,y,63,3,tread)
   if(name==='runner')s+=plot('M'+(x+18)+' '+(y+13)+'v-13l11 -8h26l-11 8v13Z','#6f3331')
  }
  return frame(s)
 }
 if(group==='Interior railing'||group==='Outdoor railing'){
  let s=box(26,24,7,74)+box(147,24,7,74)
  const cable=/horizontal|cable/.test(name),iron=/iron/.test(name),flat=/glass|solid|panel/.test(name)
  if(cable)s+=times(6,i=>line(33,38+i*9,147,38+i*9))
  else if(flat)s+=box(33,32,114,59,name.includes('glass')?'#bbd7d7':name.includes('solid')?'#f3ecdf':'#aa7951')
  else s+=times(8,i=>{
   let c=40+i*14
   if(/turned|twisted/.test(name))return plot('M'+c+' 31v10q-6 7 0 12v13q-6 7 0 13v12h3V79q6 -7 0 -13V53q6 -7 0 -12V31Z',iron?'#302d29':'#c69460')
   let width=iron?2:/slats|flat-sawn/.test(name)?10:/log/.test(name)?8:5
   return box(c-width/2,31,width,61,iron?'#3c3531':/vinyl/.test(name)?'#fffcf4':'#b98757')
  })
  return frame(s+box(22,22,136,9,iron?'#3c3531':'#9d633f')+box(32,91,116,5,'#92684b'))
 }
 if(group==='Floor direction'||group==='Floor pattern'){
  let s='',angle=group==='Floor direction'?({along:90,cross:0,diagonal:45,'reverse-diagonal':-45}[name]||0):name==='diagonal'?45:0
  if(/hex|penny/.test(name)){
   s=times(10,j=>times(14,i=>{
    const cx=i*16+(j%2)*8,cy=j*14
    return name==='penny'?'<circle cx="'+cx+'" cy="'+cy+'" r="7" fill="#b3beb1"/>':plot('M'+cx+' '+cy+'l8 -5 8 5v9l-8 5 -8 -5Z','#d6c8b4')
   }))
  }else if(name==='herringbone'){
   // Lay out alternating horizontal and vertical fingers, then rotate the weave.
   const blocks=times(26,j=>times(9,i=>{
    const x=i*80-j*10-120,y=j*10-75
    return box(x,y,40,10,(i+j)%2?'#d9ac77':'#cc995c')+box(x+40,y,10,40,(i+j)%2?'#b27d4a':'#ba905e')
   }))
   s=turn(-45,blocks)
  }else if(name==='chevron'){
   s=times(10,j=>times(8,i=>plot('M'+(i*26)+' '+(j*16-15+(i%2)*14)+'l26 '+(i%2?-14:14)+'v16l-26 '+(i%2?14:-14)+'Z',i%2?'#b88356':'#d4ae7f')))
  }else if(name==='versailles'){
   s=times(2,i=>times(3,j=>{let a=j*60,b=i*60;return box(a,b,60,60,'#b58e62')+box(a+5,b+5,50,50,'#d8b280')+plot('M'+(a+5)+' '+(b+30)+'l25 -25 25 25 -25 25Z','#c19a6c')+box(a+22,b+22,16,16,'#e0c396')}))
  }else if(name==='basketweave'){
   s=times(5,j=>times(7,i=>times(3,k=>(i+j)%2?box(i*27,j*27+k*9,27,9):box(i*27+k*9,j*27,9,27,'#eacfa6'))))
  }else if(group==='Floor direction'||name==='straight-plank'){
   s=times(21,j=>times(7,i=>box(i*66-103-(j%3)*22,j*13-75,66,13,(i+j)%3?'#ce9f72':'#d5ad86')))
  }else{
   let wd=/running|thirds/.test(name)?44:24
   s=times(12,j=>times(14,i=>box(i*wd-76-(name==='running'?j%2*22:name==='thirds'?j%3*14.66:0),j*24-72,wd,24,name==='checkerboard'&&(i+j)%2?'#496555':'#e0d2be')))
   if(name==='border-or-inlay')s+=plot('M12 12H168V108H12Z M21 21V99H159V21Z','#587461')
  }
  return frame(turn(angle,s),'#f7f4ea')
 }
 if(group==='Paint sheen'){
  const k=['flat','eggshell','satin','semi-gloss','gloss'].indexOf(name)
  return '<div class="sample" style="background:linear-gradient(130deg,#829a84 10%,rgba(255,255,255,'+(.05+k*.21)+') 44%,#748a77 '+(81-6*k)+'%),#80937d"></div>'
 }
 if(x.surf){
  const tint='#'+x.surf[2]
  let cls=''
  if(/brick|concrete-pavers/.test(name))cls='bond'
  else if(group==='Patio surface'&&/slab|bluestone|travertine/.test(name))cls='paver'
  else if(group==='Wood species and tone'||group==='Decking')cls='planks'
  else if(/standing-seam|board-and-batten|vertical|metal-panel|ribbed|grooved/.test(name))cls='batten'
  else if(/shiplap|clapboard|lap$/.test(name))cls='lapboard'
  if(cls)return '<div class="sample material '+cls+'" style="background-color:'+tint+'"><i></i></div>'
 }
 return ''
}
