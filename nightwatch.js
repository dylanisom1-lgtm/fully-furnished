// The Nightwatch page: a full-screen opening video, then four short sections.
// To change the opening, replace nightwatch.mp4 in the clips folder and save its first frame as nw-open.webp with the artwork.
// The recording has no sound. If a later one does, set this to true to show the sound button.
const FILM_SOUND=false
// Each short clip has a video in the clips folder and a poster image named clip-<name>.
const artUrl=file=>'art/'+file+'.webp'
const clipUrl=name=>'clips/'+name+'.mp4'
const calm=matchMedia('(prefers-reduced-motion: reduce)')
const clip=(name,label,caption='')=>'<figure class="clip"><div class="clipFrame"><video muted loop playsinline preload="none" poster="'+artUrl('clip-'+name)+'" data-clip="'+name+'" aria-label="'+escapeText(label)+'"></video>'+
 '<button type="button" class="clipBtn" data-action="clip" aria-label="Play clip: '+escapeText(label)+'">'+icon('Play',18)+'</button></div>'+(caption?'<figcaption>'+caption+'</figcaption>':'')+'</figure>'
const still=(file,alt,caption='')=>'<figure class="clip"><button type="button" class="clipFrame zoomable" data-action="zoom:'+file+'" data-title="'+escapeText(alt)+'">'+photo(file,alt)+'<span class="zoomHint">'+icon('Maximize2',16)+'</span></button>'+(caption?'<figcaption>'+caption+'</figcaption>':'')+'</figure>'
const keyTable=()=>'<div class="keyGroups">'+NIGHT_KEYS.map(([name,rows])=>'<section><h3>'+name+'</h3><dl>'+rows.map(([k,v])=>'<div><dt><kbd>'+k+'</kbd></dt><dd>'+v+'</dd></div>').join('')+'</dl></section>').join('')+'</div>'
function nightwatch(g){
 const pounds=id=>weight(refs['furniture/'+id])
 const facts=rows=>'<dl class="nightList">'+rows.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'
 main.innerHTML='<div class="night"><section class="nightHero"><div class="heroFilm"><video muted loop autoplay playsinline preload="auto" poster="'+artUrl('nw-open')+'" src="'+clipUrl('nightwatch')+'" aria-hidden="true" tabindex="-1"></video></div>'+
 '<div class="shell heroWords"><div class="kicker">Prototype &nbsp; / &nbsp; '+g.type+'</div><h1>'+g.name+'</h1><p class="lede">'+g.lead+'</p></div>'+
 '<div class="heroKeys">'+ib('film','Pause','Pause background video')+(FILM_SOUND?ib('filmSound','VolumeOff','Turn sound on'):'')+'</div>'+
 '<button type="button" class="heroDown" data-action="nightDown" aria-label="Scroll to the page">'+icon('ChevronDown',26)+'</button></section>'+
 '<div class="nightBody" id="nightBody"><div class="shell">'+
 '<section class="nightRow"><div class="nightCopy"><h2>Everything has weight</h2><p>Each piece you place has its own physics. A chair will fly across the room. A sofa has to be dragged by one end, and it takes its time.</p>'+
 facts([['Dining chair',pounds('dining_chair_02')],['Dresser',pounds('home_chest_o83')],['Three-seat sofa',pounds('it_sofa_033')]])+'</div>'+clip('drag','Dragging a sofa across the living room')+'</section>'+
 '<section class="nightRow flip"><div class="nightCopy"><h2>They push back</h2><p>A dresser against the door buys you time. It won’t keep them out. Zombies can shove through a barricade and whatever else is in their way.</p></div>'+clip('barricade','The player pushes a dresser against a bedroom door, then a zombie shoves it aside and comes in')+'</section>'+
 '<section class="nightRow"><div class="nightCopy"><h2>They go for the lights</h2><p>You need light to see what’s in the room with you. Zombies will knock out the lamps, and then you’re aiming in the dark.</p><p>Each shot lights the room for a moment. Make it count.</p></div>'+clip('dark','A zombie knocking out two lamps, leaving the living room dark')+'</section>'+
 '<section class="nightRow flip"><div class="nightCopy"><h2>Aim for the head</h2><p>Where you hit a zombie matters.</p>'+
 facts([['Head','Kills it'],['Knee','Drops it to the floor, still crawling'],['Body','Won’t kill it']])+'</div>'+clip('garage','Shooting a zombie in the knee, then in the head')+'</section>'+
 '</div></div></div>'+
 '<div class="shell page nightEnd"><div class="nightMore"><div><p>Nightwatch runs in one test house for now. The plan is to play it in any floor plan you import.</p><p>Nightwatch is a prototype, so rules and controls may change. It contains zombie violence and blood. You can turn the blood off.</p></div>'+(GUIDE_LIVE?'<div class="actions flat">'+a('guide/survival','Survival guide and controls','btn','BookOpen')+a('guide/barricade','Build a barricade','btn outline','ShieldHalf')+'</div>':'')+'</div>'+
 '<section class="section divider">'+blockTitle('More ways to play')+'<div class="guidegrid">'+[1,2,3].map(i=>gameCard(GAMES[(GAMES.indexOf(g)+i)%GAMES.length])).join('')+'</div></section></div>'
 document.body.classList.add('onNight')
 const stopClips=watchClips(),stopHero=nightHero()
 stopViewer=()=>{stopClips();stopHero();document.body.classList.remove('onNight')}
}
// The film drifts slower than the page and the title rises ahead of it. The sections slide up over both.
function nightHero(fade=true){
 const hero=$('.nightHero'),film=$('.heroFilm'),video=$('.heroFilm video'),words=$('.heroWords'),play=$('[data-action="film"]')
 let frame=0,held=false
 const show=()=>{const on=!video.paused,label=on?'Pause background video':'Play background video';play.innerHTML=icon(on?'Pause':'Play');play.setAttribute('aria-label',label);play.title=label}
 const move=()=>{
  frame=0
  const h=hero.offsetHeight,y=Math.min(Math.max(scrollY,0),h),t=y/h
  if(calm.matches){film.style.transform=words.style.transform='';words.style.opacity='';return}
  film.style.transform='translate3d(0,'+(y*.42).toFixed(1)+'px,0) scale('+(1.04+t*.1).toFixed(4)+')'
  words.style.transform='translate3d(0,'+(y*.16).toFixed(1)+'px,0)'
  if(fade)words.style.opacity=Math.max(0,1-t*1.5).toFixed(3)
 }
 const onScroll=()=>{if(!frame)frame=requestAnimationFrame(move)}
 const start=()=>{autoplay(video)}
 video.onplay=video.onpause=show
 play.onclick=()=>{held=!video.paused;video.dataset.held=held?'1':'';held?video.pause():start()}
 if(FILM_SOUND)$('[data-action="filmSound"]').onclick=e=>{
  const b=e.currentTarget;video.muted=!video.muted
  const label=video.muted?'Turn sound on':'Turn sound off';b.innerHTML=icon(video.muted?'VolumeOff':'Volume2');b.setAttribute('aria-label',label);b.title=label
  if(!video.muted&&video.paused){held=false;start()}
 }
 const down=$('[data-action="nightDown"]')
 if(down)down.onclick=()=>scrollTo({top:hero.offsetHeight,behavior:calm.matches?'auto':'smooth'})
 const eye=new IntersectionObserver(([x])=>{if(!x.isIntersecting)video.pause();else if(!held)start()},{threshold:.05})
 eye.observe(hero);addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll)
 move();show()
 return ()=>{eye.disconnect();removeEventListener('scroll',onScroll);removeEventListener('resize',onScroll);cancelAnimationFrame(frame);video.pause()}
}
// Every video starts by itself while it is on screen, and each one has a pause button.
// If a browser holds a video back until the visitor does something, their first click, key or touch starts it.
let waiting=new Set
function autoplay(v){const p=v.play();if(p)p.catch(e=>{if(e.name==='NotAllowedError')waiting.add(v)})}
for(const type of ['pointerdown','keydown','touchend'])addEventListener(type,()=>{const list=[...waiting];waiting.clear();for(const v of list)if(v.isConnected&&v.paused&&v.dataset.held!=='1'){const r=v.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)v.play().catch(()=>{})}},{passive:true})
function clipState(v,on){
 const b=v.parentElement.querySelector('.clipBtn'),label=v.getAttribute('aria-label')
 b.innerHTML=icon(on?'Pause':'Play',18);b.setAttribute('aria-label',(on?'Pause':'Play')+' clip: '+label);b.classList.toggle('playing',on)
}
function playClip(v){if(!v.src)v.src=clipUrl(v.dataset.clip);autoplay(v)}
function toggleClip(b){const v=b.parentElement.querySelector('video');if(v.paused){v.dataset.held='';playClip(v)}else{v.dataset.held='1';v.pause()}}
function watchClips(){
 const videos=$$('video[data-clip]')
 videos.forEach(v=>{v.onplay=()=>clipState(v,true);v.onpause=()=>clipState(v,false)})
 const eye=new IntersectionObserver(list=>list.forEach(({target:v,isIntersecting:seen})=>{
  if(!seen)v.pause()
  else if(v.dataset.held!=='1')playClip(v)
 }),{threshold:.35})
 videos.forEach(v=>eye.observe(v))
 return ()=>{eye.disconnect();videos.forEach(v=>v.pause())}
}
