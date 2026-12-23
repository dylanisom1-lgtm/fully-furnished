// Extra field guide topics and details. Loads after content.js, which holds the short guides and their fields.
// A step may start with "Title|" to show a bold lead. Tables are {head,rows}. Notes are [title, text].
const HANDBOOK=[
 ['generator','From drawing to house','Getting started','Layers3','guide-roommap','Follow one floor plan as the game turns it into a home.',[
  'Choose the sheets|Open Properties with F3, choose Import blueprint and check which pages are included.',
  'Check the reading|Compare the walls, openings, room names and scale with your drawing.',
  'Stack and build|Line up the floors, choose Build and walk through the result.'],
  'The game proposes a layout from the lines on the page. You can correct each part before building.','farmhouse'],
 ['first-kitchen','Finish your first kitchen','Getting started','CookingPot','guide-shaker','Pick one cabinet door and let the game choose finishes to go with it.',[
  'Open Studio|Choose New home and use the example house. Pick Auto finishes if you want a starting palette. Select Create property, then press F4.',
  'Target the kitchen|Choose Room and pick Kitchen. In Cutaway you can also click inside the room. Check the room name above the samples.',
  'Choose a door|Press Ctrl+F, type shaker and open the Cabinet door result. Click the Shaker sample. It applies and locks.',
  'Mix the rest|Choose Auto finish, select Balanced and click Update unlocked finishes here. The Shaker door stays. Use Undo and Redo to compare.',
  'Look, then save|Choose View in room to see the fit at eye level. Press F2 and check the save message.'],
  'The kitchen needs a room label and at least 3 ft of clear wall before cabinets can fit. The surveyed showcase home keeps its original cabinets, so try this on a generated home.','catalogue/finishes'],
 ['copy','Copy a finish to another room','Decorating','Copy','guide-casings','Match two rooms without tying their future changes together.',[
  'Copy the first room|Choose the room and open Floors, Walls or another group. Click Copy or press Ctrl+C.',
  'Paste into the second|Switch rooms without closing Studio. Click Paste or press Ctrl+V. The game checks the whole combination first.',
  'Undo or reset|One Undo reverses the whole paste. Reset removes the local group. Each detail row has its own Reset.'],
  'Pasted choices are locked in the new room. If one part doesn’t suit the destination, the game can refuse the whole paste. Closing the panel clears what you copied.','catalogue/finishes'],
 ['walls','Walls, panels and trim','Decorating','PaintRoller','guide-walls','Give one wall a tiled base, a painted upper half and a rail between them.',[
  'Pick one side|In Cutaway, choose Wall face and click the inside of the wall. Check the highlighted edge and the room name.',
  'Paint the upper wall|Open Walls and choose Smooth paint. Use Paint colors for a preset, or Upper wall for a custom color and sheen.',
  'Add a tile base|Choose Lower wall, then Material, and select Subway tile. Set Split height to 42 inches, then pick a layout and grout.',
  'Finish the joint|Choose Trim, Customize, Wall rail and Chair rail. It follows the split unless you set a separate Rail height.'],
  'The other side of the wall keeps its own settings. For wainscoting, set Lower wall to Off and use Panels instead. The two treatments share the split height, so a new panel can turn off the tile below it.','catalogue/finishes'],
 ['ceilings','Ceilings and light','Decorating','Lamp','guide-coffer','Shape a ceiling, then hang a light that fits the space.',[
  'Choose a shape|Select Room, Ceilings and Shape. Open Customize to adjust the rise, direction, tray border or beam spacing.',
  'Place a light|Search for main ceiling fixture. Try Linear suspension in a kitchen or Flush mount in a bath.',
  'Look up|Use Walk to check the ceiling, trim and light together from the floor.'],
  'Ceiling details fit inside the room’s existing height. Stair holes and open areas clip them. For a porch light, choose House, More and Lighting. It needs clear wall beside the entrance.','catalogue/finishes'],
 ['bathrooms','Fit a bathroom','Decorating','House','bath','Leave space for the fixtures and for the person using them.',[
  'Label the room|Select Room and Bath. With several baths, pick the numbered room or click inside it.',
  'Share one footprint|Pick Alcove for the tub and Tub and shower for the shower. The pair takes one space.',
  'Or use two|Choose a freestanding tub and a separate shower. Each needs its own wall and a clear approach.',
  'Check the room|Choose the installed group and View in room. If the camera finds no clear view, check the floor space in Cutaway.'],
  'The fitter checks the fixture and the floor someone needs to reach it. Fixtures can share an aisle. If space is tight, try No added tub or No shower to see which one is causing the problem. Water and plumbing aren’t simulated.','catalogue/finishes'],
 ['built-ins','Doors, windows and built-ins','Decorating','DoorOpen','bookcases','Restyle an opening or fit bookcases around a fireplace.',[
  'Change a door|Use More and Interior doors for a house or level. Windows and Exterior doors are under House and More in a detached home.',
  'Match the trim|Set the casing under Trim and Casings.',
  'Add a fireplace|Choose a living room, then More, Trim and built-ins and Fireplace.',
  'Flank it|Choose Bookcases beside the fireplace. Leave wall on both sides and keep the floor in front clear.'],
  'New styles use the opening that’s already there. To resize one, use the building tools. If only one bookcase fits, look for a window, doorway or piece of furniture beside the hearth. A window seat needs a wide window with a high enough sill.','catalogue/finishes'],
 ['exterior','Roof and exterior walls','Building','House','guide-siding','Work down from the roof, then check every side.',[
  'Cover the roof|Choose House, More and Roof. Search for standing seam and select it. A shallow roof offers fewer coverings.',
  'Finish the edges|Choose the eave overhang and trim, then a gutter profile and material. No gutter hides it.',
  'Clad the walls|Select Siding material, then Exterior color. A gable accent covers the triangular ends.',
  'Walk around it|Choose Exterior and orbit the house to check each side.'],
  'The floor plan sets the roof’s shape and pitch. Finishes change what covers it. Dormers here are decorative and need one clear, steep slope. If the outside won’t change, look for an earlier choice in the exterior editor.','catalogue/finishes'],
 ['porches','Porches, decks and stairs','Building','Warehouse','guide-porch','Add a cover, choose a deck surface and check the stairs.',[
  'Choose a surface|Open House, More and Outdoor living. Pick Decking for boards or Patio surface for paving.',
  'Add a cover|Choose a covered porch before adding columns. A pergola or shade sail needs room for its supports.',
  'Check the railings|Railings follow the exposed edges that need them.'],
  'Porches and paving follow the footprint in the plan, so a finish won’t add a new deck. Raised platforms always use boards. Stair layout, construction, railing and tread choices are saved for matching. They don’t rebuild the stairs you see.','catalogue/finishes'],
 ['rooms-adapt','How rooms adapt','Decorating','Shuffle','guide-autofinish','See why a whole-house mix treats the bath differently from the bedroom.',[
  'Start with the house|A full mix picks shared choices for the whole house or level.',
  'Adjust by room|The game then swaps anything that doesn’t suit a room’s use.',
  'Keep what you locked|A compatible choice you lock in a room takes priority.'],
  'A room outside these groups uses the common palette. Neighboring rooms can keep the same flooring, wood, trim and metal so they still look related. In a basement, solid hardwood and parquet are restricted.','catalogue/finishes'],
 ['barricade','Build a barricade','Playing','ShieldHalf','nw-practice','Move, tip and stack furniture until the door is blocked.',[
  'Grab an end|Hold the right mouse button on a piece. Walk with WASD to drag it and use the mouse to steer.',
  'Tip it|Keep holding a tall piece and tap the left button to tip it onto other furniture. The game tells you when it’s braced.',
  'Stack it|Press Q while carrying something to place it with care. Turn it with the mouse wheel, then release.',
  'Clear a jam|If the pile is wedged, pull back or take a piece away.'],
  'A barricade slows zombies down, but they can shove it aside. Try stacking practice first. It has no time limit, and you can press Enter to start the night when you’re ready.','modes/nightwatch'],
 ['fixes','When something looks wrong','Reference','Wrench','guide-roommap','Find the symptom, then the first thing to check.',[],'','guide']
].map(([id,name,category,icon,pic,lead,steps,deep,target])=>({id,name,category,icon,pic,lead,steps,deep,target}))
GUIDES.push(...HANDBOOK)
const guideById=id=>GUIDES.find(g=>g.id===id)
guideById('controls').category='Reference'

