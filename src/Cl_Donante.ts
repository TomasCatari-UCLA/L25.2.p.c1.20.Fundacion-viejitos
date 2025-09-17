export default class Cl_Donante {
  private _nombre: string;  
  private _dolares: number ;
  private _bolivares: number ;
  constructor(n:string, d:number, b:number) {
    this._nombre = n;
    this._dolares = d;
    this._bolivares = b;
  }


 set nombre(nombre: string) {
    this._nombre = nombre;
  }

  get nombre(): string {
    return this._nombre;
  }
  set dolares(dolares: number) {
    this._dolares = +dolares;
  }

  get dolares(): number {
    return this._dolares;
  }

   set bolivares(bolivares: number) {
    this._bolivares = +bolivares;
  }

  get bolivares(): number {
    return this._bolivares;
  }

// Primer requerimiento

ConversionParaBs(): number{
  return ((this.dolares * 40) + this.bolivares)
}

ConversionPara$(): number{
  return +((this.bolivares/40) + this.dolares)
}

// Hago este metodo para facilitar el calculo
// En la clase mayor para poder definir el mejor donador,
// Quiere decir que esta relacionado con el tercer requerimiento  

Donacion(): number{
  return this.ConversionPara$() + this.ConversionParaBs()
}

}
