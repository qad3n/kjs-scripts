// Minecraft 1.20.1 (KubeJS 6.x)
// Modifies entity loot tables using ServerEvents.entityLootTables.
//
// Each "roll" is an independent weighted random pick from the pool.
// "drop_nothing_chance" is implemented by adding an empty entry with computed weight.

(() =>
{
	const MATH = global.MATH
	
	const ENTITIES =
	[
		{
			entity: "minecraft:blaze",
			replace: true,
			rolls: 2,
			drop_nothing_chance: 0.35,
			items: [ "minecraft:fire_charge", "minecraft:flint", "minecraft:nether_brick" ]
		},
		{
			entity: "minecraft:pig",
			replace: true,
			rolls: 2,
			drop_nothing_chance: 0.33,
			items: [ "minecraft:porkchop" ]
		},
		{
			entity: "twilightforest:minotaur",
			replace: true,
			rolls: 1,
			drop_nothing_chance: 0.5,
			items: [ "twilightforest:raw_meef" ]
		},
		{
			entity: "twilightforest:armored_giant",
			replace: true,
			rolls: 2,
			drop_nothing_chance: 0.15,
			items: [ "twilightforest:giant_cobblestone", "twilightforest:giant_log" ]
		},
		{
			entity: "twilightforest:giant_miner",
			replace: true,
			rolls: 2,
			drop_nothing_chance: 0.15,
			items: [ "twilightforest:giant_cobblestone", "twilightforest:giant_log" ]
		}
	]
	
////////////////////////////////////////////////////////////////////////

	ServerEvents.entityLootTables(event =>
	{
		ENTITIES.forEach(cfg =>
		{
			const items = cfg.items
			if (!items || items.length === 0)
				return
				
			const rolls = Math.max(0, cfg.rolls ?? 1)
			const emptyW = MATH.emptyChance(cfg.drop_nothing_chance ?? 0, items.length)
			
			const apply = loot =>
			{
				loot.addPool(pool =>
				{
					pool.rolls = rolls
					
					items.forEach(ID => pool.addItem(ID, 1))
					
					if (emptyW > 0)
						pool.addEmpty(emptyW)
				})
			}
			
			if (cfg.replace)
				event.addEntity(cfg.entity, apply)
			else
				event.modifyEntity(cfg.entity, apply)
		})
	})
})()
