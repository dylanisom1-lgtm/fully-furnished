// The field guide stays hidden until people can play the game. Set this to true to bring back its pages, menu link, search results and buttons.
const GUIDE_LIVE=false
const GAMES=[
 ['nightwatch','Nightwatch','Survival','Moon','defend','Zombies are coming through the windows. You have thirty seconds to prepare and two minutes to survive.',
 'A window breaks in the dining room. The bookcase can slow the zombies down, but you still need a way out. Move furniture, listen for the next breach and keep a route open.',
 'Shoot, shove and throw the furniture. Running buys distance and gives away your position. Broken lamps can leave you fighting in the dark.',
 'Survive until the clock runs out, or try untimed practice. It runs in one test house for now. Damage stays in the round.'],
 ['prop-hunt','Prop Hunt','Hide and seek','Search','piece/ceramic_vase_01','Hide among the things that belong in the house. One hunter knows what’s out of place.',
 'Disguise yourself as something ordinary. A vase among the houseplants could buy you a minute. A second copy of a one-of-a-kind lamp could give the whole game away.',
 'The hunter has a different advantage in every house. How well do they remember what sits on the mantel? Do they know the homeowner never puts a rug in the kitchen?',
 'Stay convincing until the search ends, or play the hunter and find the impostors.'],
 ['moving-day','Moving Day','Cooperative','Truck','piece/sofa_02','Get the couch around the corner and everything into the trailer before time runs out.',
 'Work with friends to empty a home and load a shipping trailer with a particularly inconvenient shape. One person can run boxes while two negotiate the staircase with a sofa.',
 'The loading order matters. Putting the easy pieces in first can leave a wardrobe on the driveway with nowhere to go.',
 'Fit the entire load and beat the clock.'],
 ['cat-proofing','Cat-Proofing','Physics puzzle','Cat','piece/it_flower_041','Arrange a room. Let the cat loose. Count what’s still standing.',
 'Find a safe spot for the vase, the plants and the lamp before a very determined cat gets the run of the room.',
 'Look for the path a cat might take. A chair beside a shelf can turn an otherwise safe spot into a launch pad.',
 'Score points for what survives the visit.'],
 ['floor-is-lava','Floor Is Lava','Traversal','Flame','piece/modern_arm_chair_01','Build a path across the house without setting foot on the floor.',
 'The sofa is safe. The other side of the room is six feet away. Move a chair, bridge a gap with a table or stack your way up to a higher surface.',
 'A shortcut might shift under your weight. Decide whether to risk the jump or go the long way around.',
 'Reach the other side while keeping both feet off the floor.'],
 ['burgle','Burgle','Competitive','KeyRound','piece/it_electronics_049','One player wants the valuables. The other knows every sound the house makes.',
 'A thief tries to get as much value out of the house as possible while the homeowner defends it. Small objects are easy to carry. The big prizes take time and effort.',
 'A broken pane or an overturned chair can tell the homeowner exactly which room to check next.',
 'Escape with the biggest haul you can, or defend the house and cut off the getaway.'],
 ['lights-out','Lights Out','Survival','Flashlight','piece/home_lamp','The storm cuts the power. Something in the house can move only in the dark.',
 'Search the rooms for supplies and find a way to bring the power back. A working light can hold the entity still, but it won’t illuminate the next hallway.',
 'Carry a light with you or leave it somewhere you’ll need to cross again. Every unlit stretch of the house changes your route.',
 'Keep the lights working long enough to restore power.'],
 ['tiny-tenants','Tiny Tenants','Exploration','Rat','piece/down_shelf','Explore a full-sized home as a two-inch mouse. Mind the cat.',
 'A table becomes a roof. The space behind a bookcase becomes a passage. From a few inches off the ground, even one stair is a serious climb.',
 'Follow chair legs, shelves and furniture edges to find a path across the house while keeping out of the cat’s sight.',
 'Make it through familiar rooms at an unfamiliar scale.'],
 ['home-alone-together','Home Alone Together','Team play','Hammer','piece/it_prop_083','One team builds cartoon traps. The other tries to get through the house.',
 'The defenders turn ordinary rooms into an elaborate chain of slapstick surprises. The visiting team has a single objective somewhere inside.',
 'A suspiciously empty hallway might be a shortcut or the first step in an absurd chain reaction. Can your team spot the setup in time?',
 'Reach the objective or send the other team tumbling back to the entrance.'],
 ['interior-design-showdown','Interior Design Showdown','Creative','Paintbrush','piece/mid_century_lounge_chair','Same room. Same brief. Same budget. What will you do with it?',
 'Everyone starts with an identical room, a theme and a ticking clock. Spend on a statement piece or make the whole palette work together.',
 'Choose finishes, place furnishings and save enough time for the final details. Even the same set of chairs can suggest two very different rooms.',
 'Deliver a finished design that fits the brief before time and money run out.'],
 ['security-deposit','Security Deposit','Destruction','Coins','piece/tea_set_01','Two minutes to do as much damage as possible. Chain reactions pay extra.',
 'Every object has a price. Find the precarious shelves, the packed tabletops and the one piece of furniture holding everything else in place.',
 'A single knock can set off a much more expensive tumble. Pick the next room carefully as the clock winds down.',
 'Run up the largest possible repair bill before the timer expires.'],
 ['midnight-snack','Midnight Snack','Stealth','Refrigerator','piece/home_fridge','Get downstairs, raid the refrigerator and make it back to bed without waking anyone.',
 'The house is asleep. As a kid on a midnight mission, you can grab something close by or risk the stairs for a much better snack.',
 'A long detour around the bedrooms might be quieter than the direct route. Whatever you find, you still have to sneak back with it.',
 'Return to bed with the best snack you can get away with.']
].map(([id,name,type,icon,pic,lead,intro,detail,goal])=>({id,name,type,icon,pic,lead,intro,detail,goal}))
// How each mode uses the house: how dangerous it is, the parts that matter most, and what the house does at its worst moment. These are plans and may change.
const DANGER={deadly:['Deadly','You can die.'],caught:['Caught','You can’t die, but you can lose.'],pestered:['Pestered','Nothing can end your game except the clock.']}
const MODE_HOUSE={
 'nightwatch':['deadly','Weight, sound and light','The zombies find the circuit box.'],
 'lights-out':['deadly','Power and light','The storm takes out everything, and the circuit box is your way back.'],
 'floor-is-lava':['deadly','Stacking and fire','The lava rises, and the low furniture starts to smoke. One touch of the floor and you lose.'],
 'burgle':['caught','Sound, light and storage','The alarm goes off, and only the circuit box can silence it.'],
 'prop-hunt':['caught','Sight and storage','The lights go out for a moment. When they come back, something has moved.'],
 'midnight-snack':['caught','Sound and light','You open the refrigerator, and it lights up the whole kitchen.'],
 'tiny-tenants':['caught','Water and storage','Someone leaves a tap running. At two inches tall, that’s a flood.'],
 'home-alone-together':['caught','Everything in the house','Whatever the other team has built for you.'],
 'moving-day':['pestered','Weight, floors and water','It starts to rain, and the ramp gets slippery.'],
 'cat-proofing':['pestered','Breaking and stacking','The cat discovers the curtains.'],
 'security-deposit':['pestered','Breaking, weight, water and fire','One perfect chain reaction pays for everything.'],
 'interior-design-showdown':['pestered','Light','The power goes out with a minute left.']
}
const STYLES=[
 ['Colonial','Symmetry and painted woodwork','A centered entrance and repeating windows give the exterior a measured rhythm. Look for paneled cabinetry, simple tilework and warm wood floors in the kitchen.'],
 ['Cape Cod','A compact silhouette','A steep roof and a modest footprint frame an unassuming entrance. Pale paint, wood countertops and grooved doors make a small kitchen feel bright.'],
 ['Victorian','Layers of ornament','Look for projecting bays, complex rooflines and deep mouldings. Raised panels, decorative glass and patterned wood floors carry that detail indoors.'],
 ['Craftsman','Joinery on display','Low gables, substantial porch posts and visible woodwork shape the exterior. Inside, a simple door profile lets oak grain and colorful tile stand out.'],
 ['Tudor','Dark timber and light plaster','High gables and a strong contrast between timber and plaster suggest the character of this house. Dark joinery and warm stone continue inside.'],
 ['Mediterranean','Warm stone and clay','Smooth walls, tiled roofs and arched openings frame sheltered outdoor spaces. Terracotta underfoot and pale cabinetry keep the kitchen warm.'],
 ['Ranch','A long, low profile','A broad roof and easy movement between rooms suit a single-level home. Straightforward cabinet runs and a continuous floor reinforce the horizontal lines.'],
 ['Midcentury modern','Simple lines and bold color','A low roof and broad glass bring the garden into view. Flat cabinet fronts, warm timber and small areas of vivid color give the room its character.'],
 ['Modern farmhouse','Familiar forms, clean details','A gabled roof, a sheltered porch and contrasting window frames set the tone. White cabinets, timber counters and contrasting pulls carry it into the kitchen.'],
 ['Stone lodge','A substantial hearth','Steep gables, stone walls and solid timbers give the house visual weight. Knotty woods and natural stone make the hearth and kitchen feel connected.'],
 ['Modern','A restrained palette','Large planes of glass, shed or flat roofs and simple volumes define the silhouette. Slab doors and broad, uninterrupted surfaces keep the room visually quiet.'],
 ['Manufactured home','Efficient, repeated elements','A regular footprint and compact service areas make space work hard. Familiar roof profiles and practical cabinet modules give the interior a straightforward layout.']
].map(([name,tag,desc],n)=>({name,tag,desc,n,id:name.toLowerCase().replaceAll(' ','-'),pic:'kitchen-'+String(n+1).padStart(2,'0')}))
const GUIDES=[
 ['import','Import a floor plan','Getting started','ScanLine','scan','Turn a PDF or image into an editable home.','Open Properties with F3 and choose Import blueprint. Select Home for a house or Apartment for a single unit.','Choose the plan sheets and skip elevations or reference pages. Measure a wall with a known dimension, then check its length.','Inspect the wall and doorway marks, check the scale on every level and choose Build. Open the result in Plan before walking through.','The desktop reader processes unlocked PDFs, PNG, JPEG, BMP and TIFF locally. It looks for wall strokes, gaps and stair treads. Text recognition suggests room uses. Estimates can miss a doorway or mistake a symbol for a wall. The website shows a prepared example.','farmhouse'],
 ['levels','Connect floors and stairs','Building','Layers','house','Check a multi-storey house one level at a time.','Select the main floor and verify the order of basement, upper and attic sheets. Exclude unrelated drawings.','Choose the same corner on two levels in Align. If the outlines drift at the far end, correct the scale first.','Check the top and bottom of each flight in Walk. Watch for blocked landings and missing connections.','The generator fits stairs using repeated treads and nearby landings. It can join a return flight into one connection. An accepted import still needs a walk-through, particularly where the floor opens to the space below.','farmhouse'],
 ['rooms','Correct a room boundary','Building','PencilRuler','bounds','Keep a floor finish on the right side of an open-plan room.','Choose Plan and turn on Room names. Click a tag to change its use, or select Add name to mark a missing room.','Select Edit boundary. Drag an edge, add a rectangular area or remove a section. Keep the room name inside the shape.','Review the highlighted area. Choose Done and then save with F2. Reset to automatic restores the original estimate.','Room names assign a purpose to an area. A boundary tells the renderer where a room finish stops. Removing a patch restores the broader floor finish without building a wall.','studio'],
 ['finish','Apply and inherit finishes','Decorating','PaintRoller','floorsamples','Change a whole house, one level, one room or a single wall face.','Open Finish Studio with F4. Pick House for a shared selection. Choose Room for a local exception.','Select a floor, wall or ceiling sample. Use Find or Ctrl+F to search. Show selected takes you back to the active sample.','Use Reset to remove a local override. Compare with Undo and Redo before saving.','The closest applicable selection wins. A wall face can override a room, a room can override a level, and a level can override the house. A hand-picked finish starts locked. Follow View lock in Auto finish to find the controlling choice.','catalogue/finishes'],
 ['automatic','Match a palette','Decorating','Palette','style','See how style preferences shape compatible material choices.','In the home import preview, inspect the suggested style and the evidence. Change style or keep the original finishes.','In Finish Studio, manually choose two distinctive finishes you want to keep. Open Auto finish and select Close match, Balanced or More variety.','Update unlocked finishes at the current scope. To vary one group, unlock it first and choose Update only.','Plan matching uses architectural clues such as a porch or stair layout. The current automatic home preview needs at least four clues, a score of 78 out of 100 and a lead of ten points. The import preview changes materials. The separate palette generator respects compatibility, locked choices and room use.','catalogue/styles'],
 ['floors','Lay boards and tile','Decorating','Grid3x3','details','Compare tile joints, board widths and laying directions.','Choose Room, then Floors. In a bathroom the separate Bath floor choices come first.','Select a material. Use Layout & size for direction, dimensions and patterns. Enter measurements in inches.','Use Texture & sheen for surface details. Check a doorway in Walk to see where two materials meet.','The surface recipe combines a material with a physical repeat, joint width and roughness. Available patterns depend on that material. A wood layout and a mosaic use different geometry.','catalogue/finishes'],
 ['kitchens','Fit a kitchen','Decorating','CookingPot','wrap','Understand how a cabinet run finds a clear wall.','Label the room Kitchen. Choose More, Kitchen, Kitchen layout and select Auto fit or request a specific shape.','Check the corners in Cutaway. Move obstacles away from the proposed runs and leave room for an appliance door to open.','Choose cabinet fronts, a counter, a backsplash and a sink. Use View in room to see the fit at eye level.','Auto fit tries a U, then an L, then a straight run. A blocked corner can shorten it. A dishwasher needs a two-foot slot beside the sink. A separate wall oven needs a clear full-height bay. The stored preference survives a shorter fit.','catalogue/finishes'],
 ['furniture','Place and handle objects','Decorating','Armchair','lounge','Choose a piece for its dimensions and how it moves.','Press B to browse furnishings. Select a group and place a piece. Check its size and turn it to face the room.','Inspect it in Walk. Leave a route around the furniture and room for doors. Select Handling to adjust resistance, mass or fixed status.','Save the room arrangement separately. Restart Nightwatch to pick up handling changes.','Model handling defaults apply to every copy of that model. Estimates describe the piece at its original size. Reachable grip points, orientation and nearby objects can change what a player can move.','catalogue/furniture'],
 ['outside','Explore the grounds','Building','TreePine','front','Walk the original property and switch seasons from the same viewpoint.','Choose Site and Plan to see terrain and contours. Close lines indicate steeper ground.','Open Exterior to try cladding, roof coverings or gates. Follow the slope as you place a fence.','Switch between Spring and Winter at the same camera angle. Check the garden from the porch and through the living-room windows.','Seasonal changes affect the view. The original site uses reconstructed terrain and fixed trees. Imported houses use their own estimated shells.','studio'],
 ['save','Save and revisit a design','Getting started','Bookmark','main','Keep generated properties separate from the original home.','Open Properties with F3. Select a generated home and check the active design slot before editing.','Use F2 and Save here to keep the property and pending edits across floors. Save before leaving.','In the original Studio home, F5 saves the selected slot and F9 opens it. Confirm the active slot first.','Game modes are designed for any saved home, including imported ones. Damage from a round isn’t saved to your design. Items you save on this website are separate.','studio'],
 ['survival','Prepare for Nightwatch','Playing','Moon','defend','Make an escape route before the first window breaks.','In the prototype, begin preparation. Use the first 30 seconds to move furniture, check openings and choose a fallback route.','Move with WASD. Hold the right mouse button to manipulate a movable piece. Release to set it down. E operates reachable openings.','Hold Ctrl to sneak. Shift runs more loudly. Keep a way around your barricade and survive the two-minute round.','A layout changes pursuit routes. A closed passage forces a detour, noise attracts attention, and both you and your pursuers can climb some obstacles. Zombies can come in through any window or outside door.','modes/nightwatch'],
 ['controls','Controls at a glance','Getting started','Keyboard','dinein','The most useful default keyboard and mouse controls.','In Studio, F1 opens controls. F3 opens Properties, F4 opens Finish Studio and B opens furnishings.','On generated houses use 6 for Exterior, 7 for Plan, 8 for Cutaway and Space for Walk. Tab releases the pointer.','In the original home use J for the room tour and V to return to a full floor. Use I for saved viewpoints.','Studio controls can be remapped. Nightwatch has separate bindings. On this website use the slash key to search, Escape to close a panel and Tab to move through controls.','studio']
].map(([id,name,category,icon,pic,lead,a,b,c,deep,target])=>({id,name,category,icon,pic,lead,steps:[a,b,c],deep,target}))
const GLOSSARY={'1':'Rare pairing','2':'Compatible','3':'Signature choice','0':'Outside this palette'}
const findStyle=n=>DB.styles[n].toLowerCase().replaceAll(' ','-')
// ff-next
