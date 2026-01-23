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
		// Example:
		//"minecraft:furnace": 7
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
		const breakTicks = breakSeconds * 20.0 - 20.0
		
		if (destroySpeed < 0.0 || breakTicks <= 0.0)
			return
			
		const cappedSpeed = (destroySpeed * 30.0) / breakTicks
		
		if (event.getNewSpeed() !== cappedSpeed)
			event.setNewSpeed(cappedSpeed)
	})
})()
