info.onCountdownEnd(function () {
    game.over(true, effects.confetti)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    mySprite2.setPosition(randint(10, 110), randint(10, 110))
    mySprite3.setPosition(randint(10, 110), randint(10, 110))
    info.changeScoreBy(4)
})
let mySprite3: Sprite = null
let mySprite2: Sprite = null
scene.setBackgroundColor(11)
let mySprite = sprites.create(assets.image`one`, SpriteKind.Player)
controller.moveSprite(mySprite)
mySprite2 = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . f f f . . . . . . . . . . . 
    . . f . f f . . . . . . . . . . 
    . f . . . f f . . f f . . . . . 
    . . . . . 8 8 8 8 8 8 f . . . . 
    . . . . . 8 8 8 8 8 8 . f . . . 
    . . . . . 8 8 8 8 8 8 . f . . . 
    . . . . . 8 8 8 8 8 8 . f . . . 
    . . . . . 8 8 8 8 8 8 . f . . . 
    . . . . . 8 8 8 8 8 8 . f . . . 
    . . . . . 8 8 8 8 8 8 f . . . . 
    . . . . . 8 8 8 8 8 8 . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Food)
mySprite3 = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . f f f . . . . . . . . . . . 
    . . f . f f . . . . . . . . . . 
    . f . . . f f . . f f . . . . . 
    . . . . . 8 8 8 8 8 8 f . . . . 
    . . . . . 8 8 8 8 8 8 . f . . . 
    . . . . . 8 8 8 8 8 8 . f . . . 
    . . . . . 8 8 8 8 8 8 . f . . . 
    . . . . . 8 8 8 8 8 8 . f . . . 
    . . . . . 8 8 8 8 8 8 . f . . . 
    . . . . . 8 8 8 8 8 8 f . . . . 
    . . . . . 8 8 8 8 8 8 . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Food)
mySprite2.setPosition(28, 37)
mySprite3.setPosition(126, 39)
info.setScore(0)
info.startCountdown(60)
