let firstnumber = document.querySelector("#numA").value;
let secondnumber = document.querySelector("#numB").value;
let resultArea = document.querySelector("#resultarea");
let symbol = document.querySelector("#symbol").value;

function add(){
    result = firstnumber + secondnumber;
    resultArea.value = result;
}
function subtract(){
    result = firstnumber - secondnumber;
    resultArea.value = result;
}
function multiply(){
    result = firstnumber * secondnumber;
    resultArea.value = result;
}
function divide(){
    result = firstnumber / secondnumber;
    resultArea.value = result;
}

function main(){
    if(symbol == "+"){
        add();
    }
    else if(symbol=="*"){
        multiply();
    }
    else if(symbol=="-"){
        subtract();
    }
    else if(symbol=="/"){
        divide();
    }
    else{
        let msg = `$(symbol) not recognised`
        console.error(msg);
   }
}