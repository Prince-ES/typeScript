import {ChaiCard} from './components/ChaiCard';
import { Counter } from './components/Counter';
import { ChaiList } from './components/ChaiList';
import { OrderForm } from './components/OrderForm';
import './App.css'
import type { Chai } from './types';

function App() { 
  const items:Chai[] = [{id:1,name:"ginger",price:20},{id:2, name:"elaichi",price:30}, {id:3, name:"green tea",price:40}] ;
  return (
    <>
      <ChaiCard name="HeadPhones" price ={5000}  />
      <div>
        <Counter/>
      </div>      
      <ChaiList items={items}/>
      <OrderForm onSubmit={(order)=>{console.log("placed", order.name, order.cups)}} />
    </>
  )
}

export default App
