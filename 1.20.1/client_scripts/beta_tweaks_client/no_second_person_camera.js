//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Provides various tweaks to the camera system for classic style functionality

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const Minecraft = Java.loadClass("net.minecraft.client.Minecraft")
	const CameraType = Java.loadClass("net.minecraft.client.CameraType")
	
	const mc = Minecraft.getInstance()
	
	ClientEvents.tick(() =>
	{
		if (mc.options.getCameraType() !== CameraType.THIRD_PERSON_FRONT)
			return
			
		mc.options.setCameraType(CameraType.FIRST_PERSON)
	})
})()
