// The floor plan walkthrough. The marks are drawn from the farmhouse layout in example.js over its original sheet.
const TRACE={width:1830,height:1197,scale:13.44,x:1.5,y:160}
const traceSteps=()=>{
 const f=FLOORS[0],windows=f.openings.filter(o=>o[1]).length
 return [
  ['Drawing','The page','The game sees a picture, just as you do. Any measurements printed on it are there for you to check against. The game doesn’t read them.'],
  ['Walls','Find the walls','Long, dark lines become walls. First the game closes the outside edge, then it works inward. This floor has '+f.walls.length+' inside walls.'],
  ['Openings','Find the gaps','A break in a wall could be a door, a window or an open passage. Door swings, glass lines and garage tracks help tell them apart. Here it marked '+windows+' windows in blue and '+(f.openings.length-windows)+' doors and passages in orange.'],
  ['Rooms','Name the rooms','The game reads the words on the page and matches them to a room type. If there’s no Kitchen label, a stove near a fridge is a good clue.'],
  ['Stairs','Spot the stairs','Evenly spaced lines suggest a flight of stairs. The game needs to find a match on the next floor before it connects them.']]
}
function traceMarks(){
 const f=FLOORS[0],px=(x,z)=>[TRACE.x+x*TRACE.scale,TRACE.y+z*TRACE.scale],n=v=>Math.round(v*10)/10
 const line=(x,z,X,Z,cls='')=>{const [p,q]=px(x,z),[r,s]=px(X,Z);return '<line '+(cls?'class="'+cls+'" ':'')+'x1="'+n(p)+'" y1="'+n(q)+'" x2="'+n(r)+'" y2="'+n(s)+'"/>'}
 const host={}
 f.walls.forEach(w=>host[w[0]]=w.slice(1,5))
 f.edge.forEach((p,i)=>host[100+i]=[...p,...f.edge[(i+1)%f.edge.length]])
 const openings=f.openings.map(([id,glass,at,width])=>{
  const [x,z,X,Z]=host[id],flat=Math.abs(z-Z)<Math.abs(x-X),start=flat?Math.min(x,X):Math.min(z,Z)
  // Positions run along the wall's centerline, which starts .26 ft inside an outer corner.
  const mid=start+at+(id<1000?.26:0),a=mid-width/2,b=mid+width/2
  return flat?line(a,z,b,z,glass?'glass':'gap'):line(x,a,x,b,glass?'glass':'gap')
 }).join('')
 // Small shifts, in feet, keep close labels from covering each other.
 const shift={0:[0,5],16:[2,2.6],17:[-1,-2]}
 const nice={Saferoom:'Safe room',Greatroom:'Great room'}
 return '<svg viewBox="0 0 '+TRACE.width+' '+TRACE.height+'" aria-hidden="true"><g data-layer="1"><polygon points="'+f.edge.map(p=>px(...p).map(n).join()).join(' ')+'"/>'+f.walls.map(w=>line(...w.slice(1,5))).join('')+'</g><g data-layer="2">'+openings+'</g><g data-layer="3">'+
  f.labels.map(([t,x,z],i)=>{const [p,q]=px(x+(shift[i]?.[0]||0),z+(shift[i]?.[1]||0)),name=nice[t]||t,w=name.length*13.5+30;return '<g><rect x="'+n(p-w/2)+'" y="'+n(q-20)+'" width="'+n(w)+'" height="40" rx="8"/><text x="'+n(p)+'" y="'+n(q+8.5)+'">'+name+'</text></g>'}).join('')+'</g><g data-layer="4">'+
  f.treads.map(([,x,z,X,Z])=>{const [p,q]=px(x,z);return '<rect x="'+n(p)+'" y="'+n(q)+'" width="'+n((X-x)*TRACE.scale)+'" height="'+n((Z-z)*TRACE.scale)+'" rx="5"/>'}).join('')+'</g></svg>'
}
function traceView(step=0){
 const steps=traceSteps(),[,name,text]=steps[step]
 const box=$('#trace')
 $('.traceStage',box).dataset.step=step
 $('.traceNote',box).innerHTML='<span>'+(step+1)+' of '+steps.length+'</span><h3>'+name+'</h3><p>'+text+'</p>'
 $$('[data-action^="trace:"]',box).forEach(b=>{
  if(b.dataset.nav){const to=step+Number(b.dataset.nav);b.disabled=to<0||to>=steps.length;b.dataset.action='trace:'+to}
  else b.setAttribute('aria-pressed',b.dataset.action==='trace:'+step)
 })
}
function walkthrough(g){
 const row=(n,title,text,art,flip)=>'<section class="walkRow'+(flip?' flip':'')+'"><div><span class="walkNo">'+n+'</span><h2>'+title+'</h2>'+text.map(t=>'<p>'+t+'</p>').join('')+'</div>'+art+'</section>'
 const pic=(file,alt,cap)=>still(file,alt,cap)
 main.innerHTML='<div class="shell page walk">'+crumbs([['home','Home'],GUIDE_LIVE?['guide','Field guide']:['farmhouse','Floor plan demo'],['',g.name]])+heading('Floor plan generator',g.name,'Follow the Modern Farmhouse from two sheets of line drawings to a house you can walk through.')+
 '<section id="trace"><div class="seg traceTabs">'+traceSteps().map((s,i)=>keybtn('trace:'+i,s[0])).join('')+'</div><div class="traceStage" data-step="0">'+photo('plan1','Main floor plan of the Modern Farmhouse',true)+traceMarks()+'</div><div class="traceFoot"><div class="traceNote" aria-live="polite"></div><div class="row">'+ib('trace:0','ChevronLeft','Previous step','','data-nav="-1"')+ib('trace:1','ChevronRight','Next step','','data-nav="1"')+'</div></div></section>'+
 '<div class="walkRows">'+
 row(6,'Check the size',['The game estimates scale from clues such as wall thickness, door widths and stair spacing. A drawing with unusual proportions can throw it off.','So measure one wall you know. Your measurement replaces the estimate and stays fixed. Check a second wall across the plan to be sure.'],pic('guide-roommap','The import screen with mapped rooms','The import screen lists each room it found. Click one to change it.'))+
 row(7,'Stack the floors',['Next, the upper floor has to sit in the right place on the lower one. Matching walls, stairs and chimneys show where it goes.','If the match looks wrong, pin the same corner on both sheets.'],pic('walk-upper','The upper floor of the farmhouse in Plan','The farmhouse’s upper floor, ready to line up with the one below.'),true)+
 row(8,'Join the stairs',['A stair drawn on both floors becomes one flight. The game cuts the opening, sets the steps and adds the railings.','It handles straight stairs and ones that turn back at a landing. Spiral and winding stairs aren’t supported yet.'],pic('farmstairs','The main stair in the farmhouse','The main stair turns at a landing.'))+
 row(9,'Add the outside spaces',['Thin lines outside the walls can be porches, decks or balconies. The game looks for posts, railings and boards to work out which.','It can follow a curved balcony or a deck with angled corners.'],'<div class="walkPair">'+pic('guide-balcony','A curved balcony on columns','A curved balcony from another plan.')+pic('guide-deck','An angled deck with a pavilion','A deck with angled corners and a pavilion.')+'</div>',true)+
 row(10,'Put a roof on it',['A floor plan rarely shows the roof, so the game makes a reasonable guess from the shape of the house. It chooses gables, hips or a mix and works out where the slopes meet.','If you know what the roof should look like, pick the type yourself or draw each section.'],pic('walk-house','The finished Modern Farmhouse exterior','The finished farmhouse.'))+
 '</div>'+
 (GUIDE_LIVE?'<section class="lesson walkTips"><h3>Before you import</h3><div class="tipGrid">'+[
  ['Good plans','Straight, clean and one floor to a sheet. PDF, PNG, JPEG, BMP and TIFF files up to 100 MB all work.'],
  ['Two floors on one page','Add a second copy of the page and crop each copy to one floor.'],
  ['Phone photos','Use a flat scan if you can. The game can turn a sideways page but can’t fix one photographed at an angle.'],
  ['Always walk it','Check every door and stair in Walk. The result is a game model. Don’t use it to plan real construction.']].map(([h,t])=>'<div><h4>'+h+'</h4><p>'+t+'</p></div>').join('')+'</div></section>':'')+
 '<section class="section"><div class="actions flat">'+a('farmhouse','Watch the farmhouse being built','btn','CirclePlay')+(GUIDE_LIVE?a('guide/import','Import your own plan','btn outline','ScanLine')+a('guide/fixes','Fix a problem','btn outline','Wrench'):'')+'</div></section></div>'
 traceView(0)
}
