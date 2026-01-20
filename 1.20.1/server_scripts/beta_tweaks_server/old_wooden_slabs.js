//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Recreates old behaviours where wooden slabs acted like stone slabs, were
mined with pickaxes, and could not be burned

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const ResourceLocation = Java.loadClass("net.minecraft.resources.ResourceLocation")
	const BuiltInRegistries = Java.loadClass("net.minecraft.core.registries.BuiltInRegistries")
	
	function setNonFlammable(blockID)
	{
		const rl = new ResourceLocation(blockID)
		if (!BuiltInRegistries.BLOCK.containsKey(rl))
			return
			
		const block = BuiltInRegistries.BLOCK.get(rl)
		Blocks.FIRE.setFlammable(block, 0, 0) // encouragement = 0, flammability = 0
	}
	
	ServerEvents.tags("block", tag =>
	{
		const IDs = tag.get("minecraft:wooden_slabs").getObjectIds()
		IDs.forEach(ID => setNonFlammable(String(ID)))
		
		tag.remove("minecraft:mineable/axe", "#minecraft:wooden_slabs")
		tag.add("minecraft:mineable/pickaxe", "#minecraft:wooden_slabs")
	})
})()
