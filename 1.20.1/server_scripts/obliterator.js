// requires LootJS and EntityJS and AdvancementsJS and removed_content.js

(() =>
{
	const REMOVED_INGREDIENT = Ingredient.of(global.REMOVED)
	
	const REMOVED_ENTITY_SET = new Set(global.REMOVED_ENTITIES ?? [])
	
	const PD_LAST_PURGE_TICK = "kjsObliterateLastPurgeTick"
	
	const ITEM_SWEEP_INTERVAL_TICKS = 1
	
	const removedStack = itemStack => { return itemStack && !itemStack.empty && REMOVED_INGREDIENT.test(itemStack) }
	const removedBlockID = blockID => { return global.REMOVED.includes(blockID) }
	
	const handleItemEvent = (itemEvent, mode) =>
	{
		if (mode === "cancel")
			itemEvent.cancel()
		else if (mode === "delete")
			itemEvent.item.setCount(0)
	}
	
	const sanitizeStack = itemStack =>
	{
		if (!itemStack || itemStack.empty)
			return
		
		if (removedStack(itemStack))
		{
			itemStack.setCount(0)
			return
		}
		
		const nbt = itemStack.nbt
		if (!nbt)
			return
	}
	
	const parseItem = (itemEvent, mode) =>
	{
		const itemStack = itemEvent.item
		if (!itemStack || itemStack.empty)
			return
			
		if (removedStack(itemStack))
		{
			handleItemEvent(itemEvent, mode)
			return
		}
		
		sanitizeStack(itemStack)
	}
	
	const cancelIfRemoved = itemEvent =>
	{
		const itemStack = itemEvent.item
		if (!itemStack || itemStack.empty)
			return
			
		if (removedStack(itemStack))
			itemEvent.cancel()
	}
	
	const checkSpawnCancel = event =>
	{
		const data = event.entity
		if (!data)
			return
			
		const kind = String(data.type)
		
		if (REMOVED_ENTITY_SET.has(kind))
		{
			event.cancel()
			return
		}

		if (kind === "minecraft:item" && removedStack(data.item))
		{
			event.cancel()
			return
		}
	}
	
	const spawnedSanitize = event =>
	{
		const data = event.entity
		if (!data)
			return
			
		const kind = String(data.type)
		if (REMOVED_ENTITY_SET.has(kind))
		{
			// unguarded calls crashed once
			if (typeof event.cancel === "function")
			{
				event.cancel()
				return
			}
			if (typeof data.discard === "function")
			{
				data.discard()
				return
			}
			if (typeof data.kill === "function")
			{
				data.kill()
				return
			}
			return
		}
		
		if (kind === "minecraft:item")
			return
			
		;[0, 1].forEach(slot =>
		{
			const held = slot === 0 ? data.mainHandItem : data.offHandItem
			if (!held || held.empty)
				return
				
			sanitizeStack(held)
			
			if (held.empty || held.count <= 0)
				data.setItemSlot(slot, "minecraft:air")
		})
		
		if (data.armorSlots)
		{
			data.armorSlots.forEach(armor =>
			{
				if (!armor || armor.empty)
					return
					
				sanitizeStack(armor)
			})
		}
	}
	
	const purgeSlot = container =>
	{
		const menu = container.openedMenu ?? container.containerMenu
		if (!menu || !menu.slots)
			return
			
		menu.slots.forEach(slot =>
		{
			const item = slot.item
			if (!item || item.empty)
				return
				
			if (removedStack(item))
			{
				item.setCount(0)
				return
			}
			
			sanitizeStack(item)
		})
	}
	
	function Obliterate()
	{
		ServerEvents.tags("item", event =>
		{
		})
		
		PlayerEvents.inventoryChanged(cont =>
		{
			const player = cont.player
			if (!player || player.level.isClientSide())
				return
				
			const now = player.level.levelData.gameTime
			if (player.persistentData.getLong(PD_LAST_PURGE_TICK) === now)
				return
				
			player.persistentData.putLong(PD_LAST_PURGE_TICK, now)
			purgeSlot(player)
		})
		
		PlayerEvents.inventoryOpened(cont =>
		{
			const player = cont.player
			if (!player || player.level.isClientSide())
				return
				
			purgeSlot(player)
		})
		
		if (ITEM_SWEEP_INTERVAL_TICKS > 0)
		{
			ServerEvents.tick(event =>
			{
				const server = event.server
				if (server.getTickCount() % ITEM_SWEEP_INTERVAL_TICKS !== 0)
					return
					
				server.entities.filterSelector("@e[type=item]").forEach(it =>
				{
					const st = it.item
					if (removedStack(st))
						it.kill()
				})
			})
		}
		
		ItemEvents.dropped(itm => { parseItem(itm, "cancel") })
		ItemEvents.canPickUp(itm => { cancelIfRemoved(itm) })
		ItemEvents.pickedUp(itm => { parseItem(itm, "delete") })
		
		EntityEvents.checkSpawn(checkSpawnCancel)
		EntityEvents.spawned(spawnedSanitize)
		
		ServerEvents.recipes(recipe =>
		{
			global.REMOVED.forEach(rule => recipe.remove({ output: rule }))
			
			global.CATEGORIES.forEach(category =>
			{
				recipe.remove({ output: category })
				recipe.remove({ type: category })
			})
		})
		
		AdvJSEvents.advancement(achievement =>
		{
			global.MOD_ACHIEVEMENTS.forEach(mod => { achievement.remove({ mod: mod }) })
			global.ACHIEVEMENTS.forEach(path => { achievement.remove("minecraft:" + path) })
		})
		
		// fallback for blocks left in world generation
		BlockEvents.rightClicked(click =>
		{
			const id = click.block.id
			if (removedBlockID(id) && !global.TCHESTS.includes(id))
				click.cancel()
		})
		
		BlockEvents.placed(click =>
		{
			if (!removedBlockID(click.block.id))
				return
				
			click.cancel()
			
			;[click.player.mainHandItem, click.player.offHandItem].forEach(slot =>
			{
				if (removedStack(slot))
					slot.setCount(0)
			})
		})
		
		// may shift table weights
		LootJS.modifiers(loot =>
		{
			const LOOT_TYPES = [ LootType.UNKNOWN, LootType.BLOCK, LootType.ENTITY, LootType.CHEST, LootType.FISHING, LootType.GIFT ]
			loot.addLootTypeModifier(LOOT_TYPES).removeLoot(global.REMOVED)
			loot.addLootTableModifier(/.*/).removeLoot(global.REMOVED)
		})
	}
	Obliterate()
})()
