//Generics in TypeScript allow you to write reusable code that works with different data types while maintaining type safety.
//kind of templates.

function wrapInArray <T>(item:T): T[]{//instead of hardcoding the parameter, we just made it dynamic. now we can define T while calling the the funtion and our parameter will get that type with return type being array of that type.
    return [item];
}

wrapInArray<number>(10);
wrapInArray<string>('h');

function pair <A,B>(a: A,b:B):[A,B]{
    return [a,b];//b,a won't work.
}

pair("masala", "test")//here we're not defining type means type inference is working.

interface box<T,B,R>{// this allowing us to create objects of diff data types that have same properties while type of property id defined at the time of data creation.
    content:T,
}

const test: box<string,number, boolean> = {//we don't need to use all types to make it work.
    content: "Prince"
}