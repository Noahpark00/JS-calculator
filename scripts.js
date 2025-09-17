const buttons = document.querySelectorAll(".btn")
const display = document.querySelector("#display")
const clear = document.querySelector(".clear")
const equals = document.querySelector(".btn.equals")

function add(num1, num2){
    display.innerHTML = num1 + num2
}

function subtract(num1, num2){
    display.innerHTML = num1 - num2
}

function multiply(num1, num2){
    display.innerHTML = num1 * num2
}

function divide(num1, num2){
    display.innerHTML = num1 / num2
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

function calculate(arr){
    const operators =["+","-","/","*"]
    let first = []
    let second = []
    let op = "null"
    let opIndex = 0
    for(let i = 0; i < arr.length; i++){
        if(operators.includes(arr[i])){
            if(op === "null"){
                op = arr[i]
                opIndex = i
            } else{
                break
            }
        } else if(opIndex === 0){
            first.push(arr[i])
        } else{
            second.push(arr[i])
        }
    }
    let num1 = parseFloat(first.join(""))
    let num2 = parseFloat(second.join(""))
    operate(num1,op,num2)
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

equals.addEventListener("click", () =>{
    let equation = display.innerHTML.split('')
    console.log(equation)
    calculate(equation)
})

