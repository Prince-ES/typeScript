"use strict";
// type alisases
Object.defineProperty(exports, "__esModule", { value: true });
function makeChai(order) {
    console.log(order);
}
function serveChai(order) {
    console.log(order);
}
class MasalaChai {
    water = 1;
    milk = 4;
}
class Chai {
    size = "small";
}
const tea = {
    teaLeaves: 2,
    masala: 3,
};
function orderChai(t) {
    console.log(t);
}
let cfg = {
    appname: "lol",
    version: 1.0,
};
// cfg.appname = "op";//now we'll get warning that appname is readonly and can't be modified.
//# sourceMappingURL=interfaces.js.map