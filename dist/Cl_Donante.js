export default class Cl_Donante {
    constructor(n, d, b) {
        this._nombre = n;
        this._dolares = d;
        this._bolivares = b;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set dolares(dolares) {
        this._dolares = +dolares;
    }
    get dolares() {
        return this._dolares;
    }
    set bolivares(bolivares) {
        this._bolivares = +bolivares;
    }
    get bolivares() {
        return this._bolivares;
    }
    // Primer requerimiento
    ConversionParaBs() {
        return ((this.dolares * 40) + this.bolivares);
    }
    ConversionPara$() {
        return +((this.bolivares / 40) + this.dolares);
    }
    // Hago este metodo para facilitar el calculo
    // En la clase mayor para poder definir el mejor donador,
    // Quiere decir que esta relacionado con el tercer requerimiento  
    Donacion() {
        return this.ConversionPara$() + this.ConversionParaBs();
    }
}
