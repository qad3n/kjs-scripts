//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Recreates old behaviour where food was always edible no matter what

*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	ItemEvents.modification(event =>
	{
		event.modify(Ingredient.all, item =>
		{
			if (item.foodProperties == null)
				return
				
			item.foodProperties = food => food.alwaysEdible()
		})
	})
})()
