import Cl_Donante from './Cl_Donante.js';

export default class Cl_Fundacion {
  private acmDolares: number;
  private acmBolivares: number; 
  private mayorMonto: number;
  private AuxMayorDonante: string;

  constructor() {
    this.acmDolares = 0;
    this.acmBolivares = 0;
    this.mayorMonto = -Infinity;
    this.AuxMayorDonante= ""
  }

  procesarDonante(d: Cl_Donante): void {

    // Segundo requerimiento 
    this.acmBolivares += d.ConversionParaBs();
    this.acmDolares += d.ConversionPara$();

    // tercer requerimiento 
    if (d.Donacion() > this.mayorMonto){
      this.mayorMonto = d.Donacion();
      this.AuxMayorDonante = d.nombre
    }
}

TotalDolares(): number{
    return this.acmDolares
  }

TotalBolivares(): number {
    return this.acmBolivares
  }

MejorDonador(): string {
    return this.AuxMayorDonante
  }
 
}