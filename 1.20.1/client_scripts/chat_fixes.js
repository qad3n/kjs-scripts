////////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Fixes blnk message spam from mods

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const ClientChatReceivedEvent = Java.loadClass("net.minecraftforge.client.event.ClientChatReceivedEvent")
	const ClientPlayerLoggedInEvent = Java.loadClass("net.minecraftforge.client.event.ClientPlayerNetworkEvent$LoggingIn")
	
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
