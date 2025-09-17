import Cl_Donante from "./Cl_Donante.js";
import Cl_Fundacion from "./Cl_Fundacion.js";

const Donante1: Cl_Donante = new Cl_Donante("Sofia",10,80);
const Donante2: Cl_Donante = new Cl_Donante("Mateo",0,600);
const Donante3: Cl_Donante = new Cl_Donante("Elena",50,0);
const Donante4: Cl_Donante = new Cl_Donante("David",20,100);
const Fundacion: Cl_Fundacion = new Cl_Fundacion();

Fundacion.procesarDonante(Donante1);
Fundacion.procesarDonante(Donante2);
Fundacion.procesarDonante(Donante3);
Fundacion.procesarDonante(Donante4);


let salida: HTMLElement | null = document.getElementById("salida");
if (salida !== null) {
  salida.innerHTML = `
       ${Donante1.nombre} aporta $${Donante1.ConversionPara$().toFixed(2)} (Bs.${Donante1.ConversionParaBs()}) <br>
       ${Donante2.nombre} aporta $${Donante2.ConversionPara$().toFixed(2)} (Bs.${Donante2.ConversionParaBs()}) <br>
       ${Donante3.nombre} aporta $${Donante3.ConversionPara$().toFixed(2)} (Bs.${Donante3.ConversionParaBs()}) <br>
       ${Donante4.nombre} aporta $${Donante4.ConversionPara$().toFixed(2)} (Bs.${Donante4.ConversionParaBs()}) <br>
       <br>
       En total se recaudaron $${Fundacion.TotalDolares().toFixed(2)} (Bs.${Fundacion.TotalBolivares()})<br>       
       El mejor donador fue ${Fundacion.MejorDonador()} <br>
       `;
} else console.error("No se pudo encontrar el elemento con el id 'salida'.")