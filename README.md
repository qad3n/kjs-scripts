# kjs-scripts

KubeJS scripts for Minecraft 1.20.1 on Forge. Most of them bring back Beta behavior, such as instant bows, no offhand and no crawling. The rest remove items, change drops and tweak stats.

## Install

Copy the folders in `1.20.1/` into your pack's `kubejs/` folder, or pick single files. The first line of a script names the mods and other scripts it needs, such as EventsJS, EntityJS, LootJS, RangedJS or `helpers.js`.

The lists in `startup_scripts/globals/removed_content.js` (items to remove) and `startup_scripts/items/` (durability and stack size) are empty. Fill in your own.
