//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Allows you to modify the durability of items

*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const DURABILITY =
	[
		{ ID: "aether:valkyrie_helmet", durability: 363 },
		{ ID: "aether:valkyrie_chestplate", durability: 528 },
		{ ID: "aether:valkyrie_leggings", durability: 495 },
		{ ID: "aether:valkyrie_boots", durability: 429 },
		{ ID: "aether:valkyrie_lance", durability: 256 },
		
		{ ID: "aether:holy_sword", durability: 256 },
		{ ID: "aether:lightning_sword", durability: 256 },
		{ ID: "aether:vampire_blade", durability: 720 },
		{ ID: "aether:flaming_sword", durability: 660 },
		
		// Made of leaves and grants fortune, should break quickly
		{ ID: "twilightforest:steeleaf_helmet", "durability": 76 },
		{ ID: "twilightforest:steeleaf_chestplate", "durability": 150 },
		{ ID: "twilightforest:steeleaf_leggings", "durability": 112 },
		{ ID: "twilightforest:steeleaf_boots", "durability": 52 },
		{ ID: "twilightforest:steeleaf_sword", "durability": 48 },
		{ ID: "twilightforest:steeleaf_pickaxe", "durability": 48 },
		{ ID: "twilightforest:steeleaf_axe", "durability": 48 },
		{ ID: "twilightforest:steeleaf_shovel", "durability": 48 },
		{ ID: "twilightforest:steeleaf_hoe", "durability": 48 },
		
		// In between iron and diamond, kinda
		{ ID: "twilightforest:ironwood_helmet", durability: 260 },
		{ ID: "twilightforest:ironwood_chestplate", durability: 384 },
		{ ID: "twilightforest:ironwood_leggings", durability: 360 },
		{ ID: "twilightforest:ironwood_boots", durability: 312 },
		{ ID: "twilightforest:ironwood_sword", durability: 900 },
		{ ID: "twilightforest:ironwood_pickaxe", durability: 900 },
		{ ID: "twilightforest:ironwood_axe", durability: 900 },
		{ ID: "twilightforest:ironwood_shovel", durability: 900 },
		{ ID: "twilightforest:ironwood_hoe", durability: 900 },
		
		// Copper tools balance
		{ ID: "advanced_copper:copper_armor_helmet", durability: 121 },
		{ ID: "advanced_copper:copper_armor_chestplate", durability: 176 },
		{ ID: "advanced_copper:copper_armor_leggings", durability: 165 },
		{ ID: "advanced_copper:copper_armor_boots", durability: 143 },
		
		{ ID: "advanced_copper:copper_sword", durability: 121 },
		{ ID: "advanced_copper:copper_pickaxe", durability: 121 },
		{ ID: "advanced_copper:copper_axe", durability: 176 },
		{ ID: "advanced_copper:copper_shovel", durability: 165 },
		{ ID: "advanced_copper:copper_hoe", durability: 143 },
		
		{ ID: "advanced_copper:copper_excavator", durability: 30 },
		{ ID: "advanced_copper:copper_hammer", durability: 30 },
		
		{ ID: "advanced_copper:copper_paxel", durability: 285 }
	]
	
	ItemEvents.modification(event => { DURABILITY.forEach(entry => { event.modify(entry.ID, item => { item.maxDamage = entry.durability })}) })
})() 
