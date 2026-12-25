// A house at night, cut in half. The systems page uses it for the circuit box, and the Living house page plays short stories in it.
// Each room can be lit or dark. Whoever lives here is drawn once, then moved about by the stories.
const ROOMS={bedroom:[132,204,320,171,'#dcc696'],bath:[464,204,284,171,'#c4d3c6'],study:[760,204,308,171,'#dab58a'],kitchen:[132,395,320,185,'#ecd29b'],hall:[464,395,284,185,'#d3b88c'],living:[760,395,308,185,'#e2bb84'],laundry:[132,600,390,150,'#b3a888'],cellar:[534,600,534,150,'#97896d']}
const R=(x,y,w,h,f,r=0,more='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(r?' rx="'+r+'"':'')+more+'/>'
const D=(d,f,more='')=>'<path d="'+d+'" fill="'+f+'"'+more+'/>'
const LN=(d,c,w=3)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const lampOn='#fff3c4'
const pendant=(x,y,len=26,c='#2d5a48')=>LN('M'+x+' '+y+'v'+len,'#3b3226',2)+D('M'+(x-19)+' '+(y+len+15)+'q3-17 19-17t19 17z',c)+'<circle class="bulb" cx="'+x+'" cy="'+(y+len+17)+'" r="6" fill="'+lampOn+'"/>'
const floorLamp=(x,y,h=92,c='#a9432f')=>LN('M'+x+' '+y+'v-'+h,'#3b3226',3)+D('M'+(x-13)+' '+y+'h26l-4-5h-18z','#3b3226')+D('M'+(x-20)+' '+(y-h+8)+'l9-26h22l9 26z',c)+'<circle class="bulb" cx="'+x+'" cy="'+(y-h+9)+'" r="5" fill="'+lampOn+'"/>'
const things={
 bedroom:pendant(300,204,20)+R(150,313,150,34,'#7c4f2c',4)+R(146,284,10,91,'#5f3b20',3)+R(294,318,9,57,'#5f3b20',3)+R(158,300,136,24,'#f4ead2',8)+R(196,302,99,27,'#3f6d5b',7)+R(161,293,36,16,'#fff9e9',7)+R(352,250,78,125,'#8a5a34',4)+LN('M391 250v125','#5f3b20',2)+'<circle cx="384" cy="314" r="3" fill="#e0b660"/><circle cx="398" cy="314" r="3" fill="#e0b660"/>'+R(208,226,54,38,'#5f3b20',2)+R(213,231,44,28,'#94b2a0')+D('M213 259l15-15 11 8 9-6 9 13z','#3f6d5b'),
 bath:pendant(520,204,14,'#6d8f86')+R(464,318,284,57,'#a9c0b4')+LN('M464 337h284M464 356h284M492 318v19M548 318v19M604 318v19M660 318v19M716 318v19M520 337v19M576 337v19M632 337v19M688 337v19','#c4d3c6',1.5)+R(486,316,44,12,'#f7f5ea',5)+R(500,328,16,47,'#f7f5ea',3)+R(484,236,48,60,'#e9f0ea',24,' stroke="#5b7f74" stroke-width="4"')+
  LN('M727 298v-26q0-9-9-9h-8q-7 0-7 7v5','#c99a4c',5)+D('M590 320h146l-8 41q-3 11-14 11h-102q-11 0-14-11z','#fbf9f0')+R(583,313,160,10,'#fbf9f0',5)+D('M612 371l-5 6h10zM714 371l-5 6h10z','#c99a4c'),
 study:pendant(990,204,16,'#a9432f')+R(778,234,92,141,'#6d4526',2)+[242,278,314,346].map((y,i)=>R(784,y,80,i===3?25:30,'#4d2f19')+[0,1,2,3,4,5,6].map(k=>k===(i*3)%7?'':R(787+k*11,y+(i===3?6:7)+(k*5+i*3)%7,8,(i===3?19:23)-(k*5+i*3)%7,['#a9432f','#3f6d5b','#d9a441','#c9bfa2','#486a86'][(k+i*2)%5])).join('')).join('')+R(908,318,146,9,'#7c4f2c',2)+R(916,327,8,48,'#5f3b20')+R(1038,327,8,48,'#5f3b20')+R(944,300,38,18,'#f4ead2',1)+R(1008,288,8,30,'#3b3226')+R(990,276,44,30,'#3b3226',3),
 kitchen:pendant(330,395,24,'#a9432f')+R(140,430,76,150,'#e9eee6',7)+LN('M140 484h76','#a7b8ab',2)+LN('M206 444v26M206 497v34','#7c9286',4)+R(224,512,216,68,'#3f6d5b',2)+R(220,503,224,10,'#f4ead2',3)+LN('M278 513v67M332 513v67M386 513v67','#2d5a48',2)+R(236,424,64,46,'#3f6d5b',3)+R(372,424,64,46,'#3f6d5b',3)+R(238,484,30,19,'#cfd5d0',4)+D('M390 503q-2-19 14-19t14 19z','#c99a4c')+LN('M396 486q8-12 16 0','#7c4f2c',3)+D('M340 503h32l-4-11h-24z','#c65b3a')+'<circle cx="349" cy="490" r="7" fill="#d9a441"/><circle cx="361" cy="489" r="7" fill="#a9432f"/>',
 hall:pendant(556,395,18)+R(484,446,66,134,'#a9432f',3)+R(492,456,50,42,'#8c3523',2)+R(492,508,50,62,'#8c3523',2)+'<circle cx="541" cy="522" r="4" fill="#e0b660"/>'+R(584,536,74,8,'#7c4f2c',2)+R(589,544,6,36,'#5f3b20')+R(647,544,6,36,'#5f3b20')+D('M611 536q-9-10-3-25h20q6 15-3 25z','#486a86')+LN('M614 511q-8-14-3-24M620 511q0-18 6-26M625 511q8-9 11-19','#3f6d5b',3)+
  R(676,452,54,72,'#8d958f',4)+R(681,457,44,62,'#aab2ab',2)+[0,1,2,3].map(i=>R(687,464+i*13,13,8,'#3b3f3a',1)+R(706,464+i*13,13,8,'#3b3f3a',1)).join('')+LN('M703 452v-57','#6d746e',5),
 living:R(888,432,136,148,'#a85f43',2)+LN('M888 462h136M888 492h22M1002 492h22M888 522h22M1002 522h22M888 552h22M1002 552h22','#8a4931',1.5)+R(878,424,156,13,'#7c4f2c',3)+D('M912 580v-62q0-28 44-28t44 28v62z','#150c08')+LN('M922 574h68M930 566l52-9','#4d2f19',7)+R(776,528,84,34,'#486a86',8)+R(770,504,22,60,'#3b5a74',8)+R(842,514,22,50,'#3b5a74',8)+R(778,562,6,18,'#3b3226')+R(850,562,6,18,'#3b3226')+floorLamp(874,580,104,'#d9a441')+R(938,402,38,22,'#f4ead2',11,' stroke="#5f3b20" stroke-width="4"')+LN('M957 413v-6M957 413l5 3','#3b3226',2),
 laundry:R(150,668,66,82,'#e9eee6',5)+'<circle cx="183" cy="714" r="23" fill="#a9c0b4" stroke="#7c9286" stroke-width="5"/>'+R(158,675,18,7,'#7c9286',2)+R(224,668,66,82,'#e9eee6',5)+'<circle cx="257" cy="714" r="23" fill="#d6ddd4" stroke="#7c9286" stroke-width="5"/>'+pendant(330,600,12,'#8d958f')+R(392,640,110,6,'#5f3b20')+R(392,690,110,6,'#5f3b20')+R(394,640,5,110,'#5f3b20')+R(495,640,5,110,'#5f3b20')+R(406,616,26,24,'#a9432f',3)+R(440,622,18,18,'#486a86',3)+R(466,612,24,28,'#d9a441',3)+R(408,668,34,22,'#c9bfa2',2)+R(452,662,34,28,'#7c4f2c',2),
 cellar:pendant(700,600,12,'#8d958f')+R(552,690,58,60,'#7c5a36',2)+LN('M552 710h58M581 690v60','#5f3b20',2)+R(562,646,44,44,'#8a653d',2)+LN('M562 662h44','#5f3b20',2)+D('M766 750v-102q0-7 7-7h52q7 0 7 7v102z','#6d5230')+LN('M783 645v101M799 645v101M815 645v101','#4d3820',2)+D('M880 750q14-34 40-41 10-17 34-12 26-8 38 14 30 4 40 39z','#c99a4c')+D('M902 748q22-26 50-28 34 0 52 28z','#e0b660')+'<circle cx="930" cy="716" r="6" fill="#f4ead2"/><circle cx="966" cy="712" r="8" fill="#a9432f"/>'+LN('M912 738l28-13M984 740l-18-20','#e9eee6',4)+R(990,720,16,16,'#486a86',2)
}
const gnomeArt=(hat,coat)=>'<g class="gnomeBody"><ellipse cx="0" cy="-1" rx="15" ry="3" fill="#0004"/>'+D('M-12-2q-2-18 12-20 14 2 12 20z',coat)+R(-11,-4,9,5,'#3b2a1c',2)+R(2,-4,9,5,'#3b2a1c',2)+D('M-10-22q0 19 10 21 10-2 10-21z','#f7f0de')+'<circle cx="0" cy="-23" r="4.4" fill="#e7a889"/>'+D('M-13-25q13-7 26 0Q9-47 3-56-9-44-13-25z',hat)+'<circle cx="-5" cy="-24.5" r="1.5" fill="#1d1712"/><circle cx="5" cy="-24.5" r="1.5" fill="#1d1712"/></g>'
const LOOT={clock:'<circle cx="0" cy="-8" r="8" fill="#f4ead2" stroke="#c99a4c" stroke-width="3"/>'+LN('M0-8v-4M0-8l3 2','#3b2a1c',1.5),spoon:LN('M0 0v-13','#dfe5e0',3)+'<ellipse cx="0" cy="-17" rx="4" ry="5.5" fill="#dfe5e0"/>',crown:D('M-10 0v-13l5 6 5-9 5 9 5-6V0z','#e9b93f')+'<circle cx="0" cy="-3" r="2" fill="#a9432f"/>',fish:D('M-10-5q9-9 18 0l6-5v10l-6-5q-9 9-18 0z','#7fa6b8')+'<circle cx="-5" cy="-6" r="1.2" fill="#1d1712"/>'}
const actor=(id,body)=>'<g class="actor" data-actor="'+id+'"><g class="face">'+body+'</g><g class="held"></g></g>'
const CAST_ART={gnome:gnomeArt('#c1452f','#31594b'),gnome2:gnomeArt('#d9a441','#486a86'),
 cat:'<g class="catBody"><ellipse cx="2" cy="-1" rx="24" ry="3" fill="#0004"/>'+LN('M20-8q17-2 13-21','#2b2622',6)+D('M-19-1q-3-22 12-25 25-4 29 25z','#2b2622')+D('M-26-29l2-14 8 7h8l8-7 1 15q-2 13-13 13t-14-14z','#2b2622')+'<circle cx="-18" cy="-29" r="2.6" fill="#e9d36b"/><circle cx="-7" cy="-29" r="2.6" fill="#e9d36b"/></g>',
 mimic:R(-20,-62,8,62,'#8a5a34',3)+D('M-20-62h9q6 0 6 6v26h-15z','#a9432f')+D('M-20-33h44q5 0 5 6v6h-49z','#a9432f')+R(-18,-22,6,22,'#5f3b20',2)+R(19,-22,6,22,'#5f3b20',2)+'<g class="mimicFace">'+D('M-12-21h31l-4 7-4-6-4 7-4-7-4 7-4-7-4 6z','#f7f0de')+'<circle cx="-11" cy="-50" r="2.6" fill="#ffe08a"/><circle cx="-4" cy="-50" r="2.6" fill="#ffe08a"/></g>'}
const tongues=(x,y)=>'<g class="flames" transform="translate('+x+' '+y+')">'+D('M-19 0q-9-15 3-28 1 9 7 11-1-17 10-27 0 15 10 22 2-5 1-10 13 14 5 32z','#e98a2e')+D('M-10 0q-5-9 3-17 1 6 5 7 0-9 5-14 2 12 7 14 2 5-1 10z','#ffd873')+'</g>'
const drops=(x,y,h,n=3)=>Array.from({length:n},(_,i)=>'<path class="drop" style="--fall:'+h+'px;animation-delay:'+(-i*.5)+'s" d="M'+x+' '+y+'q-4 7 0 10 4-3 0-10z" fill="#8fc4d6"/>').join('')
const talk=(x,y,flip=1)=>'<g class="talk" transform="translate('+x+' '+y+') scale('+flip+' 1)">'+D('M0 0l-9-14h-2q-9 0-9-9v-9q0-9 9-9h30q9 0 9 9v9q0 9-9 9H7z','#fffaf0')+'<circle cx="-7" cy="-28" r="3" fill="#143e31"/><circle cx="4" cy="-28" r="3" fill="#143e31"/><circle cx="15" cy="-28" r="3" fill="#143e31"/></g>'
function cutaway(label){
 const room=([id,[x,y,w,h,c]])=>'<g class="cutRoom" data-room="'+id+'">'+R(x,y,w,h,c)+(id==='bath'||id==='study'||id==='bedroom'?'':'')+'<g>'+things[id]+'</g>'+R(x,y+h-5,w,5,id==='laundry'||id==='cellar'?'#6b6047':'#7c4f2c')+R(x,y,w,h,'url(#cutGlow)',0,' class="glow"')+R(x,y,w,h,'#07181d',0,' class="shade"')+'</g>'
 return '<svg class="cutaway" viewBox="60 14 1080 776" role="img" aria-label="'+escapeText(label)+'"><defs><radialGradient id="cutGlow" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff1bd" stop-opacity=".62"/><stop offset=".7" stop-color="#fff1bd" stop-opacity="0"/></radialGradient><clipPath id="livingClip"><rect x="760" y="395" width="308" height="185"/></clipPath><radialGradient id="fireGlow"><stop offset="0" stop-color="#ffb04a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient></defs>'+
 '<g class="sky">'+[[150,70],[232,130],[330,52],[905,66],[1010,128],[1090,60],[96,176],[1112,196],[760,36],[440,34]].map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(i%3?1.6:2.4)+'" fill="#f4e6b8"/>').join('')+'<path d="M1032 78a25 25 0 1 0 25 32 20 20 0 0 1-25-32z" fill="#f4e6b8"/></g>'+
 D('M0 580h1200v230H0z','#1c1710')+D('M0 580h1200v13H0z','#2d4a34')+[[92,640],[104,716],[1100,660],[1118,742],[86,762]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="13" ry="7" fill="#3a3122"/>').join('')+
 D('M86 200L600 26l514 174z','#5d3b29')+D('M146 192L600 38l454 154z','#30241b')+LN('M70 204L600 24l530 180','#8a5a3c',11)+R(806,40,48,76,'#8a4931')+R(800,34,60,11,'#6e3a27',2)+R(494,150,58,42,'#6d5230',2)+LN('M494 164h58M523 150v42','#4d3820',2)+R(568,166,40,26,'#7c5a36',2)+R(642,130,8,62,'#4d3820')+R(616,134,60,40,'#5f3b20',2)+
 R(120,192,960,570,'#f1e8d2')+Object.entries(ROOMS).map(room).join('')+
 // Light, water and eyes sit on top of the dark.
 '<ellipse class="fireLight" cx="956" cy="552" rx="150" ry="104" fill="url(#fireGlow)" clip-path="url(#livingClip)"/><g class="hearthFire">'+tongues(956,574)+'</g>'+
 '<g class="dragonEyes">'+D('M925 536q10-13 22-5-3 13-22 5zM987 536q-10-13-22-5 3 13 22 5z','#f2b552')+LN('M936 527v10M976 527v10','#160b02',2.5)+'</g>'+
 '<g class="potPlant" transform="translate(1046 580)">'+D('M-14-24h28l-4 24h-20z','#c65b3a')+'<g class="leaves">'+D('M0-24q-22-12-20-42 20 10 20 42zM0-24q22-12 20-46-20 14-20 46zM0-24q-7-30 1-58 9 28-1 58z','#3f7d55')+'<g class="plantFace"><circle cx="-6" cy="-41" r="2.4" fill="#fff3c4"/><circle cx="7" cy="-41" r="2.4" fill="#fff3c4"/></g></g></g>'+
 '<g class="water tapWater">'+LN('M703 276v40','#8fc4d6',5)+'</g><g class="water flood">'+D('M464 368q60-8 120 0t164-2v11H464z','#8fc4d6',' opacity=".88"')+LN('M590 318q-6 20-3 50M742 318q5 22 1 50','#8fc4d6',5)+'</g><g class="water leak">'+drops(694,396,50)+drops(716,396,50,2)+D('M640 580q12-11 62-9t46 9z','#8fc4d6',' opacity=".88"')+'</g><g class="sparks">'+LN('M678 446l-16-13M704 440l1-20M731 448l15-12','#ffe08a',4)+'</g>'+
 '<g class="cast">'+Object.entries(CAST_ART).map(([id,body])=>actor(id,body)).join('')+'</g>'+
 '<g class="talks">'+'<g data-talk="plant">'+talk(1026,500)+'</g><g data-talk="cat">'+talk(0,0)+'</g></g>'+'</svg>'
}
// Where everyone waits until a story needs them.
const HOME={gnome:[720,750],gnome2:[346,750],cat:[812,528],mimic:[1022,375]}
function setCut(root,{dark=[],on='',at={},hold={},face={},say={}}){
 const svg=$('.cutaway',root)
 svg.setAttribute('class','cutaway '+on)
 $$('.cutRoom',svg).forEach(r=>r.classList.toggle('dark',dark==='all'||dark.includes(r.dataset.room)))
 $$('.actor',svg).forEach(g=>{
  const id=g.dataset.actor,[x,y]=at[id]||HOME[id],was=g.dataset.x
  g.style.transform='translate('+x+'px,'+y+'px)';g.dataset.x=x
  const turn=face[id]||(was!==undefined&&+was!==x?(x<+was?-1:1):+(g.dataset.turn||1));g.dataset.turn=turn
  $('.face',g).style.transform='scaleX('+(id==='cat'?-turn:turn)+')'
  $('.held',g).innerHTML=hold[id]?'<g transform="translate('+(id==='cat'?-30:17)+' '+(id==='cat'?-2:-10)+')">'+LOOT[hold[id]]+'</g>':''
 })
 $$('[data-talk]',svg).forEach(t=>{const p=say[t.dataset.talk];t.classList.toggle('on',!!p);if(Array.isArray(p))t.setAttribute('transform','translate('+p+')')})
}
const CELLAR=['laundry','cellar'],ASLEEP=['bedroom','study',...CELLAR]
const STORIES=[
 {id:'tap',name:'A tap left running',steps:[
  {words:'It’s midnight, and everything is where you left it.',view:{dark:ASLEEP,on:'hearthLit'}},
  {words:'A gnome fancies a bath. He climbs out before it’s full and forgets about the tap.',view:{dark:ASLEEP,on:'hearthLit tapOn',at:{gnome:[560,375]}}},
  {words:'The tub overflows. The bathroom is upstairs, so the water finds its way down.',view:{dark:ASLEEP,on:'hearthLit tapOn flooded leaking',at:{gnome:[498,580]}}},
  {words:'It drips onto the circuit box, and every light in the house goes out.',view:{dark:'all',on:'tapOn flooded leaking sparking eyes',at:{gnome:[420,580]}}},
  {words:'The plant only talks in the dark. It has been waiting all day.',view:{dark:'all',on:'flooded leaking eyes awake',at:{gnome:[330,580]},say:{plant:true}}},
  {words:'With nobody watching, the gnomes help themselves to the kitchen.',view:{dark:'all',on:'flooded leaking eyes awake',at:{gnome:[318,502],gnome2:[196,580]},hold:{gnome:'spoon',gnome2:'spoon'}}},
  {words:'By morning you have a wet ceiling, two missing spoons and a plant that knows exactly who did it.',view:{dark:CELLAR,on:'hearthLit awake',at:{gnome:[846,750],gnome2:[362,750]},hold:{gnome:'spoon',gnome2:'spoon'},say:{plant:true}}}]},
 {id:'clock',name:'A stolen clock',note:'This one came out of our test simulation, on its twelfth night. Nobody wrote it.',steps:[
  {words:'Two gnomes live in the basement, and each has his own hoard.',view:{dark:['bedroom','study','bath'],on:'hearthLit',at:{gnome:[846,750],gnome2:[362,750]},hold:{gnome2:'clock'}}},
  {words:'One of them steals from the other.',view:{dark:['bedroom','study','bath'],on:'hearthLit',at:{gnome:[640,750],gnome2:[306,750]},hold:{gnome:'clock'}}},
  {words:'Forty-two minutes later, the other steals it back. The next night, they do it all again.',view:{dark:['bedroom','study','bath'],on:'hearthLit',at:{gnome:[846,750],gnome2:[470,750]},hold:{gnome2:'clock'}}},
  {words:'Still cross, the first gnome tries somewhere new. He robs the dragon.',view:{dark:['bedroom','study','bath','hall'],on:'eyes',at:{gnome:[900,580],gnome2:[362,750]},hold:{gnome:'crown',gnome2:'clock'}}},
  {words:'The cat finds out, and it tells the dragon.',view:{dark:['bedroom','study','bath','hall'],on:'eyes',at:{gnome:[846,750],gnome2:[362,750],cat:[886,580]},hold:{gnome:'crown',gnome2:'clock'},say:{cat:[872,536]},face:{cat:1}}},
  {words:'The dragon leaves the cat a present. The gnome is now in a great deal of trouble.',view:{dark:['bedroom','study','bath','hall'],on:'eyes hearthLit',at:{gnome:[846,750],gnome2:[362,750],cat:[886,580]},hold:{gnome:'crown',gnome2:'clock',cat:'fish'}}}]}
]
const storyBox=()=>'<div class="story" data-story="0" data-step="0"><div class="seg" role="group" aria-label="Choose a story">'+STORIES.map((s,i)=>keybtn('story:'+i,s.name,'','','aria-pressed="'+!i+'"')).join('')+'</div>'+
 '<div class="cutStage">'+cutaway('A cutaway of a two-story house at night, with a basement. A cat sleeps on the sofa and two gnomes live below.')+'</div>'+
 '<div class="storyBar"><div class="storyWords" aria-live="polite"></div><div class="storyKeys">'+ib('storyStep:-1','ChevronLeft','Back a step')+keybtn('storyStep:1','What happens next','btn','')+'</div></div></div>'
function tellStory(n,step){
 const box=$('.story');if(!box)return
 const s=STORIES[n],end=step===s.steps.length-1
 box.dataset.story=n;box.dataset.step=step
 $$('.seg button',box).forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
 setCut(box,s.steps[step].view)
 $('.storyWords',box).innerHTML='<p>'+s.steps[step].words+'</p>'+(end&&s.note?'<p class="storyNote">'+s.note+'</p>':'')+'<div class="dots" aria-hidden="true">'+s.steps.map((_,i)=>'<i class="'+(i<=step?'on':'')+'"></i>').join('')+'</div>'
 const [back]=$$('.storyKeys button',box),next=$('.storyKeys .btn',box);back.disabled=!step;next.textContent=end?'Start again':'What happens next'
}
function stepStory(d){const box=$('.story'),n=+box.dataset.story,last=STORIES[n].steps.length-1,at=+box.dataset.step+d;tellStory(n,at>last?0:Math.max(0,at))}
// The circuit box. The labels were written by whoever lived here before.
const BREAKERS=[['bedroom','Upstairs, one of them'],['bath','DO NOT'],['kitchen','Kitchen??'],['hall','Hall (try twice)'],['living','Good lamp'],['study','Dave'],['laundry','Downstairs'],['cellar','Leave this on. They like it']]
const fuseBox=()=>'<div class="fuse"><div class="cutStage">'+cutaway('A cutaway of a two-story house at night. Each switch lights or darkens one room.')+'</div><div class="panel" role="group" aria-label="Circuit box">'+BREAKERS.map(([room,label])=>'<button type="button" class="breaker" data-action="breaker:'+room+'" aria-pressed="true"><i></i><span>'+label+'</span></button>').join('')+'<p aria-live="polite" class="fuseSay">Flip one and see which room it was.</p></div></div>'
const ROOM_NAMES={bedroom:'the bedroom',bath:'the bathroom',kitchen:'the kitchen',hall:'the hall',living:'the living room',study:'the study',laundry:'the laundry',cellar:'the cellar'}
function flipBreaker(room,b){
 const on=b.getAttribute('aria-pressed')!=='true',box=b.closest('.fuse');b.setAttribute('aria-pressed',on)
 const off=$$('.breaker',box).filter(x=>x.getAttribute('aria-pressed')!=='true').map(x=>x.dataset.action.split(':')[1]),d=off.includes('living')
 setCut(box,{dark:off,on:(d?'eyes awake':'hearthLit'),say:d?{plant:true}:{},at:off.includes('cellar')?{gnome:[640,750]}:{}})
 const say=off.length===8?'Now it’s completely dark, and something in the fireplace is awake.':on?'Lights on in '+ROOM_NAMES[room]+'.':room==='living'?'That was the living room. The plant has started talking.':room==='cellar'?'That was the cellar. They noticed.':room==='bath'?'That was the bathroom. Someone was in there.':'That was '+ROOM_NAMES[room]+'.'
 $('.fuseSay',box).textContent=say
}
