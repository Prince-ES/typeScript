import {useState} from 'react';

export function Counter(){
    const [count, setCount] = useState<number>(0);//why using useState<number> here? because we want to tell typescript that the state variable count is of type number. if we don't specify the type, typescript will infer the type based on the initial value passed to useState. since we passed 0, typescript will infer count as number. but if we want to be explicit about the type, we can use useState<number>(0). we don't use setCount<number> because suppose we've default value 0 and if we want to change the state to a string, typescript will throw an error because we've defined count as number.
    return (
        <div>
            <p>Cups Ordered: {count}</p>
            <button onClick={()=>{setCount(prev=>prev+1)}}>Order one more</button>
        </div>
    )
}