/*let edad=0;
//alert("Neko");
//document.writeln("Hola a todos");
//console.log("hola3");
edad=prompt("Cuál es tu edad?")
document.writeln("Tu edad es:<br>", edad);
*/
/*let base=0, altura=0, area=0;
base=parseFloat(prompt("Proporciona la base"));
altura=parseFloat(prompt("Proporciona la altura"));
area=base*altura/2;
document.writeln("El area es:", area);

*/

let numero=0, precio=0, resultado=0, medida=0, nlados=0, perimetro=0;

numero=Number(prompt("proporciona un numero"));
resultado=numero*numero;
document.writeln("El resultado es:", resultado,"<br/>");

precio=parseFloat(prompt("Proporciona un precio"));
total=precio*1.16;
document.writeln("El precio con iva:",total,"<br/>");

medida=Number(prompt("proporciona una medida"));
nlados=Number(prompt("Numero de lados"));
perimetro=medida*nlados;
document.writeln("El perimetro es:",perimetro)

