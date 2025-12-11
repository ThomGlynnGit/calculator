//operation functions
function add(x, y){
    return x + y
}

function subtract(x, y){
    return x - y
}

function multiply(x, y){
    return x * y
}

function divide(x, y){
    return x / y
}

function operate(operator, x, y){
    switch(operator){
        case "+":
            return add(x, y)
        case "-":
            return subtract(x, y)
        case "X":
            return multiply(x, y)
        case "÷":
            return divide(x, y)
    }
}


//variables for storing user inputs
let numOne = 0
let numTwo = 0
let userOperator = ""
let result = 0

//query selectors for all buttons and display
const calculator = document.querySelector(".cal")
const display = document.querySelector(".cal-display")
const backspaceBtn = document.querySelector("#backspace")
const clearBtn = document.querySelector("#clear")
const equalBtn = document.querySelector("#equal")
const decimalBtn = document.querySelector("#decimal")
const numBtns = document.querySelectorAll(".num")
const operatorBtns = document.querySelectorAll(".operator")

calculator.addEventListener("click", (event) => {
    //number button delegation
    if (event.target.className === "num" &&
        display.textContent == result.toString()
    ){
        numOne = 0
        numTwo = 0
        userOperator = ""
        result = 0
        display.textContent = event.target.textContent
    
    } else if(event.target.className === "num" &&
        display.textContent == numOne.toString()
    ){
        console.log(`numOne: ${numOne}`)
        console.log(`numTwo: ${numTwo}`)
        display.textContent = event.target.textContent
    
    } else if(event.target.className ==="num"){
        display.textContent += event.target.textContent 

    //operator button delegation
    //case if only one number inputted
    } else if (event.target.className === "operator" && 
        display.textContent !== "" && numOne === 0
    ){
        userOperator = event.target.textContent
        numOne = parseFloat(display.textContent)
        console.log(`numOne: ${numOne}`)
        console.log(`operator: ${userOperator}`)
        display.textContent = ""
        decimalBtn.disabled = false

    //If result has been calculated, perform another operation
    }else if (event.target.className === "operator" &&
        display.textContent !== "" && 
        numOne > 0 &&
        numTwo > 0 
    ){
        numOne = parseFloat(display.textContent)
        
        display.textContent = ""
        userOperator = event.target.textContent
        
    }
    //perform second operation if operator clicked
    else if (event.target.className === "operator" &&
        display.textContent !== "" && numOne > 0
    ){
        numTwo = parseFloat(display.textContent)
        
        
        console.log(`operator: ${userOperator}`)
        display.textContent = `${operate(userOperator, numOne, numTwo).toString()}`
        userOperator = event.target.textContent
        numOne = parseFloat(display.textContent)
        console.log(`operator: ${userOperator}`)

    //decimal button delegation
    }  else if (event.target.id === "decimal" 
        && display.textContent !== ""
    ){
        display.textContent += event.target.textContent
        decimalBtn.disabled = true

    //backspace button delegation
    } else if (event.target.id === "backspace") {
        display.textContent = display.textContent.substring(0, display.textContent.length -1)
        if (!display.textContent.includes(".")){
            decimalBtn.disabled = false
        }
    //clear button delegation
    } else if (event.target.id === "clear") {
        display.textContent = ""
        numOne = 0
        numTwo = 0
        decimalBtn.disabled = false
    
    //equal button delegation
    } else if (event.target.id === "equal"){
        numTwo = parseFloat(display.textContent)
        display.textContent = `${operate(userOperator, numOne, numTwo).toString()}`
        result = operate(userOperator, numOne, numTwo)
    } 
})



 
