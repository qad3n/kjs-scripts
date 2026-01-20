//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Recreates old behaviour where food was always edible no matter what

*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const BuiltInRegistries = Java.loadClass("net.minecraft.core.registries.BuiltInRegistries")
	const itemRegistry = BuiltInRegistries.ITEM
	
	ItemEvents.modification(event =>
	{
		const keysIter = itemRegistry.keySet().iterator()
		while (keysIter.hasNext())
		{
			let itemKey = keysIter.next().toString()
			event.modify(itemKey, item =>
			{
				if (item.foodProperties == null)
					return
				
				item.foodProperties = food => food.alwaysEdible()
			})
		}
	})
})()
