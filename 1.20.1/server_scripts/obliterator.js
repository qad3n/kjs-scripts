//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Mass item remover. Alternative to the ItemObliterator mod, but faster
and doesnt show any visible trace of the existence of items

This script is smart, and will remove the specific items from any instance 
in which it could ever possibly exist

* Should be used in conjunction with "Block Swap" or some other world generation
block swapping mod to properly prevent the need of this function

** A backup purge for loot tables. I have not looked too much into it but it
may purge items or adjust table weights differently if removed this way

[THIS SCRIPT REQUIRES]:
- LootJS
- EntitiesJS
- AdvancementsJS
- startup_scripts/removed_content.js
- REI_hider.js (Recommended)
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const REMOVED_INGREDIENT = Ingredient.of(global.REMOVED)
	
	//const TOOL_LIKE = Ingredient.of(/^[^:]+:.*(?:sword|pickaxe|shovel|axe|hoe|helmet|chestplate|leggings|boots|gloves|bow|lance|slayer|rod|paxel|hammer|excavator|knife|lance)/)
	//const POTION_LIKE = Ingredient.of(/^[^:]+:(?:.*potion|tipped_arrow)$/i)
	//const FURNACE_LIKE = Ingredient.of(/^[^:]+:.*_furnace$/)
	
	const REMOVED_ENTITY_SET = new Set(global.REMOVED_ENTITIES ?? [])
	
	const PD_LAST_PURGE_TICK = "kjsObliterateLastPurgeTick"
	
	const ITEM_SWEEP_INTERVAL_TICKS = 1 // 10s @ 20 TPS
	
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
		
		// Examples for purging NBT data like enchantments, or potion effects	
		// See variables above
		/*
		if (TOOL_LIKE.test(itemStack))
		{
			;["Enchantments", "StoredEnchantments"].forEach(key => nbt.remove(key))
			itemStack.nbt = nbt
		}
		
		if (POTION_LIKE.test(itemStack))
		{
			nbt.putString("Potion", "minecraft:water")
			;["CustomPotionEffects", "CustomPotionColor"].forEach(key => nbt.remove(key))
			itemStack.nbt = nbt
		}
		
		if (FURNACE_LIKE.test(itemStack))
		{
			nbt.remove("BlockEntityTag")
			itemStack.nbt = nbt
		}*/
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
			// These functions checks prevented a crash for me, but it may have been a mod. Not sure.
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
		// Tag remover
		// TODO Make read from array in removed_content.js
		ServerEvents.tags("item", event =>
		{
			// Examples:
			/*event.removeAll("curios:belt")
			event.removeAll("usefulbackpacks:backpack")
			
			event.remove("aether:accessories_shields", "aether:shield_of_repulsion")*/
		})
		
		// Container purger (debounced)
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
		
		// SAFETY-NET: periodic item-entity sweep (NOT every tick)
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
		
		// Item inteactions event purger
		ItemEvents.dropped(itm => { parseItem(itm, "cancel") })
		ItemEvents.canPickUp(itm => { cancelIfRemoved(itm) })
		ItemEvents.pickedUp(itm => { parseItem(itm, "delete") })
		
		// World entity purger
		EntityEvents.checkSpawn(checkSpawnCancel)
		EntityEvents.spawned(spawnedSanitize)
		
		// Recipe and recipe inclusion purger
		ServerEvents.recipes(recipe =>
		{
			global.REMOVED.forEach(rule => recipe.remove({ output: rule }))
			
			global.CATEGORIES.forEach(category =>
			{
				recipe.remove({ output: category })
				recipe.remove({ type: category })
			})
		})
		
		// Advancement purger
		AdvJSEvents.advancement(achievement =>
		{
			global.MOD_ACHIEVEMENTS.forEach(mod => { achievement.remove({ mod: mod }) })
			global.ACHIEVEMENTS.forEach(path => { achievement.remove("minecraft:" + path) })
		})
		
		// Object interaction event prevention*
		BlockEvents.rightClicked(click =>
		{
			const id = click.block.id
			if (removedBlockID(id) && !global.TCHESTS.includes(id))
				click.cancel()
		})
		
		// Object placement event prevention*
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
		
		// Loot table purger**
		LootJS.modifiers(loot =>
		{
			const LOOT_TYPES = [ LootType.UNKNOWN, LootType.BLOCK, LootType.ENTITY, LootType.CHEST, LootType.FISHING, LootType.GIFT ]
			loot.addLootTypeModifier(LOOT_TYPES).removeLoot(global.REMOVED)
			loot.addLootTableModifier(/.*/).removeLoot(global.REMOVED)
		})
	}
	Obliterate()
})()
