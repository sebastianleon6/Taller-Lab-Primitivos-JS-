const prompt = require("prompt-sync")();

/// ***** 1. Variables y Tipos de Datos **** ///

/// Ejercicio 1 ///

let nombre = "SebastianL"
let edad = 31
let esEstudiante = true

/// Ejercicio 2 ///

let sinValor = undefined
let valorNulo = null


/// ***** 2. Ingreso de Datos por Teclado **** ///

/// Ejercicio 1 ///

let añoActual = 2025

let añonacimineto = prompt("Dame tu año de nacimineto para calcular tu edad: ");
let ed = añoActual - añonacimineto 
console.log("Tu edad es: "+ ed)
console.log("")

/// Ejercicio 2 ///

console.log("Vamos hacer una suma");
console.log("");
let num1 = parseInt(prompt("Numero 1: "));
console.log("");
let num2 = parseInt(prompt("Numero 2: "));
let suma = num1 + num2;

console.log("");
console.log("Tu suma es: " + suma);


/// ***** 3. Condicional if **** ///

/// Ejercicio 1 ///

let edad3 = prompt("Dame tu edad: ")
console.log("");
if (edad3 >= 18) {
    console.log("Puedes ingresar")
}else{
    console.log("");
    console.log("No puedes ingresar")
}

/// Ejercicio 2 ///

console.log("Averiguemos si tu numero es positivo/Negativo o 0")
console.log("")
let numm1 = parseInt(prompt("Escribe el numero: "))

if (numm1 > 0){
    console.log("")
    console.log("El numero " + numm1 + " es Positivo")
}else if (numm1 < 0){
    console.log("")
    console.log("El numero " + numm1 + " es Negativo")
}else if (numm1 == 0 ){
    console.log("")
    console.log("El numero " + numm1 + " es Cero")
}else{
    console.log("")
    console.log("Numero no valido")
}



/// ***** 4. Bucle while **** ///

/// Ejercicio 1 ///

console.log("")
let numer = parseInt(prompt("Ingresa un numero: "))
console.log("")
let contador = 1

while(contador <= numer){
    console.log("")
    console.log(contador)
    contador++
}



/// Ejercicio 2 ///

let contraseña = "123456"

let pass = prompt("Ingresa la contraseña: ")
console.log("")

while(pass !== contraseña){
    console.log("Contraseña incorrecta, intenta de nuevo")
    pass = prompt("Ingresa la contraseña: ")
    console.log("")
}

console.log("Cotraseña correcta")

/// ***** 5. Bucle for **** ///



/// Ejercicio 1 ///

for (let n = 1; n <= 10; n++){
    console.log(n)
}

/// Ejercicio 2 ///

let nummm0 = parseInt(prompt("Ingresa un numermo para ver su tabla de Multiplicar: "))
console.log("")

for (tabla = 1; tabla <= 10; tabla++){
    let total = nummm0 * tabla
    console.log(nummm0 + " x " + tabla + " = " + total )
}