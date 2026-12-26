const ITEM_STACK =
[
]

ItemEvents.modification(event =>
{
	ITEM_STACK.forEach(entry =>
	{
		const ID = typeof entry === "object" && !(entry instanceof RegExp) ? entry.ID : entry
		const size = typeof entry === "object" && !(entry instanceof RegExp) ? entry.size : 1
		
		event.modify(ID, i => { i.maxStackSize = size })
	})
})
