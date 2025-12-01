// function loadMessage(){
//     console.log("Hello From JavaScript!");
// }
// loadMessage();

// function complex(): void{
//     let data = 10;
//     let name = "Abc"
//     let type ;

//     if (type == 'data') {
//         console.log(data);
        
//     }else{
//         console.log(name);
        
//     }
// }
// complex();

// function error(message: string): never {
//     throw new Error(message);
// }


// function printId(id : number | string){
//     console.log("Your id is : ", id);
// }
// printId(101);
// printId("abc");

// function people(x : string[] | string){
//     if (Array.isArray(x)) {
//         console.log("Hello, " + x.join(" and "));
//     }else{
//         console.log("welcome " + x);  
//     }
// }
// people(["john","alice"]);
// people("smith");

// function firstThree(x : number[] | string){
//     console.log( x.slice(1,4));
// }
// firstThree([1,2,3,4,5]);
// firstThree("abcdef");


// type Point = {
//     x: number;
//     y: number;
// }
// function printPoint(pt : Point){
//     console.log("x value is "+ pt.x );
//     console.log("y value is "+pt.y);
// }
// printPoint({x : 100 , y : 200});

// type A = {name : string};
// type B = {age : number};

// type Person = A & B ;

// let p : Person = {
//    name : "John",
//    age : 25,
// };

// console.log(p);

// type user = {
//     id : number,
//     name : string,
//     age : number
// }

// type UsersKey = keyof user;

// function getValue<T>(obj : T , key : keyof T) {
//     return obj[key];
// }

// const user = {id : 101 , name : "Abc"};

// console.log(getValue(user,"name"));
// console.log(getValue(user,"id"));


// function printVal(val : string | number){
//     if (typeof val === "string") {
//         console.log(val.toUpperCase());
//     }else{
//         console.log(val.toFixed(2));
//     }
// }

// printVal("Alice");
// printVal(10.0223);

// class Dog{
//     bark(){
//         console.log("Braking....");
//     }
// }
// class Cat {
//     meow(){
//         console.log("Meow....");
//     }
// }

// function makeSound(animal : Dog | Cat){
//     if (animal instanceof Dog) {
//         animal.bark();
//     }else{
//         animal.meow();
//     }
// }
// makeSound(new  Cat());


// type User = {name : string , email:string}
// type Admin = {name : string , role:string}

// function getInfo(person : User | Admin){
//     if ("role" in person) {
//         console.log("Admin : "+  person.role ) ;
//     }else{
//         console.log("User : " + person.name );
//     }
// }
// getInfo({name : "John" , email : "john@gmail.com"});
// getInfo({name : "Admin1" , role : "manager"});

// type Direction = "Up" | "Down";

// function make(dir : Direction){
//     if (dir === "Up") {
//         console.log("Going Up");
//     }else{
//         console.log("Going Down");
//     }
// }

// make("Up");
// make("Down");

// type Circle = {kind : "circle" , radius : 10};
// type Square = {kind : "square" , side : 20};

// type Shape = Circle | Square;

// function area(shape : Shape){
//     switch(shape.kind){
//         case "circle":
//             console.log( Math.PI * shape.radius * 2);
//             break;
//         case "square":
//             console.log( shape.side * shape.side);
//             break;
//     }
// }

// area({kind : "circle" , radius : 10});
// area({kind : "square" , side : 20});


// function print(msg? : string){
//     if (msg) {
//         console.log(msg.toUpperCase());
//     }else{
//         console.log("No massge");
//     }
// }

// print();


// function compare(a: number | string , b : number | string){
//     if (a === b) {
//         console.log("Both are same : " , a,b);
//     }else{
//         console.log("both are not same : ",a,b);
//     }
// }

// compare(10,10);
// compare("hi","hello");


// type User = {type : "user" , name : string};
// type Admin = {type : "admin" , name : string , level : number};

// function isAdmin(person : User | Admin): person is Admin{
//     return person.type === 'admin';
// };

// const people: (User | Admin)[] = [
//   { type: "user", name: "John" },
//   { type: "admin", name: "Alice", level: 1 },
//   { type: "admin", name: "smith", level: 1 },
// ];

// const  admins = people.filter(isAdmin);
// console.log(admins);


//Function

function add(a : number ,b : number = 3): number {
    return a+ b;
}

console.log(add(5));

function greet(name : string , msg? : string){
    console.log(msg? `${msg},${name}` : `Hello ${name}`);
}
greet("Prince","Good Moring");

function sum(...nums : number[]) {
    return nums.reduce((acc,n)=> acc + n , 0);
}

console.log(sum(10,20,30,40,));

function combine(a: number , b : number) : number ;
function combine(a: string , b :string) : string;
function combine(a : any , b :any){
    return a+ b;
}

console.log(combine(10,20));
console.log(combine("Hi ", "hello"));


function pair<A,B>(a : A,b : B){
    return {a,b};
}

const result = pair<string,number>("abc",25);
console.log(result);
