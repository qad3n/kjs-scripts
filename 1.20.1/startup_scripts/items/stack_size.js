//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Allows you to modify stack sizes of items

*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const ITEM_STACK =
	[
		/key$/, // All types of keys
		/flag_\w+$/, // Flags (Just doing it as an exception because it starts with flag_)
		/(?:_door|_trapdoor|sign|fence_gate|banner|head|skull|trophy)$/, // Blocks, single stack
		/(?:apple|chop|cod|venison|meef|berry)$/, // Foods, single stack
		
		// Minecraft
		{ ID: /^minecraft:(painting|item_frame)$/, size: 16 }, // Blocks, 16 stack
		{ ID: /^minecraft:(cookie|melon_slice)$/, size: 8 }, // Foods, 8 stack
		
		"minecraft:bread",
		
		"minecraft:armor_stand",
		"minecraft:ender_pearl",
		"minecraft:name_tag",
		
		"minecraft:recovery_compass",
		"minecraft:compass",
		"minecraft:clock",
		
		"supplementaries:globe",
		"supplementaries:altimeter",
		
		// Aether
		"aether:candy_cane",
		"aether:gingerbread_man",
		"aether:lightning_knife", // To balance lightning arrows
		"aether:healing_stone",
		
		// Twilight Forest
		/charm$/, // All types of charms
		"twilightforest:maze_wafer",
		"twilightforest:fiery_blood",
		"twilightforest:experiment_115",
		
		// Immersive aircraft
		"immersive_aircraft:engine",
		"immersive_aircraft:nether_engine",
		"immersive_aircraft:eco_engine",
		"immersive_aircraft:steel_boiler",
		"immersive_aircraft:boiler",
		
		// Waystones
		// All except warp dust
		/^waystones:(?!warp_dust$).+/
	]
	
	ItemEvents.modification(event =>
	{
		ITEM_STACK.forEach(entry =>
		{
			const ID = typeof entry === "object" && !(entry instanceof RegExp) ? entry.ID : entry
			const size = typeof entry === "object" && !(entry instanceof RegExp) ? entry.size : 1
			
			event.modify(ID, i => { i.maxStackSize = size })
		})
	})
})() 
