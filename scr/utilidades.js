/*Utilidades e inportacion*/
import PromptSync from "prompt-sync";
const prompt = PromptSync()

const centrar = (texto = '', largo = 0) => {
    let relleno = (largo - texto.length) / 2;
    let textoCentrado = ' '.repeat(relleno) + texto;
    return textoCentrado
}

const linea = (largo = 0) => {
    console.log('='.repeat(largo))
}
const encabezado = (titulo = '', largo = 0) => {
    linea(largo)
    console.log(centrar(titulo, largo))
    linea(largo)
}

const leernumero = (numero)=>{
    while (true) {
        if (!(Number.isNaN(numero)) && Number.isFinite(numero)) {
            console.log(`Hey my brother esto es un numero`)
                break
        } else {
        console.error(`Loco, esto no es nu numero`)
            break
        }
    }
}

const leertexto = (msj = '', aviso = '') =>{
    let texto = '';
    while (true) {
        texto = prompt(msj + ': ');
        if (texto.trim() != '') {
            return texto.trim();
        }else {
            console.error(`Debe escribir ${aviso}...`);
        }
    }
}

const capital =(texto = '') =>{
    return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
}


export {leertexto, linea,encabezado,leernumero, prompt, capital
}