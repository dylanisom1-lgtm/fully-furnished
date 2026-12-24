// The How it works page, and the teaser for whatever lives in the house.
// Each part says how far along it is. Change the state here when that changes: now, proto or later.
const STATES={now:'In the game',proto:'In the Nightwatch prototype',later:'Planned'}
const state=s=>'<span class="state '+s+'">'+STATES[s]+'</span>'
const howRow=(s,h,text,picture,flip)=>'<section class="howRow'+(flip?' flip':'')+'"><div class="howCopy">'+state(s)+'<h2>'+h+'</h2>'+text+'</div>'+picture+'</section>'

// Floor drag from the game, compared with tile.
const DRAG=[['Tile',1],['Wood',1.1],['Concrete',1.5],['Carpet',2.6],['Rug',2.9]]
const dragChart=()=>'<div class="dragChart"><h3>How hard each floor makes it to drag a sofa</h3><dl>'+DRAG.map(([name,n])=>'<div><dt>'+name+'</dt><dd><i style="width:'+(n/2.9*100).toFixed(1)+'%"></i><span>'+(n===1?'Easiest':n+' times tile')+'</span></dd></div>').join('')+'</dl></div>'

// How far a footstep carries, in feet, drawn to scale.
const STEPS=[['Running',23,'23 ft'],['Walking',10,'10 ft'],['Sneaking',1.35,'about 1 ft']]
const stepRings=()=>'<figure class="rings"><svg viewBox="0 0 520 400" role="img" aria-label="A running step carries 23 feet, a walking step 10 feet and a sneaking step about 1 foot">'+
 STEPS.map(([name,r],i)=>'<circle class="ring r'+i+'" cx="200" cy="200" r="'+r*8+'"/>').join('')+
 STEPS.map(([name,r,far],i)=>{const y=[70,150,200][i],x=200+Math.sqrt((r*8)**2-(200-y)**2);return '<path d="M'+x.toFixed(1)+' '+y+'H404"/><text x="414" y="'+(y-1)+'">'+name+'</text><text class="far" x="414" y="'+(y+18)+'">'+far+'</text>'}).join('')+
 '</svg><figcaption>How far a footstep carries in the open. Walls and doors muffle it.</figcaption></figure>'

// Which properties of the house each mode would use. These are plans, so they may change.
const PROPERTIES=['Weight','Floor grip','Noise','Light','Hiding places','Breakables','Value','Food']
const RULES=[
 ['midnight-snack','Midnight Snack',['Noise','Light','Hiding places','Food'],'Everyone upstairs is a light sleeper, so a creaky detour could cost you the cake.'],
 ['moving-day','Moving Day',['Weight','Floor grip','Breakables'],'No one is chasing you. The sofa is trouble enough.'],
 ['interior-design-showdown','Interior Design Showdown',['Light','Value'],'The judges care how the room looks and what you spent on it.'],
 ['nightwatch','Nightwatch',['Weight','Floor grip','Noise','Light','Hiding places','Breakables'],'Zombies follow the noise and go for the lamps.']
]
const ruleBoard=id=>{
 const [,name,uses,line]=RULES.find(r=>r[0]===id)
 return '<ul>'+PROPERTIES.map(p=>'<li class="'+(uses.includes(p)?'on':'off')+'">'+icon(uses.includes(p)?'Check':'X',17)+p+'<span class="hush"> '+(uses.includes(p)?'counts':'is ignored')+'</span></li>').join('')+'</ul><p>'+line+'</p>'
}
const rulePicker=()=>'<div class="rules"><div class="seg" role="group" aria-label="Choose a game mode">'+RULES.map(([id,name],i)=>keybtn('rule:'+id,name,'','','aria-pressed="'+!i+'"')).join('')+'</div><div class="ruleBoard" aria-live="polite">'+ruleBoard(RULES[0][0])+'</div></div>'
function showRule(id){
 $$('.rules .seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.action==='rule:'+id))
 $('.ruleBoard').innerHTML=ruleBoard(id)
}

// The teaser. Something in the fireplace opens its eyes now and then.
const eye=(x,side)=>'<g transform="translate('+x+' 508)"><g class="lid"><path d="M-11 1C-8-8 5-10 11-2C8 7-5 9-11 1Z" transform="scale('+side+' 1)"/><ellipse class="slit" rx="1.5" ry="6.2"/></g></g>'
const tenants=(more='',long=false)=>'<section class="tenants"><svg class="hearth" viewBox="0 0 1280 672" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A dark fireplace at night, with two eyes looking out of it"><image href="'+artUrl('hearth')+'" width="1280" height="672"/>'+eye(622,1)+eye(662,-1)+'</svg>'+
 '<div class="shell"><div class="tenantWords"><div class="kicker">Coming later</div><h2>You’re not the only one who lives here.</h2><p>First a spoon goes missing. Then the clock turns up in the bathroom.</p>'+
 (long?'<p>Some houses come with tenants. They have their own routines, and they’ll be home for every game you play. Whether they help you could depend on how you’ve treated them.</p>':'')+more+'</div></div></section>'

function how(){
 title('How it works')
 main.innerHTML='<div class="howPage"><div class="shell page"><div class="pagehead"><h1>One house, with rules of its own.</h1><p class="lede">A sofa should weigh the same whether you’re arranging a room around it or hiding behind it. Here’s what works today and what comes next.</p></div>'+
 howRow('now','From drawing to house','<p>Import a floor plan and the game finds the walls, doors, windows, rooms and stairs, then puts a roof on top. You can correct any of it before you build.</p>'+a('guide/generator','See how it reads a plan','btn outline','ScanLine'),'<a class="teaser" href="#farmhouse" aria-label="Watch the Modern Farmhouse demo">'+photo('plan1','Farmhouse main floor')+photo('house','Modern Farmhouse exterior')+'<span>'+icon('ScanLine')+' Modern Farmhouse</span></a>')+
 howRow('now','Rooms that fit themselves','<p>Name a room Kitchen in a house you’ve imported, and cabinets, counters and appliances fit around its doors and windows. Bathrooms do the same.</p><p>Choose a few finishes you love, and the game can match the rest to one of twelve styles.</p>'+a('studio','Try the kitchen styles','btn outline','Palette'),'<figure class="howPic">'+photo('kitchen-04','A fitted kitchen in the Craftsman style')+'</figure>',true)+
 howRow('proto','Everything has weight','<p>A chair flies across the room. A sofa has to be dragged by one end, and the floor you chose decides how well it slides. Tall pieces tip over, light ones stack, and heavy ones can hold a doorway.</p>'+dragChart(),clip('drag','Dragging a sofa across the living room'))+
 howRow('proto','The house gives you away','<p>Light makes you easier to see, and every step makes a sound. Crouch behind the sofa, shut the door or sneak past.</p><p class="next">'+state('later')+'Carpet that softens your footsteps, curtains that hide you and lamps you can switch off.</p>',stepRings(),true)+
 '<section class="howModes"><div class="howCopy">'+state('later')+'<h2>Every game plays by the house’s rules</h2><p>Your furniture and finishes keep the same properties wherever you play. Each game mode picks the ones that matter.</p></div>'+rulePicker()+'</section></div>'+
 tenants('',true)+'</div>'
 stopViewer=watchClips()
}
