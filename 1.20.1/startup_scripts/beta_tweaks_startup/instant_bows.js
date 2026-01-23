//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Recreates old behaviour where bows could be fired instantly
Special modded bows fire instantly but can still be pulled back
To fix the arrow distance scaling with the pullback of the bow, check server_scripts/bow_tweaks.js

*/
////////////////////////////////////////////////////////////////////////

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
