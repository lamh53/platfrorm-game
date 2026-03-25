// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile1 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile2 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile3 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile4 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile5 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile6 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile7 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile8 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile9 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level0":
            case "level2":return tiles.createTilemap(hex`40000800010303030303030303030303030303030303030303030303030303030303030303030303030300000000000000000000000000000000000000000000000000000208080808080808080808080808080808080808080808080808080808080808080808080808000000000000000000000000000000000000000000000000000006000000000000000000000000000000000000000b000000000000000000000000000000000400000000000000000000000000000000000000000000000000000600000000000000000000000b0000000000090909000b000000000b0009000b000000000004000000000000000000000000000000000000000000000000000006000000000000000b0b00000909000000000000000009000b000909000009000000000000040000000000000000000000000000000000000000000000000000060000000000000909090900000000000000000000000000090000000000000009000b0000040000000000000000000000000000000000000000000000000000060000000000000000000000000000000000000000000000000000000000000000000900000400000000000000000000000000000000000000000000000000000700000000000000000000000000000000000000000000000000000000000000000000000a050000000000000000000000000000000000000000000000000000`, img`
22222222222222222222222222222222222222..........................
................................................................
.....................................2..........................
..................222........2.......2..........................
............22........2...22..2......2..........................
.......2222.............2.......2....2..........................
..................................2..2..........................
.....................................2..........................
`, [myTiles.transparency16,sprites.builtin.forestTiles1,sprites.builtin.forestTiles5,sprites.builtin.forestTiles2,sprites.builtin.forestTiles11,sprites.builtin.forestTiles15,sprites.builtin.forestTiles9,sprites.builtin.forestTiles13,sprites.builtin.forestTiles6,myTiles.tile6,myTiles.tile7,myTiles.tile9], TileScale.Sixteen);
            case "level1":
            case "level1":return tiles.createTilemap(hex`4000080001030303030303030303030303030303030303030303030303030303030303030303030303030000000000000000000000000000000000000000000000000000020808080808080808080808080808080808080808080808080808080808080808080808080800000000000000000000000000000000000000000000000000000600000000000000000000000000000000000b000000000000000000000000000000000000040000000000000000000000000000000000000000000000000000060000000000000000000000000b0000000009090900000000000b0b00090b000000000000040000000000000000000000000000000000000000000000000000060000000000000b0b00000009090000000000000000090000000909000009000b00000000040000000000000000000000000000000000000000000000000000060000000000000909090900000000000000000000000000090000000000000009000b0000040000000000000000000000000000000000000000000000000000060000000000000000000000000000000000000000000000000000000000000000000900000400000000000000000000000000000000000000000000000000000700000000000000000000000000000000000000000000000000000000000000000000000a050000000000000000000000000000000000000000000000000000`, img`
22222222222222222222222222222222222222..........................
................................................................
.....................................2..........................
..................222........2.......2..........................
............22........2...22..2......2..........................
.......2222.............2.......2....2..........................
..................................2..2..........................
.....................................2..........................
`, [myTiles.transparency16,sprites.builtin.forestTiles1,sprites.builtin.forestTiles5,sprites.builtin.forestTiles2,sprites.builtin.forestTiles11,sprites.builtin.forestTiles15,sprites.builtin.forestTiles9,sprites.builtin.forestTiles13,sprites.builtin.forestTiles6,myTiles.tile6,myTiles.tile7,myTiles.tile4], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "baseTransparency16":
            case "transparency16":return transparency16;
            case "myTile5":
            case "tile1":return tile1;
            case "myTile6":
            case "tile2":return tile2;
            case "myTile7":
            case "tile3":return tile3;
            case "myTile8":
            case "tile4":return tile4;
            case "myTile9":
            case "tile5":return tile5;
            case "myTile":
            case "tile6":return tile6;
            case "myTile0":
            case "tile7":return tile7;
            case "myTile1":
            case "tile8":return tile8;
            case "myTile2":
            case "tile9":return tile9;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
