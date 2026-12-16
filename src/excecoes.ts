export class EntregaError extends Error{
    constructor(mensagem: string){
        super(mensagem);
    }
}
export class ValorInvalidoError extends EntregaError {
    constructor(mensagem: string) {
        super(mensagem);
    }
}

export class EntregaDuplicadaError extends EntregaError{
    constructor(mensagem: string){
            super(mensagem);
    }
}

export class EntregaNaoEncontradaError extends EntregaError{
    constructor(mensagem: string){
            super(mensagem);
        }
}

