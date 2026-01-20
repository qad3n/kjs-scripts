//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Recreates old behaviours where mushrooms could be placed at any light
on dirt, grass blocks, stone, and mycelium

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const BlockPlaceContext = Java.loadClass("net.minecraft.world.item.context.BlockPlaceContext")
	const RightClickBlock = Java.loadClass("net.minecraftforge.event.entity.player.PlayerInteractEvent$RightClickBlock")
	const InteractionHand = Java.loadClass("net.minecraft.world.InteractionHand")
	
	const Direction = Java.loadClass("net.minecraft.core.Direction")
	
	const InteractionResult = Java.loadClass("net.minecraft.world.InteractionResult")
	const EventResult = Java.loadClass("net.minecraftforge.eventbus.api.Event$Result")
	
	const mushroomByItemID =
	{
		"minecraft:red_mushroom": Blocks.RED_MUSHROOM,
		"minecraft:brown_mushroom": Blocks.BROWN_MUSHROOM
	}
	
	function getMushroomBlock(stack)
	{
		const itemID = String(stack.getItem().builtInRegistryHolder().key().location())
		const mushroomBlock = mushroomByItemID[itemID]
		return mushroomBlock === undefined ? null : mushroomBlock
	}
	
	function isAllowedSupportBlock(state) { return state.is(Blocks.DIRT) || state.is(Blocks.GRASS_BLOCK) || state.is(Blocks.STONE) }
	
	function cancelVanilla(event, interactionResult)
	{
		event.setUseBlock(EventResult.DENY)
		event.setUseItem(EventResult.DENY)
		event.setCancellationResult(interactionResult)
		event.setCanceled(true)
	}
	
	NativeEvents.onEvent(RightClickBlock, event =>
	{
		if (event.getHand() !== InteractionHand.MAIN_HAND)
			return
		if (event.getFace() !== Direction.UP)
			return
			
		const stack = event.getItemStack()
		if (stack.isEmpty())
			return
			
		const mushroomBlock = getMushroomBlock(stack)
		if (mushroomBlock === null)
			return
			
		const level = event.getLevel()
		const clickedPos = event.getPos()
		const clickedState = level.getBlockState(clickedPos)
		
		if (!isAllowedSupportBlock(clickedState))
		{
			cancelVanilla(event, InteractionResult.FAIL)
			return
		}
		
		const placePos = clickedPos.above()
		const placeState = level.getBlockState(placePos)
		
		const player = event.getEntity()
		const placeContext = new BlockPlaceContext(player, event.getHand(), stack, event.getHitVec())
		
		if (!(placeState.isAir() || placeState.canBeReplaced(placeContext)))
			return
			
		cancelVanilla(event, InteractionResult.SUCCESS)
		if (level.isClientSide())
			return
			
		level.setBlock(placePos, mushroomBlock.defaultBlockState(), 3)
		
		//if (!player.isCreative()) // Obsolete, technically
			stack.shrink(1)
	})
})()
