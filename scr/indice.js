import { prompt, leernumero, linea } from "./utilidades.js";

const indice = (peso, altura)=>{
    let imc = calcularIMC()
    return declararIMC(imc)
}

const calcularIMC = () =>{
    let peso = Number(prompt('Por favor, ingrese su peso en kg '))
    let altura = Number(prompt('Ahora ingrese su alturaM en mts '))
    let imc = peso/altura**2
    imc = Number(imc.toFixed(2));
    return imc
}

const declararIMC = (imc)=>{
    if (imc<18.4){69
        linea(36)
        console.log(`Su IMC es de ${imc}, tiene bajo peso`)
        linea(36)
    }
    else if(imc> 18.5 && imc< 24.9){
        linea(36)
        console.log(`Su IMC es de ${imc}, tiene un peso normal`)
        linea(36)
    }
    else if(imc>25 && imc<29.9){
        linea(36)
        console.log(`Su IMC es de ${imc}, tiene sobrepeso pai`)
        linea(36)
    }
    else if(imc>30 && imc <34.9){
        linea(36)
        console.log(`Su IMC es de ${imc}, tiene obesidad de grado 1, pesado`)
        linea(36)
    }
    else if(imc<18.4){
        console.log(`Tienes que comer weon`)
    }
}

indice()