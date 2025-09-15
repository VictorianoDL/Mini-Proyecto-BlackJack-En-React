
import { useState } from "react";
import { Blackjack } from "../Game/BlackJack";

import Jugada from './Jugada'

type Props = {juego: Blackjack};

function Apuesta({juego}:Props)  {

    let [creditos, agregarCreditosState ] = useState(0); 
    function agregarCreditos(){
        creditos += 100;
        juego.setCreditos(juego.getCreditos() + 100);
        return creditos
    }


    let [apuesta,apostarState] = useState(0);
    function apostar():number{
        const ap = document.getElementById("apuestaInput") as HTMLInputElement | null;
        const p = document.getElementById("resultado") as HTMLSpanElement;

        if (ap) {
            const valor = Number(ap.value);   
            try {
                juego.realizarApuesta(valor);
                apuesta = valor; 
                juego.crearMano();
                p.className = "badge text-bg-success";
                p.textContent ="Apuesta realizada con exito";
            } catch (error:any) {
                p.className = "badge text-bg-danger";
                p.textContent = error.message;
            }  
        }else{
            alert("Error al obtener el valor de la apuesta");
        }
        return apuesta;
    }
    

    let [repartir,repartirState] = useState(false);
    function repartirVerification():boolean{
        if(juego.getApuesta() >= juego.getApuestaMinima()){
            repartir = true;
        }else{
            const span = document.getElementById("res") as HTMLSpanElement;
            span.textContent = "Debes de apostar Primero Antes de Jugar";
        }
        return repartir
    }

    if(!repartir){
        return(
            <>
                <div className="Apuesta">
                    <div id="conteiner-apostar">
                        <h4>Apuesta Hecha <span className="badge text-bg-primary">{apuesta}</span></h4>
                        <div className="input-group mb-3">
                            <input defaultValue={100} id="apuestaInput" type="number" className="form-control" placeholder="Ingrese su Apuesta" aria-label="Recipient’s username" aria-describedby="button-addon2"/>
                            <button type="button" className="btn btn-primary" id="button-addon2" onClick={()=> apostarState(apostar())}>Apostar</button>
                        </div>
                        <p><span id="resultado" ></span></p>
                    </div>

                    <div id="conteiner-creditos">
                        <h4>Tus Creditos <span className="badge text-bg-primary">{juego.getCreditos()}</span></h4>
                        <button type="button" className="btn btn-primary" onClick={() => agregarCreditosState(agregarCreditos()) }>Agregar 100 Creditos</button>
                    </div>
                </div>
                <div className="Repartir">
                    <h1><span id="res" className="badge text-bg-danger"></span></h1>
                    <button type="button" className="btn btn-success" onClick={()=> repartirState(repartirVerification())}  > Repartir </button>    
                </div>
            </>
        )
    }else{
        return(
            <>  
                <Jugada juego={juego}/>    
            </>            
        )
    }
};
export default Apuesta;






