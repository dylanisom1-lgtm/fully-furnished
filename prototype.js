// The early web version of the game, kept in prototype/index.html. It loads only when a visitor opens it.
const prototypeUrl=()=>'prototype/index.html'
const prototypeNote='This is an early web prototype. Fully Furnished has since been rebuilt in Unreal Engine 5.9, with better graphics, more furniture and new features such as floor plan import and game modes.'
const prototypeTeaser=()=>'<div class="leadfeature protoTeaser"><a class="protoShot" href="#prototype" aria-label="Open the early web prototype">'+photo('proto-outside','The house in the early web prototype')+'<span class="status">Early web prototype</span></a><div><div class="kicker">Play in your browser</div><h2>Step inside the first version.</h2><p>Walk through the house, swap the finishes and move the furniture. It’s an early build, and the game has come a long way since.</p>'+a('prototype','Try the prototype','btn','Footprints')+'</div></div>'
function prototype(){
 title('Early web prototype')
 main.innerHTML='<div class="shell page proto">'+crumbs([['home','Home'],['studio','Studio'],['','Early web prototype']])+heading('Play in your browser','Step inside the first version','Look around the showcase home, change the finishes and rearrange the rooms.')+
 '<div class="protoNote">'+icon('History',22)+'<p><strong>You’re looking at an older version.</strong> '+prototypeNote+'</p></div>'+
 '<div class="protoFrame"><div class="protoCover">'+photo('proto-outside','The house from above in the early web prototype',true)+'<div><button type="button" class="btn pale" data-action="protoOpen">'+icon('Play')+'Open the house</button><span>About 5 MB. Easiest on a computer with a mouse.</span></div></div></div>'+
 '<div class="protoBar" hidden>'+keybtn('protoFull','Full screen','btn outline','Maximize')+keybtn('protoClose','Close','btn outline','X')+'</div>'+
 '<section class="section"><div class="protoTips">'+[['Footprints','Walk around','Choose Walk, then use WASD to move and drag to look. Doors open as you get close.'],['Layers','Lift the roof','Click the roof, or choose Main floor or Lower level, to see the rooms from above.'],['PaintRoller','Change things','Use Finishes for walls and floors, Furnish to add pieces and Walls to try a new layout.']].map(([i,h,t])=>'<div>'+icon(i,26)+'<h3>'+h+'</h3><p>'+t+'</p></div>').join('')+'</div></section>'+
 '<section class="section divider">'+blockTitle('Then and now','The same corner of the living room in both versions.')+'<div class="protoPair">'+still('proto-living','The living room in the early web prototype','<strong>Then</strong> Early web prototype')+still('lounge','The living room in Unreal Engine 5.9','<strong>Now</strong> Unreal Engine 5.9')+'</div><div class="actions">'+a('studio','See the current Studio','btn','House')+a('modes/nightwatch','See Nightwatch','btn outline','Moon')+'</div></section></div>'
 const cover=$('.protoFrame').innerHTML
 const reset=()=>{$('.protoFrame').innerHTML=cover;$('.protoFrame').classList.remove('open');$('.protoBar').hidden=true;wire()}
 function wire(){
  $('[data-action="protoOpen"]').onclick=()=>{
   const f=document.createElement('iframe');f.title='Early web prototype of Fully Furnished';f.allow='fullscreen';f.src=prototypeUrl()
   $('.protoFrame').replaceChildren(f);$('.protoFrame').classList.add('open');$('.protoBar').hidden=false
   f.onload=()=>f.focus();$('.protoFrame').scrollIntoView({block:'center'})
  }
 }
 $('[data-action="protoFull"]').onclick=()=>{const box=$('.protoFrame');box.requestFullscreen?box.requestFullscreen().then(()=>$('iframe',box)?.focus()).catch(()=>announce('Full screen isn’t available here')):announce('Full screen isn’t available here')}
 $('[data-action="protoClose"]').onclick=()=>{reset();$('[data-action="protoOpen"]').focus()}
 wire()
}
