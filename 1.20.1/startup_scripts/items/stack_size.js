//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Change the stack size of any item. Defaults to 1 if not specified.

*/
////////////////////////////////////////////////////////////////////////

const ITEM_STACK =
[
	///key$/, // All types of keys
	///flag_\w+$/, // Flags (Just doing it as an exception because it starts with flag_)
	///(?:_door|_trapdoor|sign|fence_gate|banner|head|skull|trophy)$/, // Blocks, single stack
	///(?:apple|chop|cod|venison|meef|berry)$/, // Foods, single stack
	
	// Minecraft
	//{ ID: /^minecraft:(painting|item_frame)$/, size: 16 }, // Blocks, 16 stack
	
	//"minecraft:compass" (Will default to 1)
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
