//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Allows you to change the health of entities

[THIS SCRIPT REQUIRES]:
- EntitiesJS
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const MOBS =
	[
		{ ID: "twilightforest:naga", health: 300 },
		{ ID: "twilightforest:lich", health: 450 },
		{ ID: "twilightforest:minoshroom", health: 650 },
		{ ID: "twilightforest:ur_ghast", health: 800 },
		{ ID: "twilightforest:snow_queen", health: 950 },
		{ ID: "twilightforest:hydra", health: 1500 },
		
		{ ID: "aether:slider", health: 250 },
		
		{ ID: "aether:valkyrie_queen", health: 350 },
		{ ID: "aether:valkyrie", health: 30 }
	]
	
	EntityJSEvents.attributes(event => { MOBS.forEach(boss => { event.modify(boss.ID, attr => { attr.add("minecraft:generic.max_health", boss.health) }) }) })
})()
