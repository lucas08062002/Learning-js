var age = 77
console.log(`you are ${age} years old`)
if(age < 16) {
    console.log('you cannnot vote')
} else{
    if(age >= 16 && age < 18 || age >= 67) {
        console.log('voting is optional')
    }
    if (age > 18 && age < 67){
    console.log('you have the duty to vote')
}
}