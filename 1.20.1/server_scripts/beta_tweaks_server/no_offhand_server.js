//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Disables the functionality of the offhand via binds or non GUI methods

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	PlayerEvents.tick(event =>
	{
		const player = event.player
		if (!player || player.isFake && player.isFake())
			return
			
		const offhandStack = player.offHandItem
		if (!offhandStack || offhandStack.empty)
			return
			
		const toReturn = offhandStack.copy()
		
		player.offHandItem = Item.of('minecraft:air')
		
		player.give(toReturn)
	})
})()
