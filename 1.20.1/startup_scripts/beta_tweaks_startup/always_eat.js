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
