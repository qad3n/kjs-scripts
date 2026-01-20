////////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Hides items from the REI menu & works in conjunction with the obliterator script

[THIS SCRIPT REQUIRES]:
- RoughlyEnoughItems
- server_scripts/obliterator.js
- startup_scripts/removed_content
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const HIDE_ITEMS =
	[
		"minecraft:white_banner",
		"minecraft:black_banner",
		
		"usefulbackpacks:backpack_small",
		
		"computercraft:turtle_normal",
		"computercraft:turtle_advanced",
		"computercraft:pocket_computer_normal",
		"computercraft:pocket_computer_advanced",
		
		"xercapaint:item_pallete"
	]
	
	REIEvents.hide("item", event =>
	{
		global.REMOVED.forEach(item => event.hide(item))
		
		event.hide(Ingredient.customNBT(Ingredient.of(HIDE_ITEMS), nbt => Object.keys(nbt).length > 0))
		
		// Exception for the way disk drive colors are handled in ComputerCraft
		event.hide(Ingredient	.customNBT(Ingredient.of("computercraft:disk"), nbt => nbt.Color !== 15790320))
	})
	
	REIEvents.hide("fluid", event => { global.FLUIDS.forEach(fluid => event.hide(fluid)) })
	REIEvents.removeCategories(event => { global.CATEGORIES.forEach(category => event.remove(category)) })
})()
