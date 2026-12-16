import { Entrega } from './entrega';

export class EntregaMoto extends Entrega {
    private _expressa: boolean;

    constructor(id: number, destinatario: string, distanciaKm: number, pesoKg: number, expressa: boolean) {
        super(id,destinatario,distanciaKm,pesoKg);
        this._expressa = expressa;
    }

    public get expressa(){
        return this._expressa;
    }

    public calcularFrete(): number {
        if (this._expressa == true){
            return super.calcularFrete() + 3 + 7;
        } else {
            return super.calcularFrete() + 3;
        }
            
    }
}