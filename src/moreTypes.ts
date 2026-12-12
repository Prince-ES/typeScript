
//type assertion failure:-
let response:any = '42';//any disables type checking ofr this variable. meaning we can assign it to a variable that doesn't has type string. below is the example.

let numericLength:number = response;//here tsc knows that response is a string but on using '.'(dot), we won't get method suggestions of string. this is assertion(confiden/claim that something is true) failure;

// numericLength = (response as string).length;//here we're required to do type assertion forcefully.therefore (response as string) now on using dot, we'll get the method suggestions.

console.log(typeof numericLength)//if we do typeof numericLength - it tells the type of value stored, not what's the type annotation of the variable. 

console.log(typeof response);//string;
response = 52;
console.log(typeof response);//number;

type book = {
    name:string,
}

let bookString = '{"name": "48 laws of power","op":"clan"}';
let bookObject = JSON.parse(bookString)as book;;//it'll store the object with name property but if we use bookObject and dot(bookobject.) we don't get property suggetions. to get that, we must tell tsc that its a type of book. like JSON.parse(bookString) as book; and now we'll get the property suggestion. here again we're doing forceful assertion. also as you can see type book as only one property but in the bookstring we added two properties. now if we do bookobject., we'll only get name property suggested since book type only has that. 
let simpleBookObject = {name: "Prince"};//if we use simplebookobject and dot, we'll already get property suggestions
console.log(typeof simpleBookObject.name)
console.log(typeof bookObject);
console.log(bookObject);


//diff between any and unkown:-

let value:any = 'op';
value = 32;
value = [1,3,5];
// value.toUpperCase();//this will not show the inline error (red underline) but will throw error since when we run.toUppercase is a method of string.

let newValue:unknown = 'op';
newValue = [1,3,5];
newValue = 32;
// newValue.toUpperCase();//this will show the red underline with since unkown can store anything but while using, we must specify the type;
if(typeof newValue === 'string'){
    newValue.toUpperCase();//now this will work.
}
(newValue as string).toUpperCase();//this will also work since we're forcefully asserting that newValue is a string. but if we do newValue = 32; and then do (newValue as string).toUpperCase(); it'll throw error since 32 is not a string. therefore we must check the type before using it.//update- this won't work because we're just asserting, not doing type conversion and assertion is supposed to be true. the value stored in newValue is a number so this assertion is false. we still get the suggestions as string but the methods just won't work. to use string method, we must do type conversion like String(newValue)

//never -type annotation:-

type Role = "admin" | "user";

function roleBasedRedirection(role:Role):void{
    if(role === "admin"){
        console.log( "redirecting to admin panel");
        return;
    }
    if(role === "user"){
        console.log("redirecting to user panel");
        return;
    }
    console.log(role);//here the type of role is :never. means this condition is not possible. if we try to pass any other string than type Role, it'll show and throw error saaying "lol" is not assignable to a parameter type: Role. 
    return;
}

// roleBasedRedirection("lol");

console.log ( String(32).length);

function neverReturn():never{//this function never returns anything. it either throws an error or goes into infinite loop. if we try to return something, it'll throw error saying type 'string' is not assignable to type 'never'.
    throw new Error("this function never returns");
}