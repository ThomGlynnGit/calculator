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
        case "*":
            return multiply(x, y)
        case "/":
            return divide(x, y)
    }
}

//variables for storing user inputs
let numOne = 0
let numTwo = 0
let userOperator = ""

//query selectors for all buttons and display
const calculator = document.querySelector(".calculator")
const display = document.querySelector(".cal-display")
const backspaceBtn = document.querySelector("#backspace")
const clearBtn = document.querySelector("#clear")
const equalBtn = document.querySelector(".equal")
const decimalBtn = document.querySelector(".decimal")
const numBtns = document.querySelectorAll(".num")
const operatorBtns = document.querySelectorAll(".operator")



 
