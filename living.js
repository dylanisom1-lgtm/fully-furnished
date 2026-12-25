// The Living house page: who lives there, what they think of you, and what you are to them.
const TENANTS=[
 ['gnome','The gnomes','They live in the basement and collect anything shiny. Nothing they take is gone for good.','Things that sparkle, and leftovers','The cat','Warns you, sets traps for intruders and leaves you a button'],
 ['cat','The cat','It isn’t magical. It’s only a cat, which is worse.','Food, warm spots and gnomes','Loud noises','Brings you gossip about everyone else'],
 ['mimic','The chair','It looks like the others. Count your dining chairs now and then.','Being sat on','Being moved','Bites burglars and holds still for you'],
 ['dragon','The dragon','He lives in the fireplace and thinks the house is his. The rent is a matter of opinion.','Warmth and treasure','Thieves, which includes the gnomes','Puts out fires by eating them'],
 ['plant','The plant','It listens all day and only talks in the dark.','Secrets','Bright lights','Tells you who took the spoon']
]
const portrait=id=>'<svg class="portrait awake" viewBox="0 0 120 120" aria-hidden="true">'+(id==='dragon'?R(0,0,120,120,'#150c08')+'<ellipse cx="60" cy="104" rx="60" ry="42" fill="#7a3a12" opacity=".7"/><g class="dragonEyes" style="opacity:1" transform="translate(-896 -478)">'+D('M925 536q10-13 22-5-3 13-22 5zM987 536q-10-13-22-5 3 13 22 5z','#f2b552')+LN('M936 527v10M976 527v10','#160b02',2.5)+'</g>':id==='plant'?R(0,0,120,120,'#17363a')+'<g transform="translate(60 108) scale(1.22)">'+D('M-14-24h28l-4 24h-20z','#c65b3a')+D('M0-24q-22-12-20-42 20 10 20 42zM0-24q22-12 20-46-20 14-20 46zM0-24q-7-30 1-58 9 28-1 58z','#4f9468')+'<circle cx="-6" cy="-41" r="2.4" fill="#fff3c4"/><circle cx="7" cy="-41" r="2.4" fill="#fff3c4"/></g>':R(0,0,120,120,{gnome:'#d9c08a',cat:'#c9a58a',mimic:'#a9c0b4'}[id])+'<g transform="translate('+(id==='cat'?58:60)+' '+(id==='cat'?98:106)+') scale('+({gnome:1.6,cat:1.75,mimic:1.4}[id])+')">'+CAST_ART[id]+'</g>')+'</svg>'
const FEELINGS=[
 ['Cross',18,'He hides when he sees you. Your keys are in the freezer.','He ties your shoelaces together.','He keeps to himself. If the hallway looks empty, look down.'],
 ['Unsure',50,'He goes about his business and keeps one eye on you.','He watches from behind a chair leg.','He looks after his own hoard first.'],
 ['Fond',86,'He leaves you a button. It’s a very good button.','There’s something shiny in your coat pocket.','He runs to warn you, then strings a lamp cord across the hall.']
]
const trustBox=()=>'<div class="trust"><div class="seg" role="group" aria-label="How the gnome feels about you">'+FEELINGS.map(([n],i)=>keybtn('trust:'+i,n,'','','aria-pressed="'+(i===1)+'"')).join('')+'</div><div class="trustOut" aria-live="polite"></div></div>'
function showTrust(i){
 const [name,n,home,visit,night]=FEELINGS[i],box=$('.trust')
 $$('.seg button',box).forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
 $('.trustOut',box).innerHTML='<div class="trustBar"><i style="width:'+n+'%"></i></div><dl><div><dt>Around the house</dt><dd>'+home+'</dd></div><div><dt>When you visit</dt><dd>'+visit+'</dd></div><div><dt>During Nightwatch</dt><dd>'+night+'</dd></div></dl>'
}
function living(){
 title('The living house')
 main.innerHTML='<div class="livingPage"><section class="livingTop"><div class="shell"><div class="livingHead"><div><h1>The house has a life of its own.</h1></div><div><p class="lede">Some of your houses come with tenants. They keep their own hours, hold their own grudges and carry on whether you’re watching or not.</p>'+state('later')+'</div></div>'+storyBox()+'</div></section>'+
 '<div class="shell page">'+
 '<section class="livingSection"><div class="subhead"><h2>Who lives here</h2><p>The first five. There’s room for more.</p></div><div class="tenantList">'+TENANTS.map(([id,name,line,likes,hates,friend])=>'<article>'+portrait(id)+'<div><h3>'+name+'</h3><p>'+line+'</p></div><dl><div><dt>Likes</dt><dd>'+likes+'</dd></div><div><dt>Can’t stand</dt><dd>'+hates+'</dd></div><div><dt>If it trusts you</dt><dd>'+friend+'</dd></div></dl></article>').join('')+'</div></section>'+
 '<section class="howRow"><div class="howCopy"><h2>They remember how you treat them</h2><p>Leave a gnome something shiny and he warms to you. Raid his hoard and he won’t forget it, though he can be won back. Every tenant keeps its own opinion of you, and of everyone else in the house.</p><p>They’re fair about it. Nobody blames you for a theft unless somebody saw you do it.</p></div>'+trustBox()+'</section>'+
 '<section class="howWide godly"><div class="howCopy"><h2>To them, you’re a god</h2><p>The house is your pocket universe. You’re the reason furniture moves by itself.</p></div><div class="three"><div><h3>From above</h3><p>Reach in and rearrange whatever you like. Lift a piano with one finger. Nothing in there can touch you.</p></div><div><h3>On a visit</h3><p>Step inside and walk around. You still can’t be hurt, but you can be tripped, sneezed on and gossiped about.</p></div><div><h3>During a game</h3><p>Now you’re down there as a person, in the house you built. The piano is heavy, and in some games you can die.</p></div></div></section>'+
 '<section class="howRow friends"><div class="howCopy"><h2>Friends are visiting gods</h2><p>Invite someone over and they can poke at your little world too. Expect flipped switches and moved chairs. One button puts everything back.</p></div><blockquote>The gnomes might adore you and hide from your brother.</blockquote></section>'+
 '<section class="howNext"><h2>Then a game begins.</h2><p>The tenants don’t leave when the zombies arrive, or when you start loading the truck. They’ll be home for all of it.</p>'+a('modes','See the game modes','btn','Gamepad2')+'</section></div></div>'
 tellStory(0,0);showTrust(1)
}
