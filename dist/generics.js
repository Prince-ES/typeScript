//Generics in TypeScript allow you to write reusable code that works with different data types while maintaining type safety.
//kind of templates.
function wrapInArray(item) {
    return [item];
}
wrapInArray(10);
wrapInArray('h');
function pair(a, b) {
    return [a, b]; //b,a won't work.
}
pair("masala", "test"); //here we're not defining type means type inference is working.
const test = {
    content: "Prince"
};
export {};
//# sourceMappingURL=generics.js.map