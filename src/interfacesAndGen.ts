interface Chai {
    flavour:string,
    price:number,
    milk?: boolean
}

const masala:Chai ={
    flavour : "ginger",
    price: 23,
}

interface chaishop{
    readonly id: number,
    name: string,
}

const s: chaishop ={
    id : 20,
    name:"chaiCode",
}

interface discountCalculator {
    (price:number):number//here were defining signature of an unknown function. price is a number that should return number. below is how its done;
}

const dicountedPrice:discountCalculator = (p)=>{return p * 0.5};

interface teaMachine {
    start():void,
    stop():void
}

const newMachine:teaMachine = {start :()=>{},stop:()=>{}}


interface chaiRatings {//index signature in typescript allows us to define objects with dynamic property names.
    [flavour:string]:number,
}

const cR:chaiRatings = {
    masala:4.5,
    ginger:4.6,
    "cardamom": 4.8,
}

interface user {
    age:number,
}
interface user {//when same interface is defined two times, the unique properties get merged and variables created with that type must have all the properties from each. they can't have duplicate properties. you can define duplicate in the other interface but the variable created can't have two propetry with same name.
    name:string,
}

const u:user = {
    age:42,
    name:"prince",
}

interface a {
    name:string,
}
interface b{
    age:number,
}

interface c extends a,b {//this is same as creating multiple interfacew with same name since it'll have properties of all the interfaces it extends. we can just give this interface own name which was not the case when we craete duplicate interface and merge.
    id : number,
}


//generics(gen) is in seperate file with name generics.ts