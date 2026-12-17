import {useState, type SyntheticEvent} from 'react';

interface OrderFormProps{
    onSubmit(order:{name:string, cups:number}):void,
    
}

export function OrderForm({onSubmit}: OrderFormProps){
    const [name,setName] = useState<string>('masala');
    const [cups, setCups] = useState<number>(1);

    function handleSubmit(e:SyntheticEvent<HTMLFormElement>){//here if we don't specify e's type, we'll get error because noImplicitAny is enabled through strict:true. either we can remove that or we can specify type here. or we can create this function where the event is called (onSubmit). because here typescript doesn't know hwere we're going to use it hence error.
        e.preventDefault();
        onSubmit({name, cups});
    }
    return (
        <>
        <form action="" onSubmit={handleSubmit}>
            <label htmlFor="">Chai name</label>
            <input type="text" value={name} onChange={(e:React.ChangeEvent<HTMLInputElement>)=>{setName(e.target.value)}} />{/*here we can also specify type for e because typescript doesn't know what type of event this is. so we can specify it as React.ChangeEvent<HTMLInputElement> because this is a change event on an input element.*/}
            <label htmlFor="">cups</label>
            <input type="number" value={cups} onChange={(e:React.ChangeEvent<HTMLInputElement>)=>{setCups(Number(e.target.value))}} />
            <button type='submit'>Place Order</button>
        </form>
        </>
    )
}