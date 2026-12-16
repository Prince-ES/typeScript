class Chai {
    flavour;
    price;
    constructor(flavour, price) {
        this.flavour = flavour;
        this.price = price;
    }
}
const masalaChai = new Chai("ginger", 20);
masalaChai.flavour = "masala";
console.log(masalaChai);
//access modifier
class Chainew {
    flavor = "masala chai";
    secret = "ginger"; //can't be accessed directly therefore we can create a function to update this value. 
    reveal() {
        return this.secret;
    }
}
class Shop {
    shopname = "chai corner"; //only excessible within class or in a class inherited from this. accessible in inherited classes is whta makes it diff from private access specifier.
}
class Branch extends Shop {
    getName() {
        return this.shopname;
    }
}
class Wallet {
    #balance = 200;
    getBalance() {
        return this.#balance; //javascript syntax also works since in the end js gets compiled and run after emmition.
    }
}
class Cup {
    capacity = 240;
    constructor(capacity) {
        this.capacity = capacity; //TypeScript's readonly allows a property to be assigned during initialization, including inside the constructor.
    }
    isUpdated() {
        return this.capacity;
    }
}
let op = new Cup(20);
console.log(op.isUpdated());
//getters and setters are special methods that allow us to access and modify properties as if they were normal variables. 
class ModernChai {
    _sugar = 2; //just naming convention with private vairblae to start with undrescore.
    get sugar() {
        return this._sugar;
    }
    set sugar(value) {
        if (value > 5)
            throw new Error("Too Sweet");
        this._sugar = value;
    }
}
const c = new ModernChai;
console.log(c.sugar); //here we're invoking the getter automatically
//to run the setter function we dO:-
c.sugar = 4; // this's the format to call settter funciton.
class Ekchai {
    flavour;
    static shopName = "chaishop";
    constructor(flavour) {
        this.flavour = flavour;
    }
}
console.log(Ekchai.shopName); //static variables are accessible through class not objects.
//abstract class is a blurprint that you cannot use directly to create objects, it's meant to be inherited by other classes.
class Drink {
}
class MyChai extends Drink {
    make() {
        console.log("lol");
        return;
    }
}
//composition
class Heater {
    heat() {
    }
}
class chaiMaker {
    heater;
    // heater:Heater;
    constructor(heater) {
        // this.heater = heater;
        this.heater = heater;
    }
    make() {
        this.heater.heat;
    }
}
export {};
//# sourceMappingURL=oops.js.map