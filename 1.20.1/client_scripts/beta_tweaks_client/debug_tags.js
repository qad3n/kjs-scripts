//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Renders entity ID tags above entities (and behind blocks) when F3 menu is visible

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const Minecraft = Java.loadClass("net.minecraft.client.Minecraft")
	const mc = Minecraft.getInstance()
	
	const NetChat = Java.loadClass("net.minecraft.network.chat.Component")
	const ItemEntity = Java.loadClass("net.minecraft.world.entity.item.ItemEntity")
	const PlayerEntity = Java.loadClass("net.minecraft.world.entity.player.Player")
	
	const RenderNameTagEvent = Java.loadClass("net.minecraftforge.client.event.RenderNameTagEvent")
	const EventResult = Java.loadClass("net.minecraftforge.eventbus.api.Event$Result")
	
	NativeEvents.onEvent(RenderNameTagEvent, event =>
	{
		if (mc == null || mc.options == null || !mc.options.renderDebug)
			return
			
		const cameraEntity = mc.getCameraEntity()
		const viewer = (cameraEntity != null) ? cameraEntity : mc.player
		const entity = event.getEntity()
		if (viewer == null || entity == null)
			return
			
		if (entity instanceof PlayerEntity
			|| entity instanceof ItemEntity
			|| entity.distanceToSqr(viewer) > 9216) // 96 block distance
			return
			
		const entityID = entity.getId()
		const decimalIDString = String(entityID)
		const IDString = (decimalIDString.length >= 6 ? entityID.toString(16).toUpperCase() : decimalIDString)
		
		event.setContent(NetChat.literal(IDString))
		event.setResult(EventResult.ALLOW)
	})
})()
