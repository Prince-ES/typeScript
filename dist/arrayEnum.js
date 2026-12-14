"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chaiFlavours = ["masala", "ginger"]; //can only have string type elements.
const chaiPrice = [10, 20];
const chaiRatings = [4.5, 5.0]; //both this and the above have same functionalities, just idfferent declarations. this oneis called generic array syntax.
const menu = [
    { name: "masala", price: 15 },
    { name: "cutting", price: 20 }
];
const test = { name: "ginger", price: 25 }; //this is an inline type annotation. we can also use type alias to make it more readable.
//read only array:-
const cities = ["Delhi", "jaipur"];
// cities.push("Pune");//would give error snce the aaray is just readonly.
const table = [[1, 2, 3], [4, 5, 6]]; //this is a 2D array. each element of the array is also an array. here the inner arrays are of type number[] and the outer array is of type number[][]. we can also use generic syntax like Array<Array<number>> which is same as number[][].
//tuples:-A tuple is an array with a fixed structure, where each position has a specific type.
let chaiType = ["masala", 20]; //this is a tuple. it can only have two elements as the type defines- first one is string and second one is number. if we try to add any other element or change the order, it'll give error. we can also use type alias to make it more readable.
let userInfo = ["chaicode", 133, true]; //this is a tuple with three elements- first one is string, second one is number and third one is boolean. we can also use type alias to make it more readable. curretnly its inline type definition.
let order = ["masala", 20, true];
order.push("extra"); //this will work since push method is available for tuples but if we try to access the element at index 3, it'll give error since the tuple has only three elements. we can also use type assertion to tell tsc that the tuple has more elements but it's not recommended since it defeats the purpose of tuples. tuples are arrays internally so it gets methods but typescript doesn't truly add the fourth element.
console.log(order); //this will give the extra element but if we write order[3] it'll give error.
let test2 = ["prince", 20];
console.log(test2);
test2 = ["rajat", 25];
console.log(test2);
//# sourceMappingURL=arrayEnum.js.map