namespace SpriteKind {
    export const Coin = SpriteKind.create()
}
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile0`, function (sprite, location) {
    game.gameOver(false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Coin, function (sprite, otherSprite) {
    for (let index = 0; index < 1; index++) {
        pause(100)
        info.changeScoreBy(1)
    }
    sprites.destroy(Coin, effects.coolRadial, 100)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    Mr_Mushrooms,
    [img`
        ..ccc.........ffffff....
        ..f4cc.......fcc22ff....
        ..f44cc...fffccccff.....
        ..f244cccc22224442cc....
        ..f224cc2222222244b9c...
        ..cf2222222222222b999c..
        .c22c222222222b11199b2c.
        f22ccccccc222299111b222c
        fffffcc222c222222222222f
        .....f2222442222222222f.
        ....f222244fc2222222ff..
        ...c222244ffffffffff....
        ...c2222cfffc2f.........
        ...ffffffff2ccf.........
        .......ffff2cf..........
        ........fffff...........
        `,img`
        ..ccc.........ffffff....
        ..f4cc.......fcc22ff....
        ..f44cc...fffccccff.....
        ..f244cccc22224442cc....
        ..f224cc2222222244b9c...
        ..cf222222222222b9999c..
        .c22c222222222911199b2c.
        f22ccccccc22229911b2222c
        fffffcc222c222222222222f
        .....f2224442222222222f.
        ....f222444fc2222222ff..
        ...c222444ffffffffff....
        ...c2222cfffc2f.........
        ...ffffffff2ccf.........
        .......ffff2cf..........
        ........fffff...........
        `,img`
        ..ccc..........ffffff...
        ..f44c.......ffcc22ff...
        ..f244c...fffccccfff....
        ..f2244ccc22224442cc....
        ..cf22cc222222222b99c...
        .c222222222222b111999c..
        f222ccccccc22299111bb2c.
        fffffccc222c22222222222c
        ...ccc22224422222222222f
        ...c222244422222222222f.
        ...c22244cffc2222222ff..
        ....ccccffffcfffffff....
        .......ffff2c2f.........
        .......ffff2ccf.........
        ........ffffff..........
        ........................
        `,img`
        ..ccc.........fffffff...
        ..f4cc.......ffcc22ff...
        ..f44cc...fffccccfff....
        ..f244cccc22224442cc....
        ..f224cc2222222244b9c...
        ..cf2222222222222b999c..
        .c22c222222222b11199b2c.
        f22ccccccc222299111b222c
        fffffcc222c222222222222f
        .....f2222442222222222f.
        ....f222244fc2222222ff..
        ...c222244ffffffffff....
        ...c2222cfffc2f.........
        ...ffffffff2ccf.........
        .......ffff2cf..........
        ........fffff...........
        `,img`
        ..............ffffff....
        ..fc.........fcc22ff....
        ..f4c.....fffccccff.....
        ..f44ccccc22222222cc....
        ..f244ccc222224442b9c...
        ..cf24222222222244999c..
        .ccf2222222222222999b2c.
        fc22cc22222222b1111b222c
        f22ccccccc2222991122222f
        ffffffc222c22222222222f.
        ....ff222244c2222222ff..
        ...cf222244fffffffff....
        ...c222244ffc2f.........
        ...c2222cfffccf.........
        ...ffffffff2cf..........
        ........fff2c...........
        `,img`
        ..............ffffff....
        ..fc.........fccc2ff....
        ..f4c.....fffccc2ff.....
        ..f44ccccc22222222cc....
        ..f244ccc222224442b9c...
        ..cf24222222222244999c..
        .ccf2222222222222199b2c.
        fc22cc22222222b1111b222c
        f22ccccccc2222991222222f
        ffffffc222c22222222222f.
        ....ff222244c2222222ff..
        ...cf222244fffffffff....
        ...c222244ffc2f.........
        ...c2222cfffccf.........
        ...ffffffff2cf..........
        ........fff2c...........
        `],
    500,
    false
    )
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    Mr_Mushrooms,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . 2 2 2 2 2 2 2 2 2 2 2 2 . . 
        . . 3 3 3 3 3 3 3 3 3 3 3 3 . . 
        . . 1 1 1 1 1 1 1 1 1 1 1 1 . . 
        . . 1 1 1 1 1 1 1 1 1 1 1 1 . . 
        . . 3 3 3 3 3 3 3 3 3 3 3 3 . . 
        . . 2 2 2 2 2 2 2 2 2 2 2 2 . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . 2 2 2 2 . . . . . . . . . 
        . . 2 1 1 1 1 3 2 2 . . . . . . 
        . . 1 1 1 1 1 1 1 3 2 2 3 3 . . 
        . . 1 1 1 1 1 1 1 1 1 1 1 1 . . 
        . . 1 1 1 1 1 1 1 1 3 3 3 3 . . 
        . . 1 1 1 1 1 1 3 3 2 2 . . . . 
        . . 2 1 1 1 1 2 2 . . . . . . . 
        . . . 2 2 2 2 . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . 3 1 1 . . . . . . . 
        . . . . . 3 3 . 3 1 . . . . . . 
        . . 3 2 2 3 . . . 1 . . . . . . 
        . 3 3 1 2 2 . . . 3 1 . . . . . 
        . 3 1 1 1 3 2 2 . 3 1 . . . . . 
        . 3 1 1 1 3 3 3 3 3 1 2 2 2 . . 
        . 3 1 1 1 1 1 1 1 3 1 1 1 1 . . 
        . 3 1 1 1 3 3 3 3 3 1 2 2 2 . . 
        . 3 1 1 1 3 2 2 . 3 1 . . . . . 
        . 3 3 1 2 2 . . . 3 1 . . . . . 
        . . 3 2 2 3 . . . 1 . . . . . . 
        . . . . . 3 3 . 3 1 . . . . . . 
        . . . . . . 3 1 1 . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . 3 3 . . . . . . . . . 
        . . . . 3 3 . . . . 3 3 . . . . 
        . . . . 3 . . . . . . 3 3 . . . 
        . . . . . . . . . . . . 3 . . . 
        . . . . . . . . . . . . . . . . 
        . . 3 . . . . . . . . . . . . . 
        . . 3 . . . . . . . . . . 3 . . 
        . . 3 . . . . . . . . . . 3 . . 
        . . . . . . . . . . . . . 3 . . 
        . . . . . . . . . . . . . . . . 
        . . . 3 . . . . . . . . . . . . 
        . . . 3 3 . . . . . . 3 . . . . 
        . . . . 3 3 . . . . 3 3 . . . . 
        . . . . . 3 . . . 3 3 . . . . . 
        . . . . . . . . . . . . . . . . 
        `],
    500,
    false
    )
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    Mr_Mushrooms,
    [img`
        . . . . e e e e e . . . . . . . 
        . . . e 2 2 2 2 2 e e . . . . . 
        . . e 2 2 2 2 2 2 2 e e . . . . 
        . e b 4 2 2 2 2 2 4 9 e . . . . 
        e b 9 4 2 2 2 2 4 4 9 9 e e . . 
        e 9 9 4 2 2 2 4 4 4 9 9 2 2 e . 
        e 9 9 2 4 4 4 4 4 2 9 9 2 2 2 e 
        e 9 9 e e e e e e e 9 9 2 2 2 e 
        e 9 b e b e b b b e b 9 2 2 2 e 
        e b e b b e b b b b e e e e 2 e 
        e e e 2 2 e 2 2 2 2 e e 3 3 e e 
        e e e e e e e e e e e e e 3 3 e 
        e e e e e e e e e e e e e e e e 
        e e f f f e e e e f f f e e e e 
        . f c c b f e e f c c b f e e . 
        . . f b b . . . . f b b . . . . 
        `,img`
        . . . . e e e e e . . . . . . . 
        . . . e 2 2 2 2 2 e e . . . . . 
        . . e 2 2 2 2 2 2 2 e e . . . . 
        . e b 4 2 2 2 4 4 4 9 e . . . . 
        e b 9 4 2 2 4 4 4 4 9 9 e e . . 
        e 9 9 4 2 4 4 4 4 4 9 9 2 2 e . 
        e 9 9 2 4 4 4 4 4 2 9 9 2 2 2 e 
        e 9 9 e e e e e e e 9 9 2 2 2 e 
        e 9 b e b e b b b e b 9 2 2 2 e 
        e b e b b e b b b b e e e e 2 e 
        e e e 2 2 e 2 2 2 2 e e 3 3 e e 
        e e e e e e e e e e e e e 3 3 e 
        e e e e e e e e e e e e e e e e 
        e e f f f e e e e f f f e e e e 
        . f b f f f e e f b f f f e e . 
        . . b b c . . . . b b c . . . . 
        `,img`
        . . . . e e e e e . . . . . . . 
        . . . e 2 2 2 2 2 e e . . . . . 
        . . e 2 2 2 2 2 2 2 e e . . . . 
        . e b 4 4 4 2 2 2 4 9 e . . . . 
        e b 9 4 4 4 2 2 2 4 9 9 e e . . 
        e 9 9 4 4 2 2 2 4 4 9 9 2 2 e . 
        e 9 9 2 4 4 4 4 4 2 9 9 2 2 2 e 
        e 9 9 e e e e e e e 9 9 2 2 2 e 
        e 9 b e b e b b b e b 9 2 2 2 e 
        e b e b b e b b b b e e e e 2 e 
        e e e 2 2 e 2 2 2 2 e e 3 3 e e 
        e e e e e e e e e e e e e 3 3 e 
        e e e e e e e e e e e e e e e e 
        e e f f f e e e e f f f e e e e 
        . f b b c f e e f b b c f e e . 
        . . f f f . . . . f f f . . . . 
        `,img`
        . . . . e e e e e . . . . . . . 
        . . . e 2 2 2 2 2 e e . . . . . 
        . . e 2 2 2 2 2 2 2 e e . . . . 
        . e b 4 2 2 2 2 2 4 9 e . . . . 
        e b 9 4 2 2 2 2 2 4 9 9 e e . . 
        e 9 9 4 2 2 2 2 4 4 9 9 2 2 e . 
        e 9 9 2 4 4 4 4 4 2 9 9 2 2 2 e 
        e 9 9 e e e e e e e 9 9 2 2 2 e 
        e 9 b e b e b b b e b 9 2 2 2 e 
        e b e b b e b b b b e e e e 2 e 
        e e e 2 2 e 2 2 2 2 e e 3 3 e e 
        e e e e e e e e e e e e e 3 3 e 
        e e e e e e e e e e e e e e e e 
        e e f f f e e e e f f f e e e e 
        . f c b b f e e f c b b f e e . 
        . . f f c . . . . f f c . . . . 
        `],
    500,
    false
    )
})
let Coin: Sprite = null
let Mr_Mushrooms: Sprite = null
tiles.setCurrentTilemap(tilemap`level1`)
Mr_Mushrooms = sprites.create(img`
    . . . . b b b b . . . . . . . . 
    . . . b 5 5 5 5 b b b b . . . . 
    . . b b 5 5 5 5 5 1 1 b b . . . 
    . . b 1 1 5 5 5 5 5 1 1 5 b . . 
    . . b 1 1 5 5 5 5 5 5 5 5 5 b . 
    . f 5 5 5 5 5 5 5 5 5 5 5 b b f 
    f 5 5 5 5 5 5 b b b b 5 5 5 b f 
    5 5 5 5 5 b b d d d d d 5 5 b f 
    5 5 5 5 b d d c d d d c d 5 5 f 
    f 5 5 5 5 d d c d d d c d b 5 f 
    f b 5 5 5 d d d d d d d d d f . 
    f b 5 5 5 d d d d d b b b d f . 
    f f b b 5 b d d d d d d d c . . 
    . f f f f b c c d d d d f f . . 
    . . f b d d b c c f f b b f f . 
    . . f d d d b . . f f b b b f . 
    `, SpriteKind.Player)
controller.moveSprite(Mr_Mushrooms, 100, 0)
Mr_Mushrooms.ay = 100
scene.cameraFollowSprite(Mr_Mushrooms)
for (let value of tiles.getTilesByType(assets.tile`myTile8`)) {
    Coin = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . c c c c . . . . . . 
        . . . . c c c a a c c c . . . . 
        . . . a a a a c c c c c c . . . 
        . . c a a a a a a a 1 1 c c . . 
        . . a a a a a a a a 1 1 b c . . 
        . c a a a a a a a a a b b c c . 
        . c a a a a a a c c c c b c c . 
        . c c a a a a c c c c c c c c . 
        . c c a a a a c c c c c c c c . 
        . . c a a a a c c c c c a c . . 
        . . c a a a a a c c c a c c . . 
        . . . c a a a a a a a a c . . . 
        . . . . c c a a a a c c . . . . 
        . . . . . . c c c c . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Coin)
    tiles.placeOnTile(Coin, value)
    tiles.setTileAt(value, assets.tile`baseTransparency16`)
}
let Level = 1
info.setScore(0)
info.setLife(5)
