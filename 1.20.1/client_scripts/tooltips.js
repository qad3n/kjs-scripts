// requires obliterator.js and removed_content.js and helpers.js

(() =>
{
	const MATH = global.MATH
	const HELPERS = global.HELPERS
	
	const TOOLTIPS =
	[
	]
	
	const NAME_COLORS =
	[
	]
	
	const Screen = Java.loadClass("net.minecraft.client.gui.screens.Screen")
	
	const IGNORE_TERMS = 
	[ 
		/disc/
	]
	
	function isIgnored(item)
	{
		const stringID = String(item.id)
		return HELPERS.matchesAnyTerm(stringID, IGNORE_TERMS)
	}
	
	ItemEvents.tooltip(tooltips =>
	{
		tooltips.addAdvanced(Ingredient.all, (item, advanced, text) =>
		{
			const ignore = isIgnored(item)
			let start = MATH.startIndex(ignore)
			
			if (!ignore)
				text.set(0, Text.of(text.get(0).string).white().italic(false))
				
			HELPERS.pruneTextFrom(text, start, MATH.lastIndex(text.size()))
			
			if (!advanced)
				return
				
			if (item.maxDamage > 0)
			{
				const durLine = MATH.durabilityLine(item.maxDamage, item.damageValue || 0)
				if (durLine)
					text.add(Text.gray(durLine))
			}
				
			text.add(Text.darkGray(item.id))
			if (item.nbt)
			{
				if (Screen.hasAltDown && Screen.hasAltDown())
					text.add(Text.of("NBT: ").append(Text.prettyPrintNbt(item.nbt)))
				else
					text.add(Text.darkGray("NBT: (hold ALT)"))
			}
		})
		
		NAME_COLORS.forEach(obj =>
		{
			tooltips.addAdvanced(obj.ID, (item, advanced, text) =>
			{
				let styled = Text.of(text.get(0).string)[obj.colorMethod]()
				if (!obj.italic)
					styled = styled.italic(false)
					
				text.set(0, styled)
			})
		})
		
		tooltips.addAdvanced(Ingredient.of(global.REMOVED), (item, advanced, text) =>
		{
			if (!advanced)
				text.clear()
				
			text.add(Text.of("REMOVED ITEM").red().italic(false))
		})
		
		TOOLTIPS.forEach(obj =>
		{
			tooltips.addAdvanced(obj.ID, (item, advanced, text) =>
			{
				if (!tooltips.shift)
					return
					
				let start = MATH.startIndex(isIgnored(item))
				
				const lines = HELPERS.asLines(obj.description)
				for (let i = 0; i < lines.length; i++)
				{
					// works around ModernFix issue 400
					HELPERS.deDupeTooltip(text, lines[i], start)
					start++
				}
			})
		})
	})
})()
