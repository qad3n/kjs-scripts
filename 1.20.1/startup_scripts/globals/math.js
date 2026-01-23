(() =>
{
	const IMPLEMENT_MATH =
	{
		toInt: (n) => n | 0,
		
		centerPos: (containerSize, contentSize) => (containerSize - contentSize) / 2,
		
		centerRect: (containerW, containerH, rectW, rectH) =>
		({
			x: (containerW - rectW) / 2,
			y: (containerH - rectH) / 2
		}),
		
		startIndex(ignored) { return ignored ? 2 : 1 },
		
		lastIndex(size)
		{
			const n = size | 0
			return n > 0 ? (n - 1) : -1
		},
		
		distBlocks(ax, ay, az, bx, by, bz)
		{
			const dx = ax - bx
			const dy = ay - by
			const dz = az - bz
			return Math.floor(Math.sqrt(dx * dx + dy * dy + dz * dz))
		},
		
		distBlocksXZ(ax, az, bx, bz)
		{
			const dx = ax - bx
			const dz = az - bz
			return Math.floor(Math.sqrt(dx * dx + dz * dz))
		},
		
		dirFromYaw(yaw)
		{
			const y = ((yaw % 360) + 360) % 360
			return ["South", "West", "North", "East"][Math.floor((y + 45) / 90) % 4]
		},
		
		scaleVelocity(entity, multiplier)
		{
			entity.motionX *= multiplier
			entity.motionY *= multiplier
			entity.motionZ *= multiplier
		},
		
		clampVelocity(entity, maxSpeed)
		{
			const vx = entity.motionX
			const vy = entity.motionY
			const vz = entity.motionZ
			
			const speedSq = vx * vx + vy * vy + vz * vz
			const maxSq = maxSpeed * maxSpeed
			
			if (speedSq <= maxSq)
				return
				
			const scale = maxSpeed / Math.sqrt(speedSq)
			entity.motionX *= scale
			entity.motionY *= scale
			entity.motionZ *= scale
		},
		
		emptyChance(prob, itemCount)
		{
			if (prob <= 0 || itemCount <= 0)
				return 0
				
			if (prob >= 1)
				return 1000000000
				
			return Math.max(1, Math.round((prob / (1 - prob)) * itemCount))
		},
		
		durabilityRemaining(maxDamage, damageUsed)
		{
			const max = maxDamage || 0
			if (max <= 0)
				return null
				
			const used = damageUsed || 0
			return max - used
		},
		
		durabilityLine(maxDamage, damageUsed)
		{
			const max = maxDamage || 0
			if (max <= 0)
				return null
				
			const used = damageUsed || 0
			return "Durability: " + (max - used) + " / " + max
		},
		
		calculateWorldTime(totalTicks, ticksPerDay)
		{
			const t = totalTicks | 0
			const days = Math.floor(t / ticksPerDay)
			
			const ticks = ((t % ticksPerDay) + ticksPerDay) % ticksPerDay
			
			const hours24 = (Math.floor(ticks / 1000) + 6) % 24
			const minutes = Math.floor(((ticks % 1000) * 60) / 1000)
			
			const ampm = hours24 >= 12 ? "PM" : "AM"
			let hour12 = hours24 % 12
			if (hour12 === 0)
				hour12 = 12
				
			return { days: days, hour12: hour12, minutes: minutes, ampm: ampm }
		},
		
		seaLevelDelta(y, seaLevel)
		{
			const delta = y - seaLevel
			const abs = Math.abs(delta)
			return { delta: delta, abs: abs }
		}
	}
	
	global.MATH = Object.assign(global.MATH || {}, IMPLEMENT_MATH)
})()
