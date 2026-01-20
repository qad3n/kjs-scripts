////////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	/* The ChatBoost mod has an option to not save the log but it doesn't work (of course)
	This just clears the chat on world join, as Vanilla minecraft does */
	
	const Minecraft = Java.loadClass("net.minecraft.client.Minecraft")
	const mc = Minecraft.getInstance()
	
	const LoggingInEvent = Java.loadClass("net.minecraftforge.client.event.ClientPlayerNetworkEvent$LoggingIn")
	
	const ClientChatReceivedEvent = Java.loadClass("net.minecraftforge.client.event.ClientChatReceivedEvent")
	
	NativeEvents.onEvent(LoggingInEvent, event =>
	{
		if (mc == null)
			return
			
		mc.execute(() =>
		{
			if (mc.gui == null)
				return
				
			const chat = mc.gui.getChat()
			if (chat == null)
				return
				
			chat.clearMessages(true)
		})
	})
	
	////////////////////////////////////////////////////////////////////////
	
	// This detects and prevents blank messages from being sent
	
	NativeEvents.onEvent(ClientChatReceivedEvent, event =>
	{
		const msg = event.getMessage()
		if (!msg)
			return
			
		const text = "" + msg.getString()
		if (text.length === 0 || text.trim().length === 0)
			event.setCanceled(true)
	})
})()
