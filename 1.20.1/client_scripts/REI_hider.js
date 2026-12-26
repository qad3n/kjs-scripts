// requires RoughlyEnoughItems and obliterator.js and removed_content.js

(() =>
{
	const HIDE_NBT_ITEMS =
	[
	]
	
	REIEvents.hide("item", event =>
	{
		event.hide(Ingredient.of(global.REMOVED))
		
		event.hide(Ingredient.customNBT(Ingredient.of(HIDE_NBT_ITEMS), nbt => Object.keys(nbt).length > 0))
	})
	
	REIEvents.hide("fluid", event => { global.FLUIDS.forEach(fluid => event.hide(fluid)) })
	REIEvents.removeCategories(event => { global.CATEGORIES.forEach(category => event.remove(category)) })
})()
