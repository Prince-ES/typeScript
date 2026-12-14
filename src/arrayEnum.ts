const chaiFlavours :string[] = ["masala", "ginger"];//can only have string type elements.
const chaiPrice :number[] = [10, 20];
const chaiRatings: Array<number> = [4.5, 5.0];//both this and the above have same functionalities, just idfferent declarations. this oneis called generic array syntax.

type chai={
    name:string;
    price:number;
}

const menu:chai[] = [
    {name:"masala", price:15},
    {name:"cutting",price:20}
]

const test:{name:string;
    price:number;} = {name:"ginger", price:25};//this is an inline type annotation. we can also use type alias to make it more readable.

//read only array:-

const cities:readonly string[] = ["Delhi", "jaipur"]

// cities.push("Pune");//would give error snce the aaray is just readonly.

const table:number [][] = [[1,2,3],[4,5,6]];//this is a 2D array. each element of the array is also an array. here the inner arrays are of type number[] and the outer array is of type number[][]. we can also use generic syntax like Array<Array<number>> which is same as number[][].

//tuples:-A tuple is an array with a fixed structure, where each position has a specific type.

let chaiType: [string, number] = ["masala", 20];//this is a tuple. it can only have two elements as the type defines- first one is string and second one is number. if we try to add any other element or change the order, it'll give error. we can also use type alias to make it more readable.

let userInfo: [string, number, boolean?] = ["chaicode", 133, true];//this is a tuple with three elements- first one is string, second one is number and third one is boolean. we can also use type alias to make it more readable. curretnly its inline type definition.

type chaiOrder = [string, number, boolean?];//this is a tuple type alias. 
let order: chaiOrder = ["masala", 20, true];
order.push("extra");//this will work since push method is available for tuples but if we try to access the element at index 3, it'll give error since the tuple has only three elements. we can also use type assertion to tell tsc that the tuple has more elements but it's not recommended since it defeats the purpose of tuples. tuples are arrays internally so it gets methods but typescript doesn't truly add the fourth element.
console.log(order);//this will give the extra element but if we write order[3] it'll give error.

let test2 :readonly[string, number] =["prince",20];

console.log(test2);

test2 = ["rajat",25];//this will work because its re-assignment. if we would've done test2[0] = "rajat", then it would've given error. if we wanna disable even assignment, we can use const to define test2.
console.log(test2);

//named tuple:-
const chaiItems: [name:string, price: number] = ["masala",25];//namded tupel are just object property names. they're just for better readability.
// console.log(chaiItems.name);//this won't work.

//enums:-in TypeScript are a way to define a set of named constants. They make code more readable and restrict values to a predefined set of options.

enum CupSize {//the standard naming convention is to use capital letters.
    SMALL,
    MEDIUM,
    LARGE
}

const size = CupSize.LARGE;
// console.log(CupSize.LARGE = "lol");//won't work since the elements are just readonly.

enum status {
    pending = 100,//either we define all the values otherwise the next elements get forward values. what'll the other items get if first is string? see below example
    served,//101
    cancelled,//102
}

// enum example {//here it just gives error saying enum members must be initialized.
//     pending = "yes",
//     served,
//     cancelled
// }

//usually we prefer enums to have all elements of same type but we can see hetrogenous enums like:-
enum randomEnum {
    ID = 23,
    NAME = "prince"
}

const enum sugars {
    LOW = 1,
    MEDIUM = 2,
    HIGH = 3
}

const s = sugars.HIGH;

let t:[string, number] = ["chai", 20];


