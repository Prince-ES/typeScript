// type alisases

type chaiOrder = {
    type:string,
    sugar:number,
    strong:boolean
};

function makeChai(order:{type:string, sugar:number, strong:boolean}){
    console.log(order);
}

function serveChai(order: chaiOrder){//this and the above, both had same signature- therefore we made a seperate type "chaiOrder" and used. we can swap above one's too but this is just an example. this is called type alias. we can use this type alias in multiple places. if we want to change the signature, we can just change it in one place and it'll reflect everywhere.
    console.log(order);
}


//interfaceas
type TeaRecipe= {
    water: number;
    milk: number;
}

class MasalaChai implements TeaRecipe{
    water = 1;
    milk = 4;
}

// type CupSize = "small" | "large";//union type

interface CupSize{
    size: "small" | "large"
}

class Chai implements CupSize{//class can only implement object type or intersection of object types. they also implement interfaces because interfaces are just object structure. here in this snippet, we're implementing union type which is prohibited. below union of cupsize is the interface which we can implement in this class.
    size: "small" | "large" = "small";
}

//intersections:-

type TeaType = "masala" | "ginger" | "lemon";

type BaseChai = {
    teaLeaves: number;
    ginger?:string;
}
type Extra = {
    masala: number;
}

type masalaChai = BaseChai & Extra;

const tea: masalaChai= {//this variable has type masalachai and masalachai is type intersection meaning both should exist. in union we use A or B in intersection we do A and B. using just teaLeaved:2 will give error- missing property. to use only one, we must have that variable as optional. like we've ginger in Basechai
    teaLeaves: 2,
    masala: 3,
}
function orderChai (t: TeaType){
    console.log(t);
}

//read only property

type Config = {
    readonly appname: string
    version: number;
}

let cfg: Config = {
    appname:"lol",
    version: 1.0,
}

// cfg.appname = "op";//now we'll get warning that appname is readonly and can't be modified.