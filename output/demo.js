"use strict";
// const  num : number =10;
Object.defineProperty(exports, "__esModule", { value: true });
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
const person = [10, "ABC", true];
// person.push('Person2');
console.log(person);
const persons = { name: "Alice", age: 25 };
function greet(person) {
    console.log("Hello " + person.name);
}
greet(persons);
const user = {
    name: "Alice",
    age: 24,
    // city : "New york"
};
console.log(user.name, user.age);
//# sourceMappingURL=demo.js.map