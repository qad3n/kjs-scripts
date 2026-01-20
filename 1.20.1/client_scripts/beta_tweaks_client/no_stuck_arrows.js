//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Removes the visibility of arrows stuck in players

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const PlayerTickEvent = Java.loadClass("net.minecraftforge.event.TickEvent$PlayerTickEvent")
	const Phase = Java.loadClass("net.minecraftforge.event.TickEvent$Phase")
	
	NativeEvents.onEvent(PlayerTickEvent, event =>
	{
		if (!event || event.phase !== Phase.END)
			return
			
		const player = event.player
		if (!player)
			return
			
		if (player.setArrowCount)
			player.setArrowCount(0)
			
		if (player.setStingerCount)
			player.setStingerCount(0)
	})
})()
