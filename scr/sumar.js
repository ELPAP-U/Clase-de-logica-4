/*Programa para hacer sumas en JS*/
import { encabezado, linea, leernumero, prompt } from "./utilidades.js";
const main = () => {
    //Definir variables
    encabezado('Funcion sumaaaa', 36)
    let num1 = Number(prompt('Por favor, ingrese el primer numero para la suma '));
    let num2 = Number(prompt('Ingrese el segundo numero bien epico '));
    let num3 = Number(prompt('Ingresa tercer numero '));
    let num4 = Number(prompt('Ingresa Cuarto numero '));
    
    let suma = calculoSuma(num1,num2,num3,num4);
    linea(36);
    console.log(suma);
    linea(36);
};

//Spread Operator (Operador de propagacion)
const calculoSuma = (...numeros)=>{
    return numeros.reduce((total, num)=> total + num, 0)
}

main()












