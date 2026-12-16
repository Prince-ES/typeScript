import axios, { type AxiosResponse} from 'axios'; //AxiosResponse' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
// import type {AxiosResponse} from 'axios';//this is the actual type-only import syntax.

interface Todo {
    userId:number,
    id:number,
}

async function fetchData (){
    try{
        const response:AxiosResponse<Todo> = await axios.get('https://jsonplaceholder.typicode.com/posts/1');//how this generic type is working? axios responds with an object like this: AxiosResponse is a generic type where we send the type and it works internally something like this: interface AxiosResponse<T = any> {
                                                                    //     data: T;
                                                                    //     status: number;
                                                                    //     statusText: string;
                                                                    //     headers: any;
                                                                    //     config: any;
                                                                    //     request?: any;
                                                                    // }
        //now T will be replaced by todo data type and data will acquire all the properties but only properties that are defined in todo can be accessed.
        //only the properties that we've in todo can be accessed. if response object comes with properties that this Todo doesn't define, they won't be accessible.
        console.log(response.data);
        return response.data;//axios responses with a response object where we've many properties like config, data, status, header and many more. 
    }catch(error){
        if(error instanceof Error){
            console.log(error.message);//the error is of type unkown beacuse of the typescript setting "useUnknownInCatchVariables": true, why unkown? because js allows us to throw any type of value like throw 404, throw "something went wrong" etc. therefore ts cannot guarantee error has message property,thats why we need to narrow down type here like we've done or assert it to a specific type.
        }
        throw error;
    }
}

const data = await fetchData();
