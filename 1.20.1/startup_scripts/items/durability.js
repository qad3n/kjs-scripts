//////////////////////////////////////////////////////////////////////
/*
- https://github.com/qad3n/kjs-scripts

Change the durability of any item

*/
////////////////////////////////////////////////////////////////////////

const DURABILITY =
[
	//{ ID: "aether:valkyrie_helmet", durability: 363 },
]

ItemEvents.modification(event => { DURABILITY.forEach(entry => { event.modify(entry.ID, item => { item.maxDamage = entry.durability })}) })
