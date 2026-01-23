// Use regex here for organization (Preference)
const REMOVE_GROUP =
[
	///_door/,
]

// Anything I am deciding to not handle with regex matching
const REMOVE_ITEM =
[
	//"minecraft:dirt",
]

global.REMOVED = Array.from(new Set([].concat(REMOVE_GROUP, REMOVE_ITEM)))

global.REMOVED_ENTITIES =
[
	//"minecraft:allay",
]

global.MOD_ACHIEVEMENTS = [ /*"repurposed_structures", "ironfurnaces", "supplementaries", "chalk", "advanced_copper"*/ ]
global.ACHIEVEMENTS = 
[
	/*
	"end/root",
	"nether/all_effects",
	"husbandry/safely_harvest_honey",
	"adventure/adventuring_time",
	"story/cure_zombie_villager",
	*/
]
