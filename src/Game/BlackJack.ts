import { Juego } from "./Juego";

export class Blackjack extends Juego{
    private baraja:number[];
    private manoJugador: number[] = [];
    private manoDealer:number[] = [];
    
    constructor(nombre:string,apuestaMinima:number){
        super(nombre,apuestaMinima);
        this.baraja = [2,3,4,5,6,7,8,9,10,10,10,10,11];
        this.apuesta = 0; 
    } 

    public crearMano():void{
        this.manoDealer = [this.baraja[Math.floor(Math.random() * this.baraja.length)],this.baraja[Math.floor(Math.random() * this.baraja.length)]]
        this.manoJugador = [this.baraja[Math.floor(Math.random() * this.baraja.length)],this.baraja[Math.floor(Math.random() * this.baraja.length)]]
    }

    public pushearCartaJugador():void{
        this.manoJugador.push(this.baraja[Math.floor(Math.random() * this.baraja.length)]);   
    }

    public pushearCartaDealer():void{
        this.manoDealer.push(this.baraja[Math.floor(Math.random() * this.baraja.length)]);   
    }

    public juegoDelDealer():void{
        let puntajeDealer = this.sumarMano(this.manoDealer);
        let puntajeJugador = this.sumarMano(this.manoJugador);
        let continuaJuego = true;

        while(continuaJuego){
            if (puntajeDealer <= 21) {
                if (puntajeDealer <= 17) {
                    this.pushearCartaDealer();
                    puntajeDealer = this.sumarMano(this.manoDealer);

                } else if (puntajeDealer < puntajeJugador) {
                    this.pushearCartaDealer();
                    puntajeDealer = this.sumarMano(this.manoDealer);

                } else {
                    continuaJuego = false;
                }
            } else {
                let valorAs = this.verificarAses(this.manoDealer);
                if (valorAs === -1) {
                    continuaJuego = false;
                } else {
                    this.manoDealer[valorAs] = 1;
                }
            }
        }      
    }

    public sumarMano(mano:number[]):number{
        return mano.reduce((acumulador,x)=> acumulador + x,0);    
    }

    public toStringMano(mano:number[]):string{
        let dato:string = "";
        mano.forEach((x)=>{
            dato += x + "   ";
        })
        return dato 
    }

    public getManoJugador():number[]{
        let mano:number[] = this.manoJugador;
        return mano
    }

    public getManoDealer():number[]{
        let mano:number[] = this.manoDealer;
        return mano
    }

    public verificarAses(mano:number[]):number{
        let dato:number = mano.findIndex((element) => element == 11);
        return dato
    }

    public realizarApuesta(apuesta:number):void{
        if(apuesta >= this.apuestaMinima && apuesta <= this.creditosJugador){        
            this.apuesta = apuesta;
        }else{
            if(apuesta < this.apuestaMinima){
                throw new Error("La apuesta minima es de " + this.apuestaMinima);
            }else{
                throw new Error("Su saldo es insuficiente, su saldo es de " + this.creditosJugador);
            }
        }
    }

    public checkWinner():{puntajeJ:number,puntajeD:number,conclucion:string,color:number}{
        let manoJ = this.sumarMano(this.manoJugador);
        let manoD = this.sumarMano(this.manoDealer);
        let resultado = {puntajeJ:manoJ,puntajeD:manoD,conclucion:"",color:0};
        if(manoJ == 21 && this.manoJugador.length == 2){
            this.creditosJugador += this.apuesta * 2;
            resultado.color = 1;
            resultado.conclucion = "BLACKJACK!! - GANAS - TU APUESTA DE " + this.apuesta + " SE TRIPLICA"
        }else{
            if(manoJ <= 21){
                if(manoD <= 21){
                    if(manoJ == manoD){
                        resultado.conclucion = "EMPATE - Tu saldo no se modifica"
                    }else{
                        if(manoJ > manoD){
                            this.creditosJugador = this.creditosJugador + this.apuesta;
                            resultado.color = 1;
                            resultado.conclucion = "TU PUNTAJE ES MAYOR - GANAS - TU APUESTA DE " + this.apuesta + " SE DUPLICA"
                        }else{
                            this.creditosJugador = this.creditosJugador - this.apuesta;
                            resultado.color = -1;
                            resultado.conclucion = "TU PUNTAJE ES MENOR - PIERDES"
                        }
                    }
                }else{
                    this.creditosJugador = this.creditosJugador + this.apuesta;
                    resultado.color = 1;
                    resultado.conclucion = "DEALER SE PASO - GANAS - TU APUESTA DE " + this.apuesta + " SE DUPLICA"
                }
            }else{
                this.creditosJugador = this.creditosJugador - this.apuesta;
                resultado.color = -1;
                resultado.conclucion = "TE PASASTE - PIERDES" 
            }
            ;
        }
        return resultado
    }
}
