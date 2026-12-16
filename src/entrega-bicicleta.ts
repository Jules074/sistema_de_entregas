import { Entrega } from './entrega';

export class EntregaBicicleta extends Entrega{
    private _descontoPercentual: number;

    constructor(id: number, destinatario: string, distancia: number, peso: number, desconto: number){
        super(id,destinatario,distancia,peso);
        this._descontoPercentual = desconto;
    }

    public get descontoPercentual(): number{
        return this._descontoPercentual;
    }

    public set descontoPercentual(novoDesconto: number){
        if (novoDesconto >= 0 && novoDesconto <= 100){
            this._descontoPercentual = novoDesconto;
        }
    }

    public calcularFrete(): number {
        return super.calcularFrete() - (super.calcularFrete())*(this._descontoPercentual/100);
    }


}