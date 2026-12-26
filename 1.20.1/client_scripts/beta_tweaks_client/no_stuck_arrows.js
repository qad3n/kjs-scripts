// requires EventsJS

PlayerEvents.tick(event =>
{
	const player = event.player
	if (!player)
		return
		
	if (!player.getArrowCount 
		|| !player.setArrowCount 
		|| !player.getStingerCount 
		|| !player.setStingerCount)
		return
		
	const arrows = player.getArrowCount()
	if (arrows > 0)
		player.setArrowCount(0)
		
	const stingers = player.getStingerCount()
	if (stingers > 0)
		player.setStingerCount(0)
})
