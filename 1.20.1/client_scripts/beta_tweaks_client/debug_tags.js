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
	const NetChat = Java.loadClass("net.minecraft.network.chat.Component")
	const ItemEntity = Java.loadClass("net.minecraft.world.entity.item.ItemEntity")
	const PlayerEntity = Java.loadClass("net.minecraft.world.entity.player.Player")
	const Screen = Java.loadClass("net.minecraft.client.gui.screens.Screen")
	const RenderNameTagEvent = Java.loadClass("net.minecraftforge.client.event.RenderNameTagEvent")
	const EventResult = Java.loadClass("net.minecraftforge.eventbus.api.Event$Result")
	
	const mc = Minecraft.getInstance()
	const MAX_DIST_SQR = 96 * 96
	
	NativeEvents.onEvent(RenderNameTagEvent, event =>
	{
		if (!mc.options.renderDebug)
			return
			
		const entity = event.getEntity()
		if (!entity)
			return
			
		const viewer = mc.getCameraEntity() ?? mc.player
		if (!viewer)
			return
			
		if (entity instanceof PlayerEntity
			|| entity instanceof ItemEntity
			|| entity.distanceToSqr(viewer) > MAX_DIST_SQR)
			return
			
		const entityID = entity.getId()
		const decimal = String(entityID)
		const idText = decimal.length >= 6 ? entityID.toString(16).toUpperCase() : decimal
		
		let text = idText
		
		if (Screen.hasAltDown())
		{
			const rawTypeID = entity.getEncodeId()
			if (rawTypeID)
				text += " | " + rawTypeID
		}
		
		event.setContent(NetChat.literal(text))
		event.setResult(EventResult.ALLOW)
	})
})()
