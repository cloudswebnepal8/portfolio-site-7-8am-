// useEffect is a special hook used for api calls,to run side effects and so on . This hook runs whenever the component renders or relaods.

// // syntax 
// useffect(() => {

// }, [dependency])

//[] -runs only once when the component renders for the first time
//[dependency] - runs whenever the dependency value changes

import { useEffect, useState } from "react"

function UseEffect() {
    const [count, setCount] = useState(0)

    useEffect(() => {
        alert("Value updated : " + count)

    }, [count])

    return (
        <div>
            <h1>UseEffect tutorial</h1>
            <button onClick={() => setCount(count + 1)}>Click me</button>
            <p>Count: {count}</p>
        </div>
    )
}

export default UseEffect

//change background color of the page using useEffect to green .\

//create a navigation bar with Home,about,projects and contact. 
//usestate,conditional rendering,ternary operator concept , logical operator  etc