const chai = {
    name: "masala chai",
    price: 20,
    isHot: true,
}

let tea:{
    name:string,
    price: number,
    isHot: boolean,
}

tea = {
    name:"ginger tea",
    price: 25,
    isHot:true,
}

type Tea = {
    name:string,
    price:number,
    ingredients: string[]
}

const adrakChai: Tea = {
    name:"adrak chai",
    price:25,
    ingredients: ["ginger", "tea leaves"],
}

type Cup={
    size:number,
}

let smallCup: Cup = {
    size: 200,
}

let bigCup = {
    size: 500,
    material:"steel",
}

smallCup = bigCup;//output { size: 500, material: 'steel' }is bigCup didn't have size property then we would've got error. this is called structural typing or duck typing.  TypeScript also has something called Excess Property Checking, which generally catches extra properties when you directly assign an object literal to a typed variable.that's why if you  try to add material property diractly to smallcup object literal- it'll show error. object literal- objects created directly using curly braces.
console.log(smallCup);
console.log(typeof smallCup);


type user = {
    username: string;
    password:string;
}

const u: user = {//tsc makes sure we don't lack any property if its a type that has some properties. like here missing any of property will give error since user type has both.
    username:'chaicode',
    password:'133',
}

type Item = {
    name:string,
    quantity:number,
}

type Addres = {
    street: string,
    pin: number,
}

//partial update:-

type Chai = {
    name:string,
    price: number,
    isHot: boolean,
}

let test: Chai = {
    name:"prince",
    price: 20,
    isHot: false,
}
test.name="princemaurya";

console.log(test);

//Partial keyword
const updateChai = (updates: Partial<Chai>) =>{//this function takes an object of type Partial<Chai> which means it can have any subset of properties from Chai type. This is useful for updating only certain properties of an object without needing to provide all properties. we can update individual properties manually as well but for multiple at once we can use this function. Direct assignment is good for individual updates. Partial<T> is useful for creating flexible update functions and APIs.
    console.log("updating chai with ", updates);
}

updateChai({name:"water", price: 20, isHot:true});

type chaiOrder = {
    name?: string,
    quantity?: number,
}

//Required keyword
const placeOrder = (order: Required<chaiOrder>)=>{//this required keyword makes all the properties required
    console.log(order);
}

placeOrder({name:"prince",quantity:1})//all the properties must be passed.

//pick keyword
type basicChai = Pick<Chai, "name"| "price">;//chai has many properties but we can pick info to use since using just some properties of a type that has many doesn't allow us. but after this we can use baicChai as a type that'll give name and price property of Chai.

const chaiInfo :basicChai = {//we must not use the skipped properties.
    name:"masala chai",
    price:20,
}

//omit keyword:-
type chaiNew = Omit<Chai, "price">;//first we give the type who's property we've to omit and then 2nd is the property that we've to omit.

const op:chaiNew = {//we must use all the other properties.
    name:"prince",
    isHot:true
}