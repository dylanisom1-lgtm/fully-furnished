// Navigation and grouping are keyed to the names in the exported score table.
const FINISH_AREAS=[
 ['Kitchen','kitchen','Cabinets, counters and appliances'],
 ['Bathroom','bath','Baths, sinks and fixtures'],
 ['Flooring','walk','Boards, tile and patterns'],
 ['Lighting','lights','Ceiling lights, lanterns and metals'],
 ['Walls and ceilings','joinery','Paint, paneling and ceiling forms'],
 ['Trim and built-ins','bookcases','Moldings, fireplaces and shelves'],
 ['Stairs','farmstairs','Flights, railings and treads'],
 ['Interior doors','studydoors','Panel designs and door types'],
 ['Roof','aerial','Shape, pitch and roof coverings'],
 ['Exterior walls','approach','Siding, trim and shutters'],
 ['Windows','windows','Frames, grilles and glazing'],
 ['Exterior doors','doors','Entries, patio and garage doors'],
 ['Outdoor living','patio','Porches, decks and railings']
].map(([name,image,summary],i)=>({name,image,summary,section:i<8?'Interiors':'Exteriors',slug:name.toLowerCase().replaceAll(' ','-')}))
const areaByName=name=>FINISH_AREAS.find(s=>s.name===name)
const areaLink=name=>'catalogue/finishes/'+areaByName(name).slug
const areaCount=(n,unit='finish')=>n+' '+(n===1?unit:unit==='finish'?'finishes':unit+'s')
function finishTools(){
 return searchBox('Search finishes')+(saving?options('','category',FINISH_AREAS.map(x=>x.name),'All areas'):'<div class="narrowOnly">'+options('','category',FINISH_AREAS.map(x=>x.name),'All areas')+'</div>')+
  '<span id="kindSelect"></span>'+options('','style',STYLES.map(x=>[x.n,x.name]),'Any style')
}
function finishResults(data){
 const isHome=!saving&&!filter.category&&!filter.q.trim()
 const root=$('.listing'),counter=$('#resultsCount'),list=$('#resultList')
 root.classList.toggle('choosing',isHome)
 $('#listTitle').textContent=saving?'':isHome?'Finishes':filter.category||'Search results'
 const families=FINISH_AREAS.map(x=>x.name)
 const styleSet=inv.finishes.filter(x=>filter.style===''||x.affinity?.[filter.style]>=2)
 const available=styleSet.filter(x=>(!filter.category||filter.category===x.area)&&(!saving||saved.has(x.key)))
 const elements=unique(available,x=>x.group)
 if(filter.kind&&!elements.includes(filter.kind))filter.kind=''
 $('#kindSelect').innerHTML=!isHome?options('','kind',elements,'Every type'):''
 const style=filter.style===''?'':STYLES[Number(filter.style)]?.name
 if(style)data=data.filter(x=>x.affinity?.[filter.style]>=2)
 if(filter.kind)data=data.filter(x=>x.group===filter.kind)
 const n=data.length
 counter.textContent=saving&&!n?'':areaCount(n)+(style?' that suit '+style:'')
 if(isHome){
  list.className='areaIndex'
  list.innerHTML=['Interiors','Exteriors'].map(section=>{
   let cards=FINISH_AREAS.filter(x=>x.section===section).map(s=>{
    const n=data.filter(x=>x.area===s.name).length
    if(!n)return ''
    return a(areaLink(s.name),'<div class="areaArt">'+photo(s.image,'')+'</div><h3>'+s.name+'</h3><p>'+s.summary+'</p>','areaCard area-'+s.slug)
   }).join('')
   return cards?'<section><h2 class="areaTitle">'+section+'</h2><div class="areaGrid">'+cards+'</div></section>':''
  }).join('')
 }else if(n){
  // Never interleave product families, including in saved items and global search.
  list.className='finishGroups'
  const groups=new Map()
  for(let item of data){
   const id=item.area+' / '+item.group
   if(!groups.has(id))groups.set(id,[])
   groups.get(id).push(item)
  }
  const ordered=[...groups.values()].sort((a,b)=>families.indexOf(a[0].area)-families.indexOf(b[0].area))
  list.innerHTML=ordered.map(items=>{
   const x=items[0],area=!filter.category?(saving?escapeText(x.area):a(areaLink(x.area),escapeText(x.area)))+' / ':''
   if(style)items.sort((a,b)=>b.affinity[filter.style]-a.affinity[filter.style])
   return '<section class="finishGroup"><div class="family"><h3>'+area+escapeText(x.group)+'</h3></div><div class="cards">'+items.map(itemCard).join('')+'</div></section>'
  }).join('')
 }else{
  const noSaved=saving&&!Array.from(saved).some(k=>refs[k]?.type==='finishes')
  list.className=''
  list.innerHTML='<div class="empty">'+icon(noSaved?'Heart':'Search',32)+'<h3>'+(noSaved?'No saved finishes yet':'No matching finishes')+'</h3><p>'+(noSaved?'Use the heart on any finish to keep it here.':'Try a different search or clear your filters.')+'</p>'+(noSaved?a('catalogue/finishes','Choose a category','btn'):keybtn('clear','Show everything','btn'))+'</div>'
 }
 history.replaceState({...history.state,filter:{...filter},type:catalogType},'')
}
