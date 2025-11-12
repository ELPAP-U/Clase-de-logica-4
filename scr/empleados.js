//Datos del empleado

import { encabezado,capital,linea } from "./utilidades.js";

const main = () =>{
    //Definir un objeto
    const empleado = {
        'cedula': '33.638.857',
        'Nombre Completo': 'Jhony Alessandro',
        'Apellidos' : 'Utria Serra',
        'edad' : 17,
        'Sueldo': 1250.9999999999999
    }
    linea(50)
    console.log(`Nombre del empleado: ${capital(empleado['Nombre Completo'])}`)
    linea(50)
    console.log(`Apellidos del empleado: ${capital(empleado['Apellidos'])}`)
    linea(50)
    console.log(`Cedula del empleado: ${empleado['cedula']}`)
    linea(50)
    console.log(`Edad del empleado: ${empleado['edad']}`)
    linea(50)
    console.log(`Sueldo del empleado: ${capital(empleado['sueldo'])}`)

    encabezado('Dato del Empleado', 50);
    for (const key in empleado){
        console.log(`${key.toUpperCase()}: ${empleado[key]}`)
    }
    linea(50)
}

main()