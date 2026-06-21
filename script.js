
const result = document.getElementById("result");

let expression = "";

function append(value){
    expression += value;
    result.textContent = expression;
}

function clearDisplay(){
    expression = "";
    result.textContent = "0";
}

function deleteLast(){
    expression = expression.slice(0,-1);

    result.textContent =
        expression || "0";
}

function calculate(){

    try{
        expression = eval(expression).toString();
        result.textContent = expression;
    }
    catch{
        result.textContent = "Error";
        expression = "";
    }
}

document.addEventListener("keydown",(event)=>{

    const key = event.key;

    if("0123456789.+-*/%".includes(key)){
        append(key);
    }

    else if(key === "Enter"){
        calculate();
    }

    else if(key === "Backspace"){
        deleteLast();
    }

    else if(key === "Escape"){
        clearDisplay();
    }

});

