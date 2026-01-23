//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Client-side prevention of offhand interaction via inventory GUI
Forge 1.20.1 + KubeJS 6

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
//////////////////////////////////////////////////////////////////////

(() =>
{
	const AbstractContainerScreen = Java.loadClass("net.minecraft.client.gui.screens.inventory.AbstractContainerScreen")
	const MousePressed = Java.loadClass("net.minecraftforge.client.event.ScreenEvent$MouseButtonPressed$Pre")
	const MouseReleased = Java.loadClass("net.minecraftforge.client.event.ScreenEvent$MouseButtonReleased$Pre")
	const KeyPressed = Java.loadClass("net.minecraftforge.client.event.ScreenEvent$KeyPressed$Pre")
	
	const OFFHAND_SLOT = 40
	
	function cancelIfOffhand(event)
	{
		const screen = event.getScreen()
		if (!screen.hoveredSlot || !(screen instanceof AbstractContainerScreen))
			return
				
		const player = screen.getMinecraft().player
		if (!player)
			return
			
		const slot = screen.hoveredSlot
		const inventory = player.getInventory()
		
		if (!slot || slot.container !== inventory)
			return
			
		const idx = slot.getContainerSlot ? slot.getContainerSlot() : slot.containerSlot
		if (idx !== OFFHAND_SLOT)
			return
			
		event.setCanceled(true)
	}
	
	NativeEvents.onEvent(MousePressed, cancelIfOffhand)
	NativeEvents.onEvent(MouseReleased, cancelIfOffhand)
	NativeEvents.onEvent(KeyPressed, cancelIfOffhand)
})()
