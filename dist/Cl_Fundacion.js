export default class Cl_Fundacion {
    constructor() {
        this.acmDolares = 0;
        this.acmBolivares = 0;
        this.mayorMonto = -Infinity;
        this.AuxMayorDonante = "";
    }
    procesarDonante(d) {
        // Segundo requerimiento 
        this.acmBolivares += d.ConversionParaBs();
        this.acmDolares += d.ConversionPara$();
        // tercer requerimiento 
        if (d.Donacion() > this.mayorMonto) {
            this.mayorMonto = d.Donacion();
            this.AuxMayorDonante = d.nombre;
        }
    }
    TotalDolares() {
        return this.acmDolares;
    }
    TotalBolivares() {
        return this.acmBolivares;
    }
    MejorDonador() {
        return this.AuxMayorDonante;
    }
}
