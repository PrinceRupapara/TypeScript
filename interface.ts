// interface Person  {
//     name : string,
//     age : number
// }

// function greet(person : Person){
//     console.log("Hello " + person.name);
// }
// greet({name : "John", age : 23});


interface A {
    x : number,
}
interface B extends A {
    y : number
}


const obj : B = {x:1 , y : 2 }; 
console.log(obj);

type Aa = {x : number}
type Ba = Aa & {y : number}

const ob : Ba = {x:3,y:4} 
console.log(ob);

interface Person{
    name : string,
}

class User implements Person{
    name = "Prince"
}

const u = new User();
console.log(u);