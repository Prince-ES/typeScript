class Chai {
    flavour:string;
    price:number

    constructor (flavour:string, price: number){
        this.flavour = flavour;
        this.price = price;
    }
}

const masalaChai = new Chai("ginger", 20);

masalaChai.flavour = "masala";
console.log(masalaChai);

//access modifier

class Chainew{
    public flavor:string = "masala chai";
    private secret:string = "ginger";//can't be accessed directly therefore we can create a function to update this value. 

    reveal(){
        return this.secret;
    }

}

class Shop{
    protected shopname = "chai corner";//only excessible within class or in a class inherited from this. accessible in inherited classes is whta makes it diff from private access specifier.

}

class Branch extends Shop{
    getName(){
        return this.shopname;
    }
}

class Wallet {
    #balance:number = 200;

    getBalance (){
        return this.#balance;//javascript syntax also works since in the end js gets compiled and run after emmition.
    }
}

class Cup {
    readonly capacity:number = 240;

    constructor (capacity:number){
        this.capacity = capacity;//TypeScript's readonly allows a property to be assigned during initialization, including inside the constructor.
    }
    isUpdated(){
        return this.capacity;
    }
    // update(){
    //     this.capacity = 23;//cannot be updated.
    // }
}
let op  = new Cup(20);
console.log(op.isUpdated());


//getters and setters are special methods that allow us to access and modify properties as if they were normal variables. 
class ModernChai {
    private _sugar = 2;//just naming convention with private vairblae to start with undrescore.

    get sugar(){
        return this._sugar
    }

    set sugar (value:number){//set accesser should have exactly one parameter.
        if(value > 5) throw new Error("Too Sweet");
        this._sugar = value;
    }
}

const c = new ModernChai;
console.log(c.sugar);//here we're invoking the getter automatically
//to run the setter function we dO:-
c.sugar = 4;// this's the format to call settter funciton.

class Ekchai {
    static shopName = "chaishop";

    constructor (public flavour: string){

    }
}

console.log(Ekchai.shopName)//static variables are accessible through class not objects.

//abstract class is a blurprint that you cannot use directly to create objects, it's meant to be inherited by other classes.
abstract class Drink{
     abstract make():void//Every class that inherits from Drink MUST have a make() method. if this was not abstract, you could skip. an abstract method forces the child classes to implement it. an abstract method cannot define/implement itself. it only gives the blueprint to child classes. also a normal class can't have abstract methods.
}

class MyChai extends Drink{//Non-abstract class 'MyChai' does not implement inherited abstract member make from class 'Drink'
    make (){
        console.log("lol");
        return;
    }
}

//composition

class Heater {
    heat(){

    }
}

class chaiMaker{
    // heater:Heater;
    constructor( private heater :Heater){//the input value should be of class "Heater" type. meaaning it must have the head method. When you write private or public in a constructor parameter, TypeScript automatically creates a class property and assigns the parameter value to it.
        // this.heater = heater;
        
    }

    make (){
        this.heater.heat
    }
}