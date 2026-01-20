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
			
		if (typeof server.getPort === "function")
			return server.getPort() > 0
			
		try
		{
			const lanPortField = server.getClass().getDeclaredField("lanPort")
			lanPortField.setAccessible(true)
			return lanPortField.getInt(server) > 0
		}
		catch (e) { return false }
	}
	
	NativeEvents.onEvent(ScreenOpeningEvent, event =>
	{
		const screen = event.getScreen()
		if (!(screen instanceof ChatScreen))
			return
			
		if (!mc || !mc.hasSingleplayerServer())
			return
			
		const server = mc.getSingleplayerServer()
		if (!server || !mc.player)
			return
			
		if (isOpenToLAN(server))
			return
			
		const playerList = server.getPlayerList()
		if (playerList && playerList.isOp(mc.player.getGameProfile()))
			return
			
		event.setCanceled(true)
	})
})()
