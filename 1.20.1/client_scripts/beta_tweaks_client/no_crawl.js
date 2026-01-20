//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Removes crawling & swimming stances

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const PlayerTickEvent = Java.loadClass("net.minecraftforge.event.TickEvent$PlayerTickEvent")
	
	const Phase = Java.loadClass("net.minecraftforge.event.TickEvent$Phase")
	const Pose = Java.loadClass("net.minecraft.world.entity.Pose")
	
	NativeEvents.onEvent(PlayerTickEvent, event =>
	{
		if (!event || event.phase !== Phase.END)
			return
			
		const player = event.player
		if (!player)
			return
			
		const level = player.level
		if (!level || !level.isClientSide)
			return
			
		if (player.getPose() !== Pose.SWIMMING)
			return
			
		if (player.isSwimming && player.isSwimming())
			player.setSwimming(false)
			
		player.setPose(Pose.STANDING)
	})
})()