// Changes to the original twelve guides.
Object.assign(guideById('import'),{notes:[
 ['What works best','A clean, straight plan with one floor on each sheet. The game reads unlocked PDF, PNG, JPEG, BMP and TIFF files up to 100 MB.'],
 ['What it can’t fix','It can turn a page that’s sideways. It can’t straighten a skewed scan or a photo taken at an angle. Crop wide margins and title blocks if the outline fails.']]})
guideById('import').target='guide/generator'
Object.assign(guideById('levels'),{notes:[
 ['If the floors drift apart','Compare two landmarks at opposite ends of the house. If the gap grows, check the scale. If everything is off by the same amount, pin the same corner on both drawings.'],
 ['If a stair is missing','The game needs to see the stair on both floors. Choose Align and Draw stair, then mark each run on each sheet. Spiral and winding stairs aren’t supported.']]})
Object.assign(guideById('rooms'),{notes:[
 ['Useful keys','Hold Alt while dragging to stop snapping. Drag with the right button to pan. Fit brings the plan back into view.'],
 ['Shared across designs','A boundary belongs to the floor, so every design on that floor uses it. Clearing the room name also clears its boundary.']]})
Object.assign(guideById('finish'),{table:{head:['Closest choice wins','Where to change it','Example'],rows:[
 ['1 · Wall face','Click one side of a wall in Cutaway','A brick-red wall in the dining room'],
 ['2 · Room','Select a named room','Sage on the other dining room walls'],
 ['3 · Level','Switch to the floor first','A default for everything upstairs'],
 ['4 · House','Choose House','Warm white wherever nothing closer is set']]},
 notes:[['Still not changing?','A custom tint, pattern or sheen can stay after you change the material. Use the Reset beside that detail.']]})
