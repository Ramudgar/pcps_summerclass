import { useState } from "react";
function Counter(){
    const [count, setCount] = useState(0);
const increment = () => {
    setCount(count + 1);
}
const decrement = () => {
    setCount(count - 1);
}

    return (
    <>
    <div>
        <h2>Counter</h2>
    </div>
    <div>
        <button onClick={increment} >+</button>
        <button onClick={decrement} >-</button>
        <p>{count}</p>
    </div>
    </ >
) 
}

export default Counter;