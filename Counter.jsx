import {useEffect,useState} from "react";
const Counter =()=>{
    const [count1,setCount1] = useState(0)
    const [count2,setCount2] = useState(0)

    useEffect(()=>{
        console.log("Effect")
    },[])
    const handleSubmit=()=>{
        
        setCount1(count1+1)
    }
    const Decrement=()=>{
        
        setCount1(count1-1)
    }
    console.log("Rendering..")
    return(
        <div>
            <h1>Counter</h1>
            <h3>Count1: {count1}</h3>
            <h3>Count2: {count2}</h3>
            <button onClick={handleSubmit}>Increment</button>
            <button onClick={Decrement}>Decrement</button>
        </div>
    )
}


export default Counter;