Object.assign(guideById('floors'),{pic:'guide-checker',steps:[
 'Pick the base|Choose Room and Floors. In a bathroom, the Bath floor choices come first. Select Ceramic tile.',
 'Set the pattern|Open Layout & size and choose Checkerboard. Set the width and length to 12 inches and pick two contrasting colors.',
 'Enter the joint|Type 0.125 for Grout width and press Enter. Sizes are in inches, rounded to the nearest sixteenth.',
 'Check the light|Try a matte and a polished finish in Texture & sheen. Use Walk to compare them.'],
 notes:[['At a doorway','Where two floors meet, the game can add a joint strip, a reducer, a saddle or a sill. They change the look and leave the walking height alone.']]})
Object.assign(guideById('kitchens'),{table:{head:['Part','What it needs'],rows:[
 ['Cabinet run','At least 3 ft of usable wall. Low windows, stairs and nearby objects take space away.'],
 ['Sink and dishwasher','A 3 ft sink base with a 2 ft bay beside it, plus room for the door to open.'],
 ['Range and hood','A 30 in bay, or 36 in for a professional range, with suitable wall above it.'],
 ['Fridge and wall oven','Clear, full-height bays. A wall oven needs its own when you choose a cooktop.']]},
 notes:[['If the dishwasher is missing','Select an appliance finish and a sink. Then move any chairs out of the path of its door.']]})
Object.assign(guideById('save'),{notes:[['Before you switch properties','Closing the Finish Studio panel doesn’t save. Press F2 or Ctrl+S and check the message.']]})
Object.assign(guideById('survival'),{pic:'nw-hero',lead:'Block the way in, plan a way out and make your shots count.',steps:[
 'Look around|You have 30 seconds. Find the windows and doors, then choose a room to fall back to. Press Enter if you’re ready early.',
 'Block the way in|Hold the right mouse button to grab a piece of furniture. Drag it into place and let go to drop it.',
 'Stay quiet|Hold Ctrl to sneak. Shift runs and makes more noise. Watch the map for movement in other rooms.',
 'Hold the door|Hold the right mouse button at a door to brace it. Let go before you lose your grip, and retreat.',
 'Aim for the head|Left-click to fire. Only a headshot stops a zombie for good. A knee shot drops a zombie to the floor, and a body shot does nothing.',
 'Use what’s around you|Left-click also throws whatever you’re holding. Shove with Space. Tap it to stomp a zombie on the floor and finish it off.'],
 deep:'Your layout changes how zombies reach you. A blocked passage sends them another way, noise draws them in, and they can climb or push past what’s in the way. They knock out lamps too. Zombies can come in through any window or outside door, so every house plays differently. Damage lasts for one round.'})
Object.assign(guideById('automatic'),{steps:[
 'Start from a plan|In the home import preview, look at the suggested style and the evidence for it. Change the style or keep the original finishes.',
 'Lock two favorites|In Finish Studio, choose two distinctive finishes by hand. Each one locks.',
 'Set the range|Open Auto finish and choose Close match, Balanced or More variety.',
 'Update the rest|Choose Update unlocked finishes here. To change one group, unlock it and choose Update only.'],
 deep:'Importing looks for architectural clues such as a porch or stair layout. It needs at least four, a score of 78 out of 100 and a lead of ten points before it makes a suggestion. In Studio, the finishes you lock guide the match instead. The game leaves out anything that clashes, picks main materials before details and checks the space before fitting.'})
Object.assign(guideById('controls'),{table:{head:['In Finish Studio','What it does'],rows:[
 ['F4','Open or close Finish Studio'],['Ctrl+F','Find a group, material or component'],['Enter','Open the first result or confirm a measurement'],
 ['Ctrl+C / Ctrl+V','Copy a finish and paste it somewhere else'],['Ctrl+Z / Ctrl+Y','Undo or redo an edit, a paste or a whole mix'],
 ['F2 or Ctrl+S','Save the design'],['Mouse wheel','Scroll a panel or zoom the model'],['Middle drag','Orbit the model'],['Esc or right-click','Close a popup or go back a step']]},
 more:['modes/nightwatch','Nightwatch controls']})
