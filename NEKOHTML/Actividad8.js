function suma(){
let num1=parseFloat(document.getElementById("caja1").value);
let num2=parseFloat(document.getElementById("caja2").value);
total=num1+num2;
document.getElementById("caja3").value=total;
}

function resta(){
let num1=parseFloat(document.getElementById("caja1").value);
let num2=parseFloat(document.getElementById("caja2").value);
total=num1-num2;
document.getElementById("caja3").value=total;
}

function multiplicacion(){
let num1=parseFloat(document.getElementById("caja1").value);
let num2=parseFloat(document.getElementById("caja2").value);
total=num1*num2;
document.getElementById("caja3").value=total;
}

function division(){
let num1=parseFloat(document.getElementById("caja1").value);
let num2=parseFloat(document.getElementById("caja2").value);
total=num1/num2;
document.getElementById("caja3").value=total;
}