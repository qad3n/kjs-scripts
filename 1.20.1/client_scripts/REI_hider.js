////////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Hides items from the REI menu & works in conjunction with the obliterator script

[THIS SCRIPT REQUIRES]:
- RoughlyEnoughItems
- server_scripts/obliterator.js
- startup_scripts/removed_content.js
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	// Regex supported
	const HIDE_NBT_ITEMS =
	[
		// Example: Can hide "Ominous Banner" without hiding "White Banner"
		//"minecraft:white_banner"
	]
	
	REIEvents.hide("item", event =>
	{
		event.hide(Ingredient.of(global.REMOVED))
		
		event.hide(Ingredient.customNBT(Ingredient.of(HIDE_NBT_ITEMS), nbt => Object.keys(nbt).length > 0))
		
		// Example for manual intervention:
		// Exception for the way disk drive colors are handled in ComputerCraft, hiding all colors but the base
		// event.hide(Ingredient.customNBT(Ingredient.of("computercraft:disk"), nbt => nbt.Color !== 15790320))
	})
	
	REIEvents.hide("fluid", event => { global.FLUIDS.forEach(fluid => event.hide(fluid)) })
	REIEvents.removeCategories(event => { global.CATEGORIES.forEach(category => event.remove(category)) })
})()
