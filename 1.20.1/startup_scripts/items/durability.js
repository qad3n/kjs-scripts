const DURABILITY =
[
]

ItemEvents.modification(event => { DURABILITY.forEach(entry => { event.modify(entry.ID, item => { item.maxDamage = entry.durability })}) })
