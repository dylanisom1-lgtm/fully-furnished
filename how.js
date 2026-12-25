// The How it works page: every system in the house, and how far along it is.
// Change a state here when the game changes: now, proto or later.
const STATES={now:'In the game',proto:'In the Nightwatch prototype',later:'Planned'}
const state=s=>'<span class="state '+s+'">'+STATES[s]+'</span>'
const SYSTEMS=[
 ['plan','now','From drawing to house','Import a floor plan and walk through it.'],
 ['rooms','now','Rooms that fit themselves','Kitchens and bathrooms arrange themselves around your doors and windows.'],
 ['weight','proto','Weight','Throw a chair, drag a sofa, tip a dresser.'],
 ['sound','proto','Sound','Every step gives you away. Running is worse.'],
 ['power','later','Light and power','Lose the lights and someone has to find the circuit box.'],
 ['fire','later','Fire','It spreads. So do the ridiculous ways to put it out.'],
 ['water','later','Water','It always finds its way downstairs.'],
 ['stuff','later','Breaking and storage','Mend a vase, hide in a wardrobe, regret a closet.']
]
const systemList=()=>'<ol class="systemList">'+SYSTEMS.map(([id,s,name,line])=>'<li><a href="#how/'+id+'"><span class="sysName">'+name+'</span><span class="sysLine">'+line+'</span>'+state(s)+'</a></li>').join('')+'</ol>'
const howRow=(id,s,h,text,picture,flip)=>'<section class="howRow'+(flip?' flip':'')+'" id="sys-'+id+'"><div class="howCopy">'+(s?state(s):'')+'<h2>'+h+'</h2>'+text+'</div>'+picture+'</section>'
const MEETINGS=[['Fire and water','Steam fills the room, and nobody can see a thing.'],['Water and power','The room goes dark. If you were standing in it, you get very tall hair.'],['Water and weight','A wet floor halves the work of moving a piano. You’ll slide too.'],['Fire and food','The pantry makes popcorn, loudly.'],['Broken glass and sound','Every step crunches.'],['Darkness and the plant','It starts talking.']]
// The teaser. Something in the fireplace opens its eyes now and then.
const eye=(x,side)=>'<g transform="translate('+x+' 508)"><g class="lid"><path d="M-11 1C-8-8 5-10 11-2C8 7-5 9-11 1Z" transform="scale('+side+' 1)"/><ellipse class="slit" rx="1.5" ry="6.2"/></g></g>'
const tenants=(more='')=>'<section class="tenants"><svg class="hearth" viewBox="0 0 1280 672" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A dark fireplace at night, with two eyes looking out of it"><image href="'+artUrl('hearth')+'" width="1280" height="672"/>'+eye(622,1)+eye(662,-1)+'</svg>'+
 '<div class="shell"><div class="tenantWords"><div class="kicker">The living house</div><h2>You’re not the only one who lives here.</h2><p>First a spoon goes missing. Then the clock turns up in the bathroom. Some houses come with tenants, and they have opinions about you.</p>'+state('later')+more+'</div></div></section>'
function how(part){
 title('How it works')
 main.innerHTML='<div class="howPage"><div class="shell page"><div class="pagehead"><h1>One house, with rules of its own.</h1><p class="lede">A sofa weighs the same whether you’re decorating around it or hiding behind it. The house takes its rules seriously, and nothing else.</p></div>'+systemList()+
 howRow('plan','now','From drawing to house','<p>Import a floor plan and the game finds the walls, doors, windows, rooms and stairs, then puts a roof on top. You can correct any of it before you build.</p>'+a('guide/generator','See how it reads a plan','btn outline','ScanLine'),'<a class="teaser" href="#farmhouse" aria-label="Watch the Modern Farmhouse demo">'+photo('plan1','Farmhouse main floor')+photo('house','Modern Farmhouse exterior')+'<span>'+icon('ScanLine')+' Modern Farmhouse</span></a>')+
 howRow('rooms','now','Rooms that fit themselves','<p>Name a room Kitchen in a house you’ve imported, and cabinets, counters and appliances fit around its doors and windows. Bathrooms do the same.</p><p>Choose a few finishes you love, and the game can match the rest to one of twelve styles.</p>'+a('studio','Try the kitchen styles','btn outline','Palette'),'<figure class="howPic">'+photo('kitchen-04','A fitted kitchen in the Craftsman style')+'</figure>',true)+
 howRow('weight','proto','Everything has weight','<p>A chair flies across the room. A sofa has to be dragged by one end. Tall pieces tip over, light ones stack, and heavy ones can hold a doorway.</p><p>In Studio you can move anything you like. In Nightwatch, you’re only as strong as a person.</p>',clip('drag','Dragging a sofa across the living room'))+
 howRow('sound','proto','Your floors talk about you','<p>Every step makes a sound, and running carries further than sneaking. Your floor already decides how hard a sofa is to drag.</p><p class="next">'+state('later')+'Footsteps that change with the floor, so soft floors keep you quiet and hard ones give you away. A washing machine that covers your noise. One squeaky board you’ll learn to step over.</p>',floorToy(),true)+
 '<section class="howWide" id="sys-power"><div class="howCopy">'+state('later')+'<h2>Find the circuit box</h2><p>Each room has its own switch, and nobody ever labeled them properly. Run too many appliances or let water reach the wrong lamp, and a room goes dark. You decide where the box goes when you build. The far end of the basement will seem fine at the time.</p></div>'+fuseBox()+'</section>'+
 '<section class="howWide" id="sys-fire"><div class="howCopy">'+state('later')+'<h2>Put it out with whatever’s handy</h2><p>Fire jumps between things that sit close together, and soft things catch first. The house itself never burns. This little room runs at double speed.</p></div>'+fireToy()+'</section>'+
 howRow('water','later','Water goes downstairs','<p>A forgotten tap fills the tub, then the bathroom, then whatever is underneath. Turn it off, mop up or wait for it to dry.</p><p>Everything in the house can be on fire, wet, powered, loud, lit or broken. The fun starts when two of those meet.</p>'+a('living','See one tap ruin an evening','btn outline','Eye'),'<dl class="meetings">'+MEETINGS.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>')+
 '<section class="howWide" id="sys-stuff"><div class="howCopy">'+state('later')+'<h2>Things break. Things get put away.</h2></div><div class="three"><div><h3>Mending shows</h3><p>Glue the vase back together and the cracks stay visible. You can keep it like that or replace it.</p></div><div><h3>Closets remember</h3><p>Stuff a closet too full and it empties itself on whoever opens it next. That can be an accident.</p></div><div><h3>You fit in the wardrobe</h3><p>Big furniture hides you. You can see out through the crack, but not behind you.</p></div></div></section>'+
 '<section class="howNext"><h2>Every game plays by the same rules.</h2><p>Each game mode picks the parts of the house that matter, then adds something of its own.</p>'+a('modes','See the game modes','btn','Gamepad2')+'</section></div>'+
 tenants(a('living','Meet the tenants','btn'))+'</div>'
 setCut($('.fuse'),{on:'hearthLit'})
 const stopClips=watchClips(),stopToys=startToys()
 stopViewer=()=>{stopClips();stopToys()}
 if(part)requestAnimationFrame(()=>$('#sys-'+part)?.scrollIntoView())
}