guideById('ceilings').table={head:['Shape','What it needs'],rows:[
 ['Tray or coffered','A room at least 9 ft high'],['Barrel vault or dome','At least 10 ft. The preview uses a barrel shape for both.'],
 ['Cathedral, eaves or shed','A room on the top floor'],['From your floor plan','A shape found on the plan can take priority over an automatic one']]}
guideById('copy').table={head:['Group','What gets copied'],rows:[
 ['Floor','Material, pattern, direction, size, colors, joints and sheen'],['Wall','Upper and lower finishes, split height, pattern and grout'],
 ['Cabinet door','The main door and its glass accent'],['Anything else','The group you have open']]}
guideById('rooms-adapt').table={head:['Room','What changes'],rows:[
 ['Bath, laundry and sauna','Simple walls and compact lighting. A bath can have its own floor.'],
 ['Kitchen','No soft flooring. Plain ceilings and washable-looking walls.'],
 ['Entry, mudroom and sunroom','No carpet, sisal or seagrass'],
 ['Hall, pantry, closet and utility','Simple ceilings and compact lighting'],
 ['Garage and workshop','Polished concrete, epoxy or rubber floors'],
 ['Bedroom, office and nursery','Low fixtures, a lighted fan or art glass'],
 ['Dining and breakfast room','Hanging lights. No track lighting or ceiling fans.']]}

// Symptom, first check, related guide.
const FIXES=[
 ['Importing a plan',[
  ['A cover page became a floor, or a plan is missing','Step through the pages and check the number on the Build button. Include or exclude each page.','import'],
  ['The house is too small, or the garage is gone','Crop wide margins, then measure one wall you know. Check that the outline goes around the garage.','import'],
  ['The stairs turned into a row of walls','Remove the false walls and mark each stair on both floors.','levels'],
  ['A door is missing, blocked or drawn as glass','Open Plan checks. Fix the wall or gap, then try the door in Walk.','import'],
  ['Two chimneys where there should be one','Check that the floors line up. Measure both sheets and pin a shared corner.','levels'],
  ['The stairs run into a ceiling','Check that both runs and the landing are clear on both floors.','levels'],
  ['A balcony is missing','Check that the Deck setting is on and the door is marked. Balconies need an upper floor.','porches'],
  ['Rooms have numbers instead of names','Turn on Room names in Plan and use Add name.','rooms'],
  ['A new room name disappeared','Renaming a property saves only its title. Save room names with F2 and Save here.','save'],
  ['Only one floor shows','Choose another level in Plan. Press 6 to see the whole exterior.','levels']]],
 ['Choosing finishes',[
  ['No style was suggested on import','Check the included pages. You can choose a style yourself or keep the original materials.','automatic'],
  ['A category is missing','Check the location, room name and property type. Exterior groups need House on a detached home.','finish'],
  ['A sample says Unavailable here','Check the base material, roof pitch or ceiling height. Pick the main finish before an accent.','floors'],
  ['The wrong room changed','Check the selected location, then look at the room’s outline in Plan.','rooms'],
  ['A whole-house change did nothing','Look for a closer choice on that room or wall, or a custom tint. Reset that one detail.','finish'],
  ['Update only is missing','Choose a group that Auto finish can match. Unlock it here or follow View lock.','automatic'],
  ['Auto finish keeps giving the same result','Try More variety. Your locks or the room’s use may leave only one option.','automatic'],
  ['A choice is saved but nothing appears','Check the room label, clear wall and door swings. Then try a simpler layout.','kitchens'],
  ['View in room can’t find a view','Clear a place to stand and a line of sight, or go there in Walk.','bathrooms'],
  ['Paste was refused','Check where you’re pasting. One part that doesn’t suit can block the whole paste.','copy']]]
]

// Nightwatch controls, from the Whole House version.
const NIGHT_KEYS=[
 ['Move and look',[['WASD','Move'],['Shift','Run'],['Ctrl','Sneak'],['E','Use doors and stairs, or climb through a broken window']]],
 ['Furniture',[['Hold right','Grab. Let go to drop.'],['Left','Throw what you’re holding, or heave a heavy piece'],['Tap left','Tip or raise a tall piece you’re gripping'],['Q','Place with care. The wheel turns it.']]],
 ['Zombies',[['Left','Fire'],['Hold right','Brace a door'],['Space','Shove'],['Tap Space','Stomp a zombie on the floor']]],
 ['The round',[['Enter','Start early'],['Esc','Pause'],['M','Sound'],['G','Blood on or off, from the title or pause screen'],['F','Flash setting, from the title or pause screen']]]
]
