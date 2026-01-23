////////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

A better item NBT viewer & tooltip system that
allows you to define custom tooltips for any item

By default all vanilla colors and tooltips are wiped clean

Tooltips are visible when holding the shift key

FIXES TOOLTIP DUPLICATION BUG: 
- https://github.com/embeddedt/ModernFix/issues/400 

[THIS SCRIPT REQUIRES]:
- server_scripts/obliterator.js
- startup_scripts/removed_content.js
- startup_scripts/globals/helpers.js
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const MATH = global.MATH
	const HELPERS = global.HELPERS
	
	// Regex supported
	const TOOLTIPS =
	[
		// Examples:
		// Description array has no line limit
		//{ ID: "minecraft:iron_door", description: "Opens only when powered" }
		//{ ID: "minecraft:ender_pearl", description: ["Teleports hit entity randomly nearby", "Pulls nearby entities on land" ] }
		//{ ID: /_chalk/, description: "Draws markers on blocks" }
	]
	
	const NAME_COLORS =
	[
		// Examples:
		//{ ID: "minecraft:enchanted_golden_apple", colorMethod: "lightPurple", italic: false }
		//{ ID: "twilightforest:mazebreaker_pickaxe", colorMethod: "aqua", italic: false }
	]
	
	const Screen = Java.loadClass("net.minecraft.client.gui.screens.Screen")
	
	const IGNORE_TERMS = 
	[ 
		// Useful if anything particular renders info in a tooltip like disc names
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
					HELPERS.deDupeTooltip(text, lines[i], start)
					start++
				}
			})
		})
	})
})()
