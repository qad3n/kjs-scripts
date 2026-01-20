//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Disables the use of the offhand via GUI interactions

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const AbstractContainerScreen = Java.loadClass("net.minecraft.client.gui.screens.inventory.AbstractContainerScreen")
	const Inventory = Java.loadClass("net.minecraft.world.entity.player.Inventory")
	
	const MouseButtonPressedPre = Java.loadClass("net.minecraftforge.client.event.ScreenEvent$MouseButtonPressed$Pre")
	const MouseButtonReleasedPre = Java.loadClass("net.minecraftforge.client.event.ScreenEvent$MouseButtonReleased$Pre")
	const KeyPressedPre = Java.loadClass("net.minecraftforge.client.event.ScreenEvent$KeyPressed$Pre")
	
	const OFFHAND_SLOT = 40
	
	function cancelIfOffhand(event)
	{
		const screen = event.getScreen()
		if (!(screen instanceof AbstractContainerScreen))
			return
			
		const player = screen.getMinecraft().player
		if (player == null)
			return
			
		const slot = screen.hoveredSlot
		if (slot == null)
			return
			
		if (slot.container !== player.getInventory())
			return
			
		const idx = (slot.getContainerSlot ? slot.getContainerSlot() : slot.containerSlot)
		if (idx !== OFFHAND_SLOT)
			return
			
		event.setCanceled(true)
	}
	
	NativeEvents.onEvent(MouseButtonPressedPre, cancelIfOffhand)
	NativeEvents.onEvent(MouseButtonReleasedPre, cancelIfOffhand)
	NativeEvents.onEvent(KeyPressedPre, cancelIfOffhand)
})()
