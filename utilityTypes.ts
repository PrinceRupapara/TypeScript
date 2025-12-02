// Partial
// interface User{
//     id : number;
//     name : string;
//     age : number;
//     description : string;
// }

// const u : Partial<User> = { name : "Alice" , age : 23};
// console.log(u);

//Required
// const u1 : Required<User> = {id : 101 ,name: "Prince" , age: 24 , description : "description 1"};
// console.log(u1);

// readonly
// const u2 : Readonly<User> = {id: 1 ,name : "Abc" , age : 20 , description : "description 2"};
// u2.name = "qwe";
// console.log(u2);

//pick
// type UserInfo = Pick<User ,"id" | "name" | "description">
// const u3 : UserInfo = {
//     id : 111,
//     name : "John",
//     description : "description 3"
// }
// console.log(u3);

//omit
// type UserInfo = Omit<User , "description">;
// const u4 : UserInfo = {
//     id : 110,
//     name : "Prince",
//     age : 24,
// }
// console.log(u4);

// Records

// type CatName = "miffy" | "boris" | "mordred";

// interface CatInfo{
//     age : number;
//     breed : string;
// }

// const c : Record<CatName , CatInfo> = {
//     miffy : {age : 1 , breed : "Persian"},
//     boris : {age : 2 , breed : "Maine Coon"},
//     mordred : {age : 3 , breed : "British Shorthair"}
// }
// console.log(c.miffy);
// console.log(c.boris);
// console.log(c.mordred);


// Exclude - Extract
// type Shape =
//   | { kind: "circle"; radius: number }
//   | { kind: "square"; x: number }
//   | { kind: "triangle"; x: number; y: number };

// type t1 = Exclude<Shape , {kind : "circle"}>;

// type t2 = Extract<Shape , {kind : "circle"} | {kind : "square"}>;

// //NonNullable
// type t3 = NonNullable<string | null | undefined>;

// ReturnType
// function greet(){
//     return {msg : "Hello"};
//     // console.log("Hello");
// }
// type t4 = ReturnType<typeof greet>;

// Parameter Type

// function sum(a : number,b : number){
//     return a + b;
// }
// const t5 : Parameters<typeof sum>;

//InstanceType
// class Person{
//     name = "John";
// }
// type P = InstanceType<typeof Person>;

// const p : P = new Person();
// console.log(p.name);

// Mapped type
type User = {
    id: number,
    name : string,
}

type ReadonlyUser ={
    readonly [k in keyof User] : User[k];
}
const u : ReadonlyUser = {id : 1 , name : "john"};
console.log(u);

