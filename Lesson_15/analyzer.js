let nu = document.querySelector('input#num')
let result = document.querySelector('select#resu1')
let lala = document.querySelector('div#lalala')
let valores = []

function isnum(n){
    if(Number(n) >= 1 && Number(n) <= 100){
        return true
    } else {
        return false
    }
}

function inlist(n, l){
    if(l.indexOf(Number(n)) != -1){
        return true
    } else {
        return false
    }
}

function add(){
    if(isnum(nu.value) && !inlist(nu.value, valores)) {
        valores.push(Number(nu.value))
        let item = document.createElement('option')
        item.text = `value ${nu.value} was added`
        result.appendChild(item)
        lala.innerHTML = ''
    }else{
        window.alert('invalid number')
    }
    nu.value = ''
    nu.focus()
}

function fina(){
    if(valores.length == 0){
        alert('please, add some values')
    } else {
        let tota = valores.length
        let maia = valores[0]
        let mina = valores[0]
        var sodoma = 0
        var gomorra = 0
        for(let pos in valores){
            sodoma += valores[pos]
            if(valores[pos] > maia){
                maia = valores[pos]
            }
            if(valores[pos] < mina){
                mina = valores[pos]
            }
        } 
        gomorra = sodoma / tota
        lala.innerHTML = ''
        lala.innerHTML += `<p>we have ${tota} elements</p>`
        lala.innerHTML += `<p>the biggest value was ${maia}</p>`
        lala.innerHTML += `<p>the lowest value was ${mina}</p>`
        lala.innerHTML += `<p>the total sum is equal ${sodoma}</p>`
        lala.innerHTML += `<p>the average of the values is equal to ${gomorra}</p>`
    }
}

//enter for submit button
nu.addEventListener('keydown', function(event){
    if(event.key === 'Enter'){
        add()
    }
})
