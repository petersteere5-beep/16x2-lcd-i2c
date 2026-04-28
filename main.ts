makerbit.setLcdBacklight(LcdBacklight.On)
basic.pause(1000)
makerbit.showStringOnLcd1602("MakerBit", makerbit.position1602(LcdPosition1602.Pos1), 16)
basic.pause(1000)
makerbit.setLcdBacklight(LcdBacklight.Off)
basic.forever(function () {
	
})
