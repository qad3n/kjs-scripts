//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

(This is the worst code ever but I am still too lazy to figure out a better way of doing it)

Recreates old beta behaviour where stairs would drop the block they
are comprised of instead of the stair itself

*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const WOOD_TYPES = [ "oak", "spruce", "birch", "jungle", "acacia", "dark_oak", "mangrove", "cherry", "bamboo", "bamboo_mosaic" ]
	
	const STONE_TYPES =
	[
		{ stair: "stone_stairs", material: "stone" },
		{ stair: "cobblestone_stairs", material: "cobblestone" },
		{ stair: "mossy_cobblestone_stairs", material: "mossy_cobblestone" },
		{ stair: "stone_brick_stairs", material: "stone_bricks" },
		{ stair: "mossy_stone_brick_stairs", material: "mossy_stone_bricks" },
		{ stair: "cobbled_deepslate_stairs", material: "cobbled_deepslate" },
		{ stair: "polished_deepslate_stairs", material: "polished_deepslate" },
		{ stair: "deepslate_brick_stairs", material: "deepslate_bricks" },
		{ stair: "deepslate_tile_stairs", material: "deepslate_tiles" }
	]
	
	const COPPER_TYPES =
	[
		{ stair: "cut_copper_stairs", material: "cut_copper" },
		{ stair: "exposed_cut_copper_stairs", material: "exposed_cut_copper" },
		{ stair: "weathered_cut_copper_stairs", material: "weathered_cut_copper" },
		{ stair: "oxidized_cut_copper_stairs", material: "oxidized_cut_copper" },
		
		{ stair: "waxed_cut_copper_stairs", material: "waxed_cut_copper" },
		{ stair: "waxed_exposed_cut_copper_stairs", material: "waxed_exposed_cut_copper" },
		{ stair: "waxed_weathered_cut_copper_stairs", material: "waxed_weathered_cut_copper" },
		{ stair: "waxed_oxidized_cut_copper_stairs", material: "waxed_oxidized_cut_copper" }
	]
	
	const BRICK_TYPES =
	[
		{ stair: "brick_stairs", material: "bricks" },
		{ stair: "mud_brick_stairs", material: "mud_bricks" }
	]
	
	const SANDSTONE_TYPES =
	[
		{ stair: "sandstone_stairs", material: "sandstone" },
		{ stair: "smooth_sandstone_stairs", material: "smooth_sandstone" },
		{ stair: "red_sandstone_stairs", material: "red_sandstone" },
		{ stair: "smooth_red_sandstone_stairs", material: "smooth_red_sandstone" }
	]
	
	const OCEAN_TYPES =
	[
		{ stair: "prismarine_stairs", material: "prismarine" },
		{ stair: "prismarine_brick_stairs", material: "prismarine_bricks" },
		{ stair: "dark_prismarine_stairs", material: "dark_prismarine" }
	]
	
	const NETHER_TYPES =
	[
		{ stair: "nether_brick_stairs", material: "nether_bricks" },
		{ stair: "red_nether_brick_stairs", material: "red_nether_bricks" },
		{ stair: "blackstone_stairs", material: "blackstone" },
		{ stair: "polished_blackstone_stairs", material: "polished_blackstone" },
		{ stair: "polished_blackstone_brick_stairs", material: "polished_blackstone_bricks" },
		{ stair: "quartz_stairs", material: "quartz_block" },
		{ stair: "smooth_quartz_stairs", material: "smooth_quartz" }
	]
	
	const AETHER_TYPES =
	[
		{ stair: "skyroot_stairs", material: "skyroot_planks" },
		{ stair: "holystone_stairs", material: "holystone" },
		{ stair: "mossy_holystone_stairs", material: "mossy_holystone" },
		{ stair: "holystone_brick_stairs", material: "holystone_bricks" },
		{ stair: "icestone_stairs", material: "icestone" },
		{ stair: "aerogel_stairs", material: "aerogel" },
		{ stair: "carved_stairs", material: "carved_stone" },
		{ stair: "angelic_stairs", material: "angelic_stone" },
		{ stair: "hellfire_stairs", material: "hellfire_stone" }
	]
	
	const TWILIGHT_WOOD_TYPES = [ "twilight_oak", "canopy", "mangrove", "dark", "time", "transformation", "mining", "sorting" ]
	
	const TWILIGHT_CASTLE_TYPES =
	[
		{ stair: "castle_brick_stairs", material: "castle_brick" },
		{ stair: "worn_castle_brick_stairs", material: "worn_castle_brick" },
		{ stair: "cracked_castle_brick_stairs", material: "cracked_castle_brick" },
		{ stair: "mossy_castle_brick_stairs", material: "mossy_castle_brick" },
		{ stair: "encased_castle_brick_stairs", material: "encased_castle_brick_tile" },
		{ stair: "bold_castle_brick_stairs", material: "bold_castle_brick_tile" }
	]
	
	const TWILIGHT_NAGA_TYPES = [ "nagastone", "cracked_nagastone", "mossy_nagastone" ]
	
	const swappedBlockDrops = []
	
	WOOD_TYPES.forEach(wood => { swappedBlockDrops.push ([ `minecraft:${wood}_stairs`, `minecraft:${wood}_planks` ])});
	[STONE_TYPES, BRICK_TYPES, SANDSTONE_TYPES, OCEAN_TYPES, NETHER_TYPES, COPPER_TYPES].forEach(group => { group.forEach(item => { swappedBlockDrops.push( [ `minecraft:${item.stair}`, `minecraft:${item.material}` ])})})
	AETHER_TYPES.forEach(item => { swappedBlockDrops.push( [ `aether:${item.stair}`,`aether:${item.material}` ] )})
	TWILIGHT_WOOD_TYPES.forEach(wood => { swappedBlockDrops.push([ `twilightforest:${wood}_stairs`, `twilightforest:${wood}_planks` ])})
	TWILIGHT_CASTLE_TYPES.forEach(item => { swappedBlockDrops.push([ `twilightforest:${item.stair}`,`twilightforest:${item.material}` ])})
	
	ServerEvents.blockLootTables(event =>
	{
		swappedBlockDrops.forEach(([blockID, dropID]) => { event.addSimpleBlock(blockID, dropID) })
		TWILIGHT_NAGA_TYPES.forEach(variant =>
		{
				const dropID = `twilightforest:${variant.replace('nagastone', 'etched_nagastone')}`
				const pattern = new RegExp(`^twilightforest:${variant}_stairs_(left|right)$`)
				event.addSimpleBlock(pattern, dropID)
		})
	})
})()
