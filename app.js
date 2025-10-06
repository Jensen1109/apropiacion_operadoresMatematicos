//declaramos variables
let base, altura,lados;

//datos de entrada
base= prompt("Ingrese la base")
altura = prompt("Ingrese la altura")
lados = prompt("Ingrese los lados")

//se le asigna el parseo de dato
base=parseFloat(base)
altura = parseFloat(altura)
lados = parseFloat(lados)

//operacion matematica
area=base*altura
perimetro=lados*4

// se imprimi el resultado
alert("El area es " +area+ " y el perimetro es " +perimetro)
