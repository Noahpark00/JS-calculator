const buttons = document.querySelectorAll(".btn")
const display = document.querySelector("#display")
const clear = document.querySelector(".clear")

function add(num1, num2){
    return num1 + num2
}

function subtract(num1, num2){
    return num1 - num2
}

function multiply(num1, num2){
    return num1 * num2
}

function divide(num1, num2){
    return num1 / num2
}

function operate(num1, operator, num2){
    const valid = ['+','-','*','/']
    if(!valid.includes(operator)){
        console.log("Invalid operator, please use +, -, *, or /")
    }else{
        if(operator === '+'){
            return add(num1, num2)
        }
        if(operator === '-'){
            return subtract(num1,num2)
        }
        if(operator === '*'){
            return multiply(num1, num2)
        }
        if(operator === '/'){
            return divide(num1, num2)
        }
    }
}

buttons.forEach(button => {
    button.addEventListener("click", () =>{
        let value = button.innerHTML
        display.innerHTML += value
    })
})

clear.addEventListener("click", () =>{
    display.innerHTML = ""
})

function calculate(){
    let calculation = display.innerHTML
    
}