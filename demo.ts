// const  num : number =10;

// const a : string = "Abc";

// console.log(num);
// console.log(a);
// const age: number = 30;
// const pi: number = 3.14;
// const isDone : boolean =true;
// console.log(isDone,",",age,",",pi);

// const sym = Symbol("id");
// console.log(typeof sym);

// const arr : number[] = [10,20,30];
// console.log(arr);

// const nameArr : ReadonlyArray<string> = ["A","b","c"];
// // nameArr.push("d");
// console.log(nameArr);

const person : readonly[number , string,boolean] = [10,"ABC",true];
// person.push('Person2');

console.log(person);

// enum Color {
//     Red,Green,Blue
// }

// const c: Color = Color.Red;
// console.log(c);

// let randomValue :any = 10;
// randomValue = "asdf";
// // randomValue = true;
// console.log(randomValue);

// let values : any = 10;
// values ="stringgg";
// console.log(values);


// let value : unknown = '30';
// if (typeof value == "string") {
//     const sq = value + value;
//     console.log(sq);
// }



// const person : object ={
//     name : "Abc",
//     age : 22
// };
// console.log(person);

// let somevalue: unknown = '30';
// let strLength: number = (somevalue as any);
// console.log( strLength.toLocaleString());
// console.log(typeof somevalue);

// function greet(person : {name : "Alice",age : 25}){
//     return "Hello" + person.name;
// }
// greet(person);

interface Person{
    name : string;
    age : number;
}
const persons = {name : "Alice",age : 25};
function greet(person :Person) {
    console.log( "Hello " + person.name);
}
greet(persons);

// class Car {
//     make : string;
//     model :string;
//     year :number;

//     constructor(make:string,model:string,year:number){
//         this.make = make;
//         this.model = model;
//         this.year = year;
//     }

//     drive(){
//         console.log(`Driving my ${this.year} ${this.make} ${this.model}`);
//     };
// }

// const c = new Car("BMW","GL350",2014);
// c.drive();

interface Person{
    name : string,
    age:number
}

const user : Person ={
    name : "Alice",
    age : 24,
    // city : "New york"
} 


console.log(user.name,user.age);