import {Entrega} from './entrega';

export class CentralEntregas {
    private _entregas: Entrega[]; 

    constructor(){
        this._entregas = [];
    }

    public consultar(id: number): Entrega | null {
        let encontrou = 0;
        
        for (let entrega of this._entregas) {
            if (entrega.id == id){
                encontrou = encontrou+1;
            }
        if (encontrou == 1){
            return entrega;
        }else{
            return null
            }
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