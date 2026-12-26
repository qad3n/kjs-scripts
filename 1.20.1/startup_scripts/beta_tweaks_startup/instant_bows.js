// pairs with bow_tweaks.js

(() =>
{
	ItemEvents.modification(event =>
	{
		event.modify(Ingredient.all, item =>
		{
			if (!item.bow)
				return
				
			item.bow(bow => { bow.modifyBow(attributes => { attributes.fullChargeTick(1).arrowSpeed(1.5) }) })
		})
	})
})()
