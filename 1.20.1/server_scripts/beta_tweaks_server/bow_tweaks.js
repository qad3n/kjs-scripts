// requires RangedJS and math.js

(() =>
{
	const $BowItem = Java.loadClass("net.minecraft.world.item.BowItem")
	
	const MATH = global.MATH
	
	const fullDrawTicks = 15
	const fullyDrawnVelocityMultiplier = 3.0
	const maxSpeed = 3.0
	
	const pdKeyStart = "kjsBowHoldStartTick"
	const pdKeyHolding = "kjsBowHolding"
	
	const ARROW_ID_REGEX = /:.*arrow/i
	
	ItemEvents.rightClicked(event =>
	{
		const { player, item, level } = event
		if (!player || !item || !level)
			return
		if (level.isClientSide())
			return
		if (!(item.item instanceof $BowItem))
			return
			
		const pd = player.persistentData
		if (!pd.getBoolean(pdKeyHolding))
			pd.putBoolean(pdKeyHolding, true)
			
		pd.putLong(pdKeyStart, level.levelData.gameTime)
	})
	
	PlayerEvents.tick(event =>
	{
		const player = event.player
		if (!player)
			return
			
		const level = player.level
		if (!level || level.isClientSide())
			return
			
		const pd = player.persistentData
		if (!pd.getBoolean(pdKeyHolding))
			return
			
		if (player.isUsingItem())
			return
			
		pd.putBoolean(pdKeyHolding, false)
	})

	PlayerEvents.loggedOut(event =>
	{
		const player = event.player
		if (!player)
			return
			
		const pd = player.persistentData
		if (!pd.getBoolean(pdKeyHolding))
			return
			
		pd.putBoolean(pdKeyHolding, false)
	})

	EntityEvents.spawned(event =>
	{
		const { entity, level } = event
		if (!entity || !level)
			return
			
		const clientSide = typeof level.isClientSide === "function" ? level.isClientSide() : level.isClientSide
		if (clientSide)
			return
			
		const shooter = entity.owner
		if (!shooter || !shooter.isPlayer())
			return
			
		const pd = shooter.persistentData
		if (!pd.getBoolean(pdKeyHolding))
			return
			
		const typeID = String(entity.type)
		if (!ARROW_ID_REGEX.test(typeID))
			return
			
		const heldTicks = level.levelData.gameTime - pd.getLong(pdKeyStart)
		if (heldTicks < fullDrawTicks)
			return
			
		if (!MATH || !MATH.scaleVelocity || !MATH.clampVelocity)
			return
			
		MATH.scaleVelocity(entity, fullyDrawnVelocityMultiplier)
		MATH.clampVelocity(entity, maxSpeed)
	})
})()
