import {  FiPlus, FiMinus  } from "react-icons/fi"
import { useState }  from "react"

function Counter({startAt, max}) {
    const [counter, setCounter] = useState(startAt)

    const incrementCounter = () =>{
        if(counter < max){
        setCounter(counter + 1)
        }
    }

    const decrementCounter = () =>{
        if (counter > 0) {
            setCounter(counter - 1)
        }
    }

    const setMaxCounter = (message) => {
        setCounter(max);
        alert(message);
    }

    const setMinCounter = (message) => {
        setCounter(0);
        alert(message);
    }

    return (
        <div className="counter">
            <div className="counter-badge">   
            <span>{counter}</span>
            </div>
            <div className="counter-buttons">
                <button onClick={incrementCounter} onDoubleClick={()=>setMaxCounter("has alcanzado el límite del contador")}>
                    <FiPlus className="counter-icon"/>
                </button>
                <button onClick={decrementCounter}>
                    <FiMinus className="counter-icon"onDoubleClick={setMinCounter}/>
                </button>
            </div>
        </div>
    )
}

export default Counter;