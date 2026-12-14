"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chai = {
    name: "masala chai",
    price: 20,
    isHot: true,
};
let tea;
tea = {
    name: "ginger tea",
    price: 25,
    isHot: true,
};
const adrakChai = {
    name: "adrak chai",
    price: 25,
    ingredients: ["ginger", "tea leaves"],
};
let smallCup = {
    size: 200,
};
let bigCup = {
    size: 500,
    material: "steel",
};
smallCup = bigCup; //output { size: 500, material: 'steel' }is bigCup didn't have size property then we would've got error. this is called structural typing or duck typing.  TypeScript also has something called Excess Property Checking, which generally catches extra properties when you directly assign an object literal to a typed variable.that's why if you  try to add material property diractly to smallcup object literal- it'll show error. object literal- objects created directly using curly braces.
console.log(smallCup);
console.log(typeof smallCup);
const u = {
    username: 'chaicode',
    password: '133',
};
let test = {
    name: "prince",
    price: 20,
    isHot: false,
};
test.name = "princemaurya";
console.log(test);
//Partial keyword
const updateChai = (updates) => {
    console.log("updating chai with ", updates);
};
updateChai({ name: "water", price: 20, isHot: true });
//Required keyword
const placeOrder = (order) => {
    console.log(order);
};
placeOrder({ name: "prince", quantity: 1 }); //all the properties must be passed.
const chaiInfo = {
    name: "masala chai",
    price: 20,
};
const op = {
    name: "prince",
    isHot: true
};
//# sourceMappingURL=object.js.map