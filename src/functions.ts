function makeChai (type:string, cups:number){
    console.log(`Making ${cups} cups of ${type}`);
}

makeChai("masalaChai",2);

function getChaiPrice():number{//return type number. something of type number must be returned.
    return 23;
}

function makeOrder (order:string){//curretnly the return type is like any- we can return null or order (string) or any type but if it had return type- we would get error because there's a case where order can make function return null.
    if(!order){
        return null;
    }
    return order;
}

function logChai():void{
    console.log("logging chai");
}

function orderChai(type?: string){//there could be no arguement but if exists, the type must be string.

}

function orderchaiNew(type: string = "masala"){//this is the default value, if no parameter reeived, this'll be used. optional or default parameters are conventionally written in the end of parameters when there are multiple parameters.

}

function createChai(order:{ 
    type:string,
    sugar:number,
    size:"small" | "large",
}){
    
}