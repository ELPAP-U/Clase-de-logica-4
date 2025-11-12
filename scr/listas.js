/* Ejemplo de uso de arrays enm JS */

import { encabezado,linea } from "./utilidades.js";

const main = () => {
    //Definir un array de edades
    const edades = [21,17,19,23,54,19,23,17,23,21,25,14,15,26,12,30]
    linea(50)
    console.log(`la cantidad de edades es ${edades.length}`)
    linea(50)
    console.log(`la tercera edad es ${edades[2]}`)
    linea(50)
    console.log(`la ultima edad es ${edades.at(-1)}`)
    linea(50)
    edades.push(33)
    console.log(`mi ultima edad es ahora: ${edades.at(-1)}`)
    linea(50);
    encabezado(`leer la lista edades "for of"`, 50);
    let cont = 0;
    for (const edad of edades) {
        cont = cont + 1;
        console.log(`La edad numero ${cont} es ${edad}`);
    }

    encabezado(`leer la lista edades "foreach"`, 50);

    edades.forEach((edad)=>{
        console.log(`la edad es ${edad}`)
    });

    encabezado(`edades ordenadas ascendentemente`, 50);
    edades.sort()
    .forEach((edad) => {
        console.log(`la edad es ${edad}`);
    });

    encabezado(`edades ordenadas descendentemente`, 50);

    edades
    .sort((a,b)=> b - a)
    .forEach((edad)=>{
        console.log(`la edad es ${edad}`)
    });

    encabezado(`Mayores de edad`, 50)

    edades
    .filter((edad) => edad >= 18)
    .forEach((edad) => console.log(`la edad es ${edad}`));

    encabezado(`Menores de edad`, 50)

    edades
    .filter((edad) => edad < 18)
    .forEach((edad) => console.log(`la edad es ${edad}`));


    encabezado(`Edades Unicas`, 50)

    const edadesUnicas = new Set(edades);
    edadesUnicas.forEach((edad)=> console.log(`La edad es ${edad}`));

    
}

main();