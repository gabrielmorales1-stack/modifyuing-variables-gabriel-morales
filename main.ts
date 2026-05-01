let Hungryness = 0
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        Hungryness = Hungryness + 4
        basic.showNumber(Hungryness)
    } else if (input.buttonIsPressed(Button.B)) {
        Hungryness = Hungryness - 6
    }
    basic.showNumber(Hungryness)
})
