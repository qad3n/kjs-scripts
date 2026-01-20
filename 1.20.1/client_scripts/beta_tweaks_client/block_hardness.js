////////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Recreates old beta block break timings for functional blocks

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const BREAK_TIMINGS =
	{
		"minecraft:furnace": 7,
		"minecraft:ender_chest" : 7,
		"minecraft:observer": 7,
		"minecraft:hopper": 7,
		"minecraft:dispenser": 7,
		"minecraft:dropper": 7,
		"minecraft:sculk_sensor": 7,
		"minecraft:conduit": 7,
		"minecraft:bell": 7,
		"minecraft:lodestone": 7,
		"minecraft:respawn_anchor": 7,
		"minecraft:claibrated_sculk_sensor": 7,
		
		"minecraft:piston" : 5,
		"minecraft:sticky_piston" : 5,
		"minecraft:daylight_detector" : 5,
		"minecraft:lectern" : 5,
		"minecraft:bee_nest" : 5,
		"minecraft:bee_hive" : 5,
		"minecraftt:target" : 5,
		"minecraft:loom" : 5,
		"minecraft:cartography_table" : 5,
		"minecraft:smithing_table" : 5,
		"minecraft:crafting_table" : 5,
		"minecraft:note_block" : 5,
		"minecraft:jukebox" : 5,
		
		"ironfurnaces:copper_furnace": 7,
		"ironfurnaces:iron_furnace": 7,
		"ironfurnaces:gold_furnace": 7,
		"ironfurnaces:diamond_furnace": 7,
		"ironfurnaces:netherite_furnace": 7,
		
		"twilight_forest:trophy_pedestal" : 7,
		"twilight_forest:death_tome_spawner" : 7,
		
		"supplementaries:pedestal" : 7,
		"supplementaries:cage" : 7,
		"supplementaries:globe" : 7,
		"supplementaries:cog_block" : 7,
		"supplementaries:relayer" : 7,
		"supplementaries:lock_block" : 7,
		"supplementaries:turn_table" : 7,
		"supplementaries:crystal_display" : 7,
		"supplementaries:crank" : 7,
		"supplementaries:clock_block" : 5,
		"supplementaries:bellows" : 5,
		"supplementaries:speaker_block" : 5,
		"supplementaries:blackboard" : 5,
		"supplementaries:bamboo_spikes" : 5,
		"supplementaries:spring_launcher" : 5,
		
		"prettypipes:item_terminal" : 7,
		"prettypipes_crafting_terminal" : 7,
		"prettypipes:pressurizer" : 7,
		
		"expandedstorage:old_iron_chest" : 7,
		"expandedstorage:old_gold_chest" : 7,
		"expandedstorage:old_diamond_chest" : 7,
		"expandedstorage:old_netherite_chest" : 7,

		"computercraft:computer_normal" : 7,
		"computercraft:computer_advanced" : 7,
		"computercraft:turtle_normal" : 7,
		"computercraft:turtle_advanced" : 7,
		
		"computercraft:speaker" : 7,
		"computercraft:disk_drive" : 7,
		"computercraft:printer" : 7,
		"computercraft:monitor_normal" : 7,
		"computercraft:monitor_advanced" : 7,
		"computercraft:wireless_modem_normal" : 7,
		"computercraft:wireless_modem_advanced" : 7,
		"computercraft:wired_modem_full" : 7,
		"computercraft:redstone_relay" : 7,
		"computercraft:wired_modem" : 7,
		
		"aether:altar" : 7,
		"aether:freezer" : 7,
		"aether:incubator" : 7,
		"aether:sun_altar" : 7,
		
		"mimi:listener" : 7,
		"mimi:mechanicalmasetro" : 7,
		"mimi:transmitterblock" : 7,
		"mimi:receiver" : 7,
		"mimi:tuningtable" : 7,
		"mimi:listener" : 7,
		"mimi:effectemitter" : 7,
		"mimi:relay" : 7,
		"mimi:piano" : 5,
		"mimi:drums" : 5,
		
		"waystones:waystone" : 7,
		"waystones:mossy_waystone" : 7,
		"waystones:sandy_waystone" : 7,
		
		"entitydetectors:player_detector" : 7
	}

	const BreakSpeedEvent = Java.loadClass("net.minecraftforge.event.entity.player.PlayerEvent$BreakSpeed")

	NativeEvents.onEvent(BreakSpeedEvent, event =>
	{
		const player = event.getEntity()
		if (!player || player.isCreative() || player.isSpectator())
			return
			
		const blockState = event.getState()
		if (!blockState)
			return
			
		const breakSeconds = BREAK_TIMINGS[String(blockState.getBlock().builtInRegistryHolder().key().location())]
		if (breakSeconds === undefined)
			return
			
		const position = event.getPosition()
		if (!position)
			return
			
		const destroySpeed = blockState.getDestroySpeed(player.level, position)
		if (destroySpeed < 0.0)
			return
			
		const breakTicks = breakSeconds * 20.0 - 20.0
		if (breakTicks <= 0.0)
			return
			
		const cappedSpeed = (destroySpeed * 30.0) / breakTicks
		if (event.getNewSpeed() !== cappedSpeed)
			event.setNewSpeed(cappedSpeed)
	})
})()
