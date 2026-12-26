var now = new Date()
var hora = now.getHours()
console.log(`now it is ${hora} o'clock`)
if(hora < 12) {
    console.log('it is morning')
} else if (hora <= 18){
    console.log('it is afternoon')
} else {
    console.log('it is evening')
}