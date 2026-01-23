(() =>
{
	const HELPERS = global.HELPERS
	
	const IMPLEMENT_WORLD_DATA =
	{
		playerCtx(p, data)
		{
			return {
				p: p,
				x: data.toInt(p.x),
				y: data.toInt(p.y),
				z: data.toInt(p.z),
				dim: HELPERS.dimID(p),
				yaw: p.yaw
			}
		},
		
		biomeNameAtPlayer(p, unknownBiome)
		{
			const holder = p.level.getBiome(p.blockPosition())
			const opt = holder.unwrapKey()
			
			if (!opt.isPresent())
				return unknownBiome
				
			let name = String(opt.get().location().getPath()).split("_").map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(" ")
				
			if (name.startsWith("Beta "))
				name = name.slice(5)
				
			return name
		},
		
		getClientWorldSpawnPos(level)
		{
			if (level.getSharedSpawnPos)
				return level.getSharedSpawnPos()
				
			return level.getLevelData().getSpawnPos()
		},
		
		lodestoneDataFromStack(stack, MATH)
		{
			const pos = stack.nbt && stack.nbt.LodestonePos
			if (!pos || pos.X === undefined)
				return null
				
			const dim = stack.nbt.LodestoneDimension ? String(stack.nbt.LodestoneDimension) : null
			return { x: MATH.toInt(pos.X), y: MATH.toInt(pos.Y), z: MATH.toInt(pos.Z), dim: dim }
		},
		
		getLastDeathInfo(p)
		{
			const opt = p.getLastDeathLocation()
			if (!opt.isPresent())
				return null
				
			const gp = opt.get()
			return { pos: gp.pos(), dim: gp.dimension() }
		},
	}
	
	global.WORLD_DATA = Object.assign(global.WORLD_DATA || {}, IMPLEMENT_WORLD_DATA)
})()
