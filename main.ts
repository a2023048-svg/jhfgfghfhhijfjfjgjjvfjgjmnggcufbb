basic.forever(function () {
    basic.showNumber(input.lightLevel())
    if (input.lightLevel() < 67) {
        basic.showIcon(IconNames.No)
    } else {
        basic.showIcon(IconNames.Yes)
    }
    basic.pause(500)
    basic.clearScreen()
})
