//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Disables the functionality of the offhand via binds or non GUI methods

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
////////////////////////////////////////////////////////////////////////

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
	const LAST_OFFHAND_TICK = "kjs_no_offhand_last_tick"
	
	function clearOffhand(player)
	{
		if (player.isFake && player.isFake())
			return
			
		const offhandStack = player.offHandItem
		if (offhandStack.empty)
			return
			
		const now = player.level.levelData.gameTime
		const pd = player.persistentData
		if (pd.getLong(LAST_OFFHAND_TICK) === now)
			return
			
		pd.putLong(LAST_OFFHAND_TICK, now)
		
		const toReturn = offhandStack.copy()
		
		player.offHandItem = Item.of("minecraft:air")
		player.give(toReturn)
	}
	
	PlayerEvents.inventoryChanged(event => { clearOffhand(event.player) })
	PlayerEvents.inventoryOpened(event => { clearOffhand(event.player) })
})()
