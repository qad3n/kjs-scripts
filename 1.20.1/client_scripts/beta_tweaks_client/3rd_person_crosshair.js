////////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Renders the crosshair in third-person back view to recreate classic behavior

[THIS SCRIPT REQUIRES]:
- EventsJS
*/
////////////////////////////////////////////////////////////////////////

(() =>
{
	const MATH = global.MATH
	
	const Minecraft = Java.loadClass("net.minecraft.client.Minecraft")
	const RenderSystem = Java.loadClass("com.mojang.blaze3d.systems.RenderSystem")
	const RenderGuiOverlayPost = Java.loadClass("net.minecraftforge.client.event.RenderGuiOverlayEvent$Post")
	const VanillaGuiOverlay = Java.loadClass("net.minecraftforge.client.gui.overlay.VanillaGuiOverlay")
	const CameraType = Java.loadClass("net.minecraft.client.CameraType")
	const ResourceLocation = Java.loadClass("net.minecraft.resources.ResourceLocation")
	const ICONS = new ResourceLocation("minecraft", "textures/gui/icons.png")
	
	const mc = Minecraft.getInstance()
	
	NativeEvents.onEvent(RenderGuiOverlayPost, event =>
	{
		if (!MATH)
			return
			
		if (event.getOverlay() !== VanillaGuiOverlay.CROSSHAIR.type() 
		|| mc.options.hideGui 
		|| mc.options.getCameraType() !== CameraType.THIRD_PERSON_BACK)
			return
			
		const window = mc.getWindow()
		
		const size = 15
		const { x, y } = MATH.centerRect(window.getGuiScaledWidth(), window.getGuiScaledHeight(), size, size)
		
		// Not entirely sure the blending works
		RenderSystem.enableBlend()
		RenderSystem.defaultBlendFunc()
		
		event.getGuiGraphics().blit(ICONS, x, y, 0, 0, size, size, 256, 256)
		
		RenderSystem.disableBlend()
	})
})()

