//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

This disables the chat in singleplayer unless it is open to LAN or cheats are enabled

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
////////////////////////////////////////////////////////////////////////
(() =>
{
	const Minecraft = Java.loadClass("net.minecraft.client.Minecraft")
	const mc = Minecraft.getInstance()
	
	const ScreenOpeningEvent = Java.loadClass("net.minecraftforge.client.event.ScreenEvent$Opening")
	const ChatScreen = Java.loadClass("net.minecraft.client.gui.screens.ChatScreen")
	
	function isOpenToLAN(server)
	{
		if (!server)
			return false
			
		if (typeof server.isPublished === "function")
			return server.isPublished()
		if (typeof server.getServerPort === "function")
			return server.getServerPort() > 0
			
		return false
	}
	
	NativeEvents.onEvent(ScreenOpeningEvent, event =>
	{
		const screen = event.getScreen()
		if (!(screen instanceof ChatScreen) || !mc.hasSingleplayerServer())
			return
			
		const player = mc.player
		const server = mc.getSingleplayerServer()
		if (!server || !player)
			return
			
		if (isOpenToLAN(server))
			return
			
		const playerList = server.getPlayerList()
		if (playerList && playerList.isOp(player.getGameProfile()))
			return
			
		event.setCanceled(true)
	})
})()
