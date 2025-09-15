
import { Blackjack } from "../Game/BlackJack";

type Props = {jugador:boolean,juego: Blackjack,finalizado?:boolean};

function Mano({jugador,juego,finalizado}:Props){

    let allInfo = {who:"", cartas:[0] , cartasString:"", total:0};

    if(jugador){
        allInfo.who = "Tu";
        allInfo.cartas = juego.getManoJugador();
        allInfo.cartasString = "Tus Cartas - " + juego.toStringMano(allInfo.cartas);
        allInfo.total = juego.sumarMano(allInfo.cartas);   
    }else{
        allInfo.who = "Dealer";
        allInfo.cartas = juego.getManoDealer();
        if(finalizado){
            allInfo.cartasString = "Cartas del dealer - " + juego.toStringMano(allInfo.cartas);
            allInfo.total = juego.sumarMano(allInfo.cartas);
        }else{
            allInfo.cartasString = "Cartas del dealer - " + allInfo.cartas[0] + "  ???";
            allInfo.total = allInfo.cartas[0];    
        } 
    }  

    return (
        <div className="mano">
            <h2 >{allInfo.who}</h2>
            <h4>Total <span className="badge text-bg-primary">{allInfo.total}</span></h4>
            <p>{allInfo.cartasString}</p>             
        </div>    
    )        
};
export default Mano;