// requires EventsJS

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
