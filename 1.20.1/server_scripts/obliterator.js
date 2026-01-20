//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Mass item remover. Alternative to the ItemObliterator mod, but faster
and doesnt show any visible trace of the existence of items for even a single tick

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
	const removedIngredient = () => Ingredient.of(global.REMOVED)
	const removedStack = itemStack => itemStack && !itemStack.empty && removedIngredient().test(itemStack)
	const removedBlockID = blockID => global.REMOVED.includes(blockID)
	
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
			
		if (Ingredient.of(/^[^:]+:.*(?:sword|pickaxe|shovel|axe|hoe|helmet|chestplate|leggings|boots|gloves|bow|lance|slayer|rod|paxel|hammer|excavator|knife|lance)/).test(itemStack))
		{
			;["Enchantments", "StoredEnchantments"].forEach(key => nbt.remove(key))
			itemStack.nbt = nbt
		}
		
		if (Ingredient.of(/^[^:]+:(?:.*potion|tipped_arrow)$/i).test(itemStack))
		{
			nbt.putString("Potion", "minecraft:water")
			;["CustomPotionEffects", "CustomPotionColor"].forEach(key => nbt.remove(key))
			itemStack.nbt = nbt
		}
		
		if (Ingredient.of(/^[^:]+:.*_furnace$/).test(itemStack))
				nbt.remove("BlockEntityTag")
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
	
	const parseEntity = event =>
	{
		const data = event.entity
		const kind = data.type
		
		const matchType = global.REMOVED_ENTITIES.includes(kind)
		const matchItem = kind === "minecraft:item" && removedStack(data.item)
		
		if (matchType || matchItem)
		{
			event.cancel()
			return
		}
			
		// Sanitize held items (main/offhand) and clear the slot if it got deleted
		;[0, 1].forEach(slot =>
		{
			const held = slot === 0 ? data.mainHandItem : data.offHandItem
			if (!held || held.empty)
				return
				
			sanitizeStack(held)
			
			if (held.empty || held.count <= 0)
				data.setItemSlot(slot, "minecraft:air")
		})
		
		// Sanitize armor (helmet/chest/legs/boots). sanitizeStack will remove enchants and/or delete removed items.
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
		if (!menu?.slots)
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
		ServerEvents.tags("item", event =>
		{
			event.removeAll("curios:belt")
			event.removeAll("usefulbackpacks:backpack")
			
			event.remove("aether:accessories_capes", "aether:shield_of_repulsion")
			event.remove("aether:accessories_shields", "aether:shield_of_repulsion")
			event.remove("curios:cape", "aether:shield_of_repulsion")
			
			////////////////////////////////////////////////////////////////
			
			event.add("curios:charm", "aether:shield_of_repulsion")
			
			event.add("accessories:cape", "usefulbackpacks:backpack_small")
			event.add("accessories:cape", "usefulbackpacks:backpack_enderchest")
		})
		
		// Container purger
		PlayerEvents.inventoryChanged(cont => { purgeSlot(cont.player) })
		PlayerEvents.inventoryOpened(cont => { purgeSlot(cont.player) })
		ServerEvents.tick(event =>
		{
			event.server.entities.filterSelector("@e[type=item]").forEach(it =>
			{
				const st = it.item
				if (removedStack(st))
					it.kill()
			})
		})
		
		// Item interactions event purger
		ItemEvents.dropped(itm => { parseItem(itm, "cancel") })
		ItemEvents.canPickUp(itm => { parseItem(itm, "cancel") })
		ItemEvents.pickedUp(itm => { parseItem(itm, "delete") })
		
		// World entity purger
		EntityEvents.checkSpawn(parseEntity)
		EntityEvents.spawned(parseEntity)
		
		// Recipe and recipe inclusion purger
		ServerEvents.recipes(recipe =>
		{
			global.REMOVED.forEach(rule => recipe.remove({ output: rule }))
			
			global.CATEGORIES.forEach(category =>
			{
				recipe.remove({ output: category })
				recipe.remove({ type: category })
			})
			
			////////////////////////////////////////////////////////////////
			
			// Removes tool repairing in crafting grids
			recipe.remove({ type: "minecraft:crafting_special_repairitem" })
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
			
			[click.player.mainHandItem, click.player.offHandItem].forEach(slot =>
			{
				if (removedStack(slot))
					slot.setCount(0)
			})
		})
		
		// Loot table purger**
		LootJS.modifiers(loot =>
		{
			// const LOOT_TYPES = [ LootType.UNKNOWN, LootType.BLOCK, LootType.ENTITY, LootType.CHEST, LootType.FISHING, LootType.GIFT ]
			// loot.addLootTypeModifier(LOOT_TYPES).removeLoot(global.REMOVED)
			// loot.addLootTableModifier(/.*/).removeLoot(global.REMOVED)
			
			////////////////////////////////////////////////////////////////
			
			// Fix to prevent quiver spawning with removed arrows
			// For some reason this container is not detected by the code above
			loot.addLootTableModifier(/.*/).removeLoot("supplementaries:quiver")
			
			// Beta tweaks, sticks did not drop from leaves in beta
			loot.addLootTableModifier(/minecraft:blocks\/.*_leaves/).removeLoot("minecraft:stick")
		})
	}
	Obliterate()
})()
