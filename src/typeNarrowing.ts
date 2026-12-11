//type narrowing
function getChar(kind: string | number){
    if(typeof kind === 'string' ){
        return `making ${kind} chai`;//here we;ve narrowed down the type
    }
    return `chai order ${kind}`;//if this reaches its a number- hence type narrowing;
}

function serveChat (msg? : string ){
    if(msg){
        return 'serving chai';
    }
    return `serving ${msg}`;
}

function orderChat (size: 'small' | 'medium' | 'large' | number){
    if (size === 'small'){
        return 'small cutting chai';
    }
    if(size === 'medium' || size === 'large'){
        return 'make extra chai';
    }
    return `order #${size}`;
}

class kulhadChai{
    serve(){
        return "serving kulhad chai";
    }
}

class cuttingChai{
    serve(){
        return "serving cutting chai";
    }
}

function serve (chai : kulhadChai | cuttingChai){
    if(chai instanceof kulhadChai){
        chai.serve();//here we definitely know its servnig kulhad chai;
    }
    if(chai instanceof cuttingChai){
        chai.serve()//here its serving cutting chai
    }
}

//Creating own types:-

type chaiOrder = {//if something is this type- it'll have these values.(type and sugar)
    type: string,
    sugar: number
}

//this is a custom type guard
function isChaiOrder(obj: any) : obj is chaiOrder{
    return (
        typeof obj === 'object' && 
        obj != null &&
        typeof obj.type === 'string' &&
        typeof obj.sugar === 'number' 
    )//if this returns true - means the obj we received in arguement is chaiOrder.
}
//using it
function serveOrder (item : chaiOrder | string ){
    if(isChaiOrder(item)){
        return `serving ${item.type} and ${item.sugar}`;//if reaches here, the item is def chaiorder and has tehse values
    }
    return `serving ${item}`;
}
