import { Entrega } from "./entrega";
import { EntregaMoto } from "./entrega-moto";
import { EntregaBicicleta } from "./entrega-bicicleta";
import { EntregaDuplicadaError } from './excecoes';
import { EntregaNaoEncontradaError } from './excecoes';

export class CentralEntregas {
    private _entregas: Entrega[] = [];

    public consultar(id: number): Entrega | null {
        for (let entrega of this._entregas) {
            if (entrega.id === id) {
                return entrega;
            }
        }

        return null;
    }


    public incluir(entrega: Entrega): void {
    if (this.consultar(entrega.id) === null) {
        this._entregas.push(entrega);
        } else {
            throw new EntregaDuplicadaError('Este ID ja existe');
        }
    }


    public calcularFaturamento(): number {
    let total: number = 0;

    for (let entrega of this._entregas) {
        if (entrega.entregue === true) {
            total += entrega.calcularFrete();
        }
    }

    return total;
    }

    public totalizarFretesExpressos(): number {
        let somaFreteMoto = 0;
        for (let entrega of this._entregas){
            if (entrega instanceof EntregaMoto === true){
                if(entrega.expressa === true){
                    somaFreteMoto = somaFreteMoto + entrega.calcularFrete(); 
                } 
            }
        }

        return somaFreteMoto;
    }

    public alterarDescontoBicicletas(novoPercentual: number): void {
        for (let entrega of this._entregas){
            if (entrega instanceof EntregaBicicleta === true){
                if (entrega.entregue === false){
                    entrega.descontoPercentual = novoPercentual;
                }
            }
        }
    }

    public finalizarEntrega(id: number): void {
        let consta = 0;
        for (let entrega of this._entregas){
            if (this.consultar(id) === entrega){
                consta = consta + 1;
                if (entrega.entregue === false){
                    entrega.finalizar(); 
                } 
            }
        }
        if (consta === 0){
            throw new EntregaNaoEncontradaError('ID não consta.')
        }
    }

    public incluirVarias(entregas: Entrega[]): number{
        let incluidasComSucesso = 0;

        for (let entrega of entregas){
            try{
                this.incluir(entrega);
                incluidasComSucesso = incluidasComSucesso+1;
            }catch (EntregaDuplicadaError){
                console.log('Esse ID ja existe');
            }
        }
        return incluidasComSucesso;
    }
}