import {Entrega} from './entrega';

export class CentralEntregas {
    private _entregas: Entrega[]; 

    constructor(){
        this._entregas = [];
    }

    public consultar(id: number): Entrega | null {
        for (let entrega of this._entregas) {
            if (entrega.id == id){
                return entrega;
            }
        return null;
        }
    }

    public incluir(entrega: Entrega): void {
        if (this.consultar(entrega.id) == null){
            this._entregas.push(entrega);
        }
    }
    
    public calcularFaturamento(): number {
        let soma_fretes: number = 0;
        for (let entrega of this._entregas){
            if (entrega.entregue == true){
                soma_fretes = soma_fretes + entrega.calcularFrete();
            }
        }
        return soma_fretes;
    }

}