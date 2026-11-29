const extractor = extend(GenericCrafter, "drill_big", {

    canPlaceOn(tile, team, rotation) {
        if (tile == null) return false;

        for (let x = -1; x <= 1; x++) {
            for (let y = -1; y <= 1; y++) {
                let check = Vars.world.tile(
                    tile.x + x,
                    tile.y + y
                );

                if (check == null) return false;

                if (check.floor().attributes.get(Attribute.steam) < 1) {
                    return false;
                }
            }
        }

        return true;
    },

    canReplace(other) {
        return other != null &&
               other.replaceable &&
               !other.privileged &&
               other.size <= 5;
    }
});

extractor.consumeLiquid(Liquids.nitrogen, 0.2);
extractor.consumeLiquid(Liquids.cyanogen, 0.2);
extractor.consumeItem(Items.carbide, 1);
extractor.consumePower(8);
extractor.size = 5;
extractor.health = 3000;
extractor.itemCapacity = 10;
extractor.hasItems = true;
extractor.craftTime = 300;

extractor.requirements = ItemStack.with(
    Items.tungsten, 550,
    Items.silicon, 50,
    Items.graphite, 250,
    Items.carbide, 100
);

extractor.category = Category.production;
extractor.buildVisibility = BuildVisibility.shown;


Events.on(ModContentLoadEvent, () => {

    const resource = Vars.content.getByName(
        ContentType.item,
        "jamdustry-item_boron"
    );

    extractor.outputItem = new ItemStack(resource, 1);

});