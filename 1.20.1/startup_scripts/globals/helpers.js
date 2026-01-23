(() =>
{
	const IMPLEMENT_HELPERS =
	{
		keyToString(k)
		{
			if (typeof k === "string")
				return k
			if (k && k.location)
				return String(k.location())
			return String(k)
		},
		
		dimID(p) { return this.keyToString(p.level.dimension) },
		
		asLines(description)
		{
			if (Array.isArray(description))
				return description
				
			return String(description).split("\n")
		},
		
		pruneTextFrom(text, start, lastIndex)
		{
			for (let i = lastIndex; i >= start; i--)
				text.remove(i)
		},
		
		pluralize(count, singular, plural)
		{
			if (!plural)
				plural = singular + "s"
				
			return count === 1 ? singular : plural
		},
		
		matchesAnyTerm(stringID, terms)
		{
			const s = String(stringID)
			return (terms || []).some(term =>
			{
				if (term instanceof RegExp)
					return term.test(s)
					
				return s.includes(String(term))
			})
		},
		
		itemIDof(stack)
		{
			if (!stack || (stack.isEmpty && stack.isEmpty()))
				return null
				
			const item = stack.getItem && stack.getItem()
			if (!item || !item.builtInRegistryHolder)
				return null
				
			const key = item.builtInRegistryHolder().key().location()
			return key ? String(key) : null
		},
		
		deDupeTooltip(text, s, index)
		{
			let n = text.size()
			for (let i = 1; i < n; i++)
			{
				let line = text.get(i)
				let str = line && line.string ? line.string : ""
				if (str === s)
					return
			}
			
			if (index === undefined)
				text.add(Text.gray(s))
			else
				text.add(index, Text.gray(s))
		}
	}
	
	global.HELPERS = Object.assign(global.HELPERS || {}, IMPLEMENT_HELPERS)
})()
