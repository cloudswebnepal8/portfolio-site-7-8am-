//Hooks are special functions in react.Mainly used to manage state , api calls and other side effects in functional components. Hooks are introduced in react version 16.8. Hooks are used to manage state in functional components. The most commonly used hook is useState.

import { useState } from "react"

// syntax of useState hook
// const [state, setState] = useState(initialState);

//state is the current state value and setState is a function that is used to update the state value. initialState is the initial value of the state.


//counter app 
function Usestate() {
    const [count, setCount] = useState(0)  // count= 0 , count=1  
    return (
        <div className="flex flex-col min-h-screen justify-center items-center">
            <h1 className="text-red-600 text-xl">Count : {count}</h1>

            <button onClick={() => setCount(count + 1)}>Increment</button>  
            <button onClick={() => setCount(count - 1)}>Decrement</button>  
            <button onClick={() => setCount(0)}>Reset</button>  


        </div> 
    )
}

export default Usestate