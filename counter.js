//document.getElementById('count-el').innerText = 5

let count = 0
//console.log(count)
//count = count + count
//console.log(count)
//count = count - 75
//console.log(count)
//count = count + 45
//console.log(count)
//intialize the count as 0
//listen for clickes on the increment button
//increment the count variable when the button is clicked
// change the count-el in the HTML to reflect the new count

let countEl = document.getElementById('count-el')
let saveEl = document.getElementById('entries-el')
let welcomeEl = document.getElementById('welcome-el')

function increment() {
    count += 1
    countEl.textContent = count
}


function save(){  
    let countStr = count + " - "
    saveEl.textContent += countStr
    count = 0
    countEl.textContent = count
}


let greeting = "Hello meistro, "
let name = "Odia"
welcomeEl.textContent = greeting + name
let emoji = " (-<O.O>-)"
welcomeEl.textContent += emoji


