//declaramos variables
let nota1,nota2,nota3;

//datos de entrada
nota1 = prompt("Ingrese la nota 1")
nota2 = prompt("Ingrese la nota 2")
nota3 = prompt("Ingrese la nota 3")

//se le asigna el parseo de dato
nota1=parseFloat(nota1)
nota2=parseFloat(nota2)
nota3=parseFloat(nota3)

//operacion matematica
promedio = (nota1+nota2+nota3)/3

//imprimimos el promedio del estudiante
alert("El promedio del estudiante es " +promedio)
