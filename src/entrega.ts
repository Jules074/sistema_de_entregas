
import { ValorInvalidoError } from "./excecoes";

export class Entrega {
    private _id: number;
    private _destinatario: string;
    private _distanciaKm: number;
    private _pesoKg: number;
    private _entregue: boolean;

    constructor(id: number, destinatario: string, distanciaKm: number, pesoKg: number) {

        if (distanciaKm <= 0) {
            throw new ValorInvalidoError("Distância inválida");
        }

        if (pesoKg <= 0) {
            throw new ValorInvalidoError("Peso inválido");
        }

        this._id = id;
        this._destinatario = destinatario;
        this._distanciaKm = distanciaKm;
        this._pesoKg = pesoKg;
        this._entregue = false;
    }

    public get id(): number {
        return this._id;
    }

    public get destinatario(): string {
        return this._destinatario;
    }

    public get distanciaKm(): number {
        return this._distanciaKm;
    }

    public get pesoKg(): number {
        return this._pesoKg;
    }

    public get entregue(): boolean {
        return this._entregue;
    }

    set destinatario(novoDestinatario: string) {
        if (novoDestinatario !== "") {
            this._destinatario = novoDestinatario;
        }
    }

    public calcularFrete(): number {
        return 5 + (1.5 * this._distanciaKm) + (0.5 * this._pesoKg);
    }

    public finalizar(): void {
        this._entregue = true;
    }

    public alterarDistancia(novaDistancia: number): void {
        if (novaDistancia <= 0) {
            throw new ValorInvalidoError("Distância inválida");
        }

        if (this._entregue === false) {
            this._distanciaKm = novaDistancia;
        }
    }
}
