import './App.css'
import { useState } from 'react';
import { Blackjack } from './Game/BlackJack';
import Apuesta from "./Components/Apuesta";

function App() {

    let blackJack = new Blackjack("BlackJack En React",100);
    let [boll, apostar] = useState(false);

    if (boll) {
        return (
            <>
                <header>
                    <h1><span className="badge text-bg-primary">{blackJack.getNombre()}</span></h1> 
                    <h4><span className="badge text-bg-secondary">Apuesta Minima - {blackJack.getApuestaMinima()} </span></h4> 
                </header>
                <main>  
                    <Apuesta juego={blackJack}/>
                </main> 
            </>  
        )
    } else {
        return (
            <div id='principal'>
                <h1><span className="badge text-bg-primary">{blackJack.getNombre()}</span></h1> 
                <h4><span className="badge text-bg-secondary">Apuesta Minima - {blackJack.getApuestaMinima()} </span></h4> 
                <button onClick={() => apostar(!boll)}>Empezar</button>   
            </div>    
        )
    }
}


export default App
