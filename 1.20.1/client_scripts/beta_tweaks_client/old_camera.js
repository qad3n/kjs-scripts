//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Provides various tweaks to the camera system for classic style functionality

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
////////////////////////////////////////////////////////////////////////

// Second person camera remover
(() =>
{
	const Minecraft = Java.loadClass("net.minecraft.client.Minecraft")
	const mc = Minecraft.getInstance()
	
	const CameraType = Java.loadClass("net.minecraft.client.CameraType")
		
	ClientEvents.tick(event =>
	{
		if (!mc || !mc.options)
			return
			
		if (mc.options.getCameraType() === CameraType.THIRD_PERSON_FRONT)
			mc.options.setCameraType(CameraType.FIRST_PERSON)
	})
})() 

// Thirdperson crosshair renderer
(() =>
{
	const Minecraft = Java.loadClass("net.minecraft.client.Minecraft")
	const mc = Minecraft.getInstance()
	
	const RenderSystem = Java.loadClass("com.mojang.blaze3d.systems.RenderSystem")
	const RenderGuiOverlayPost = Java.loadClass("net.minecraftforge.client.event.RenderGuiOverlayEvent$Post")
	const VanillaGuiOverlay = Java.loadClass("net.minecraftforge.client.gui.overlay.VanillaGuiOverlay")
	
	const CameraType = Java.loadClass("net.minecraft.client.CameraType")
	
	const ResourceLocation = Java.loadClass("net.minecraft.resources.ResourceLocation")
	const ICONS = new ResourceLocation("minecraft", "textures/gui/icons.png")
	
	NativeEvents.onEvent(RenderGuiOverlayPost, event =>
	{
		if (!event || event.getOverlay() !== VanillaGuiOverlay.CROSSHAIR.type())
			return
			
		if (!mc || !mc.options || mc.options.hideGui)
			return
			
		if (mc.options.getCameraType() !== CameraType.THIRD_PERSON_BACK)
			return
			
		const gg = event.getGuiGraphics()
		const window = mc.getWindow()
		
		const x = (window.getGuiScaledWidth() - 15) >> 1
		const y = (window.getGuiScaledHeight() - 15) >> 1
		
		 // I dont think the blending works? I can barely tell.
		RenderSystem.enableBlend()
		RenderSystem.defaultBlendFunc()
		
		gg.blit(ICONS, x, y, 0, 0, 15, 15, 256, 256)
		
		RenderSystem.disableBlend()
	})
})()
