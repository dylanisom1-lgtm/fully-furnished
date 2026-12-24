// The floor plan demo: a full-screen recording with the three steps laid over it.
// To change the recording, replace floorplan.mp4 in the clips folder, save its first frame as demo-open.webp with the artwork
// and set the second at which each step begins.
const DEMO_STEPS=[
 [0,'Select the floor sheets','In the desktop game, open Properties and choose Import blueprint. Check the order of the floors.'],
 [5.6,'Set the scale','Measure one wall you know. Check the walls, openings and room names, and that the stairs line up.'],
 [25.05,'Build and walk','Build the house and walk through it to catch missing doors. Add finishes and furniture in Studio.']
]
function farmhouse(){
 title('Floor plan demo')
 main.innerHTML='<div class="night demo"><section class="nightHero"><div class="heroFilm"><video muted loop autoplay playsinline preload="auto" poster="'+artUrl('demo-open')+'" src="'+clipUrl('floorplan')+'" aria-hidden="true" tabindex="-1"></video></div>'+
 '<div class="shell heroWords"><div class="demoTop"><div><div class="kicker">Floor plan demo</div><h1>Modern Farmhouse</h1><p class="lede">Watch the game turn two floor plans into a house you can furnish and walk through.</p></div>'+
 '<div class="actions">'+(GUIDE_LIVE?a('guide/import','Read the import guide','btn','BookOpen'):'')+a('guide/generator','See how it reads a plan',GUIDE_LIVE?'btn outline':'btn','ScanLine')+ib('film','Pause','Pause background video')+'</div></div>'+
 '<ol class="demoSteps">'+DEMO_STEPS.map(([,name,text],i)=>'<li><button type="button" data-step="'+i+'"><span class="demoBar"><i></i></span><b>'+(i+1)+'</b><span class="demoText"><strong>'+name+'</strong><span>'+text+'</span></span></button></li>').join('')+'</ol></div></section></div>'
 document.body.classList.add('onNight')
 const stopHero=nightHero(false),stopSteps=demoSteps()
 stopViewer=()=>{stopSteps();stopHero();document.body.classList.remove('onNight')}
}
// The current step lights up as the recording plays. Choosing a step jumps to its part.
function demoSteps(){
 const video=$('.heroFilm video'),keys=$$('[data-step]')
 const show=()=>{
  const now=video.currentTime,step=DEMO_STEPS.findLastIndex(([from])=>now>=from-.05)
  keys.forEach((b,i)=>{
   const from=DEMO_STEPS[i][0],to=DEMO_STEPS[i+1]?.[0]??video.duration
   b.classList.toggle('current',i===step)
   if(i===step)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')
   $('i',b).style.transform='scaleX('+(i<step?1:i>step||!to?0:Math.min(1,Math.max(0,(now-from)/(to-from)))).toFixed(4)+')'
  })
 }
 keys.forEach((b,i)=>b.onclick=()=>{video.currentTime=DEMO_STEPS[i][0];video.dataset.held='';if(video.paused)$('[data-action="film"]').click();show()})
 video.ontimeupdate=video.onseeked=show
 show()
 return ()=>{video.ontimeupdate=video.onseeked=null}
}
