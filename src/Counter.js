import { useState } from "react";
import "./Counter.css"

function Counter()
{
    const[count,setcount]=useState(0)

    function increment()
    {
        setcount(count+1)
    }

    function decrement(){
        if(count>0)
        {
            setcount(count-1)
        }
    }

    function reset()
    {
        setcount(0)
    }

    return(
        <>
        <div className="container">
            <h1>Counter App</h1>
            <h2>{count}</h2>
            {count === 0 && <p>Minimum Limit reached</p>}
            <button className="increment" onClick={increment}>Increment</button>
            <button className="decrement" onClick={decrement}>Decrement</button>
            <button className="reset" onClick={reset}>Reset</button>
        </div>
        </>
    )
}
export default Counter;