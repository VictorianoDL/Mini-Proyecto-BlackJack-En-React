
import { useState } from "react";
import { Blackjack } from "../Game/BlackJack";
import Mano from "./Mano";
import Apuesta from "./Apuesta";

type Props = {juego: Blackjack};

function Jugada({juego}:Props)  {

    const [cartaJugador, setCartaJugador] = useState(2);
    const [desicion, setDesicion] = useState(false);
    const [seguirJugando, setSeguirJugando] = useState(true);
    let [boll, jugarDeNuevo] = useState(false);

    function pedirCarta():number{
        juego.pushearCartaJugador();
        return cartaJugador + 1;   
    }

    // Verifica si el jugador se pasó de 21
    if(!desicion && seguirJugando){
        if( juego.sumarMano(juego.getManoJugador()) > 21){
            let valorAs = juego.verificarAses(juego.getManoJugador());
            if( valorAs !== -1){
                juego.getManoJugador()[valorAs] = 1;
            }else{
                setSeguirJugando(false);
            }
        }  
    }else if(desicion && seguirJugando){
        setSeguirJugando(false);
    }
      
    if(boll){
        juego.resetearApuesta();
        return(
            <>
                <Apuesta juego={juego}/>
            </>
        )
    }else{
        if(seguirJugando){
        return (
            <>
                <div className="Apuesta">
                    <div id="conteiner-apostar">
                        <h4>Apuesta Hecha <span className="badge text-bg-primary">{juego.getApuesta()}</span></h4>
                    </div>
                    <div id="conteiner-creditos">
                        <h4>Tus Creditos <span className="badge text-bg-primary">{juego.getCreditos()}</span></h4>
                    </div>
                </div>
                <div className="Jugada">  
                    <Mano jugador={false} finalizado={false} juego={juego}/>
                    <Mano jugador={true} juego={juego}/>
                    <div id="botones">
                        <button type="button" className="btn btn-secondary" onClick={() => setDesicion(true)}>Quedarse</button>
                        <button type="button" className="btn btn-primary" onClick={() => setCartaJugador(pedirCarta())}>Pedir Carta</button> 
                    </div> 
                </div>
            </>
        )
        }else{
            juego.juegoDelDealer();
            let resultado = juego.checkWinner();
            return(
                <>
                    <div className="Apuesta">
                        <div id="conteiner-apostar">
                            <h4>Apuesta Hecha <span className="badge text-bg-primary">{juego.getApuesta()}</span></h4>
                        </div>
                        <div id="conteiner-creditos">
                            <h4>Tus Creditos <span className="badge text-bg-primary">{juego.getCreditos()}</span></h4>
                        </div>
                    </div>
                    <div className="Jugada">  
                        <div>
                            <Mano jugador={false} finalizado={true} juego={juego}/>
                            <h3>Puntaje Final <span className="badge text-bg-primary">{resultado.puntajeD}</span></h3>
                        </div>
                        <div>
                            <Mano jugador={true} juego={juego}/>
                            <h3>Puntaje Final <span className="badge text-bg-primary">{resultado.puntajeJ}</span> </h3> 
                        </div>  
                        <div>
                            <h2>
                                <span 
                                id="conclu" 
                                className={
                                        resultado.color === 0
                                            ? "badge text-bg-secondary"
                                            : resultado.color === 1
                                            ? "badge text-bg-success"
                                            : "badge text-bg-danger"
                                }
                                >
                                    {resultado.conclucion}
                                </span>
                            </h2>
                            <button type="button" className="btn btn-primary" onClick={() => jugarDeNuevo(!boll)}>Jugar de Nuevo</button>
                        </div>
                    </div>   
                </>
            )  
        }
    }
};
export default Jugada;     