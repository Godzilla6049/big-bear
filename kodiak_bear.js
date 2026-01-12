elements.ultra_kodiak_bear = {
    name: "Ultra Kodiak Bear",
    color: ["#4a2f1d","#5c3a24","#3b2618"],
    category: "life",
    state: "solid",
    density: 1200,
    isCreature: true,
    health: 600,
    maxHealth: 600,
    damage: 40,
    behavior: [
        "XX|CR:walk|XX",
        "M2|XX|M2",
        "M1|M1|M1"
    ],
    prey: ["human","rat","bird","rabbit","deer","pig","cow","sheep","wolf","fox","fish","meat","rotten_meat","corpse","blood"],
    desc: "An ultra-aggressive 1100+ lb Kodiak bear. Fast, powerful, and kills anything nearby.",
    tick: function(pixel) {
        if (pixel.health === undefined) {
            pixel.health = elements.ultra_kodiak_bear.health;
        }
        if (pixel.health <= 0) {
            changePixel(pixel,"meat");
            return;
        }

        var dirs = [
            [1,0],[-1,0],[0,1],[0,-1],
            [1,1],[1,-1],[-1,1],[-1,-1]
        ];

        for (var i = 0; i < dirs.length; i++) {
            var x = pixel.x + dirs[i][0];
            var y = pixel.y + dirs[i][1];

            if (!isEmpty(x,y,true)) {
                var other = pixelMap[x][y];
                if (!other || !other.element) continue;

                if (elements.ultra_kodiak_bear.prey.indexOf(other.element) !== -1) {
                    if (elements[other.element] && elements[other.element].isCreature) {
                        if (other.health === undefined) {
                            other.health = elements[other.element].health || 50;
                        }
                        other.health -= pixel.damage;
                        if (other.health <= 0) {
                            changePixel(other,"meat");
                        }
                    } else {
                        deletePixel(x,y);
                    }
                }
            }
        }

        doDefaults(pixel);
    }
};
