import { ValorInvalidoError } from "./excecoes";

export class Entrega {
    private _id: number;
    private _destinatario: string;
    private _distanciaKm: number;
    private _pesoKg: number;
    private _entregue: boolean;

    constructor(_id: number, _destinatario: string, _distanciaKm: number, _pesoKg: number, _entregue: boolean = false) {
        this._id = _id;
        this._destinatario = _destinatario;
        this._distanciaKm = _distanciaKm;
        this._pesoKg = _pesoKg;
        this._entregue = _entregue;
    } 

    public get id(){
        return this._id;
    }

    public get destinatario(){
        return this._destinatario;
    }

    public get distanciaKm(){
        return this._distanciaKm;
    }

    public get pesoKg(){
        return this._pesoKg;
    }

    public get entregue(){
        return this._entregue;
    }


    public set destinatario(destinatario: string){
        if (destinatario != ''){
            this._destinatario = destinatario;
        }
        
    }


    public calcularFrete(): number {
        return 5.0 + this._distanciaKm*1.5 + this._pesoKg*0.5;                  
    }


    public finalizar(): void {
        if (this._entregue != true){
            this._entregue = true;
        }
    }

    public alterarDistancia(novaDistancia: number): void {
        if (novaDistancia > 0 && this._entregue == false){
            this._distanciaKm = novaDistancia;
        }
    }
}

