"use strict";
// function fruits<T>( name: T) : T{
//     return name;
// }
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
// const fr1 = fruits("Apple");
// console.log(fr1);
// const fr2 = fruits(100);
// const fr3 = fruits(true);
// const fr4 = fruits(10.05);
// console.log(fr2,fr3,fr4);
// function Users<Type>(user : Type[]) : Type[]{
//     console.log(user.length);
//     return user;
// }
// const userData = Users(["A","B",10,true]);
// console.log(userData);
// class GenericNumber<NumType>{
//     zeroValue : NumType;
//     constructor(zeroValue:NumType){
//         this.zeroValue = zeroValue;
//     }
//     add : ((x: NumType, y: NumType) => NumType) | undefined ;
// }
// const genericNumber = new  GenericNumber<number>(1);
// // genericNumber.zeroValue = 2;
// genericNumber.add = function(x,y){
//     return x + y;
// }
// console.log(genericNumber.zeroValue);
// console.log(genericNumber.add(3,2));
// generic type 
// type Box <T> =  {
//     value : T;
// }
// const  numBox : Box<number> = {value : 10};
// console.log(numBox);
// const strBox : Box<string>  = {value : "ABcd"};
// console.log(strBox);
// // generic interface
// interface response<T>{
//     data: T;
//     status : number;
// }
// const r1 : response<number> = {data : 1234 , status : 200};
// console.log(r1);
// const r2 : response<string> = {data : "Success" , status : 200};
// console.log(r2);
// // function type
// type IdentityFn<T> = (value : T) => T;
// const myfn : IdentityFn<string> = (v)=> v.toUpperCase();
// console.log(myfn("Prince"));
// class MyClass<T> {
//     item : T;
//     constructor(item : T){
//         this.item = item;
//     }
// }
// const myClass1 = new MyClass("Abc");
// console.log(myClass1.item);
// const myClass2 = new MyClass(123);
// console.log(myClass2.item);
// Generic Constrains
// function getLength<T extends {length : number}> (value : T){
//     return value.length;
// }
// console.log(getLength("Hello"));
// console.log(getLength([1,2,3,4,5,6]));
// interface Person {
//     name : string;
//     age : number;
// }
// function printPerson<T extends Person >(obj : T){
//     console.log(obj.name);
//     console.log(obj.age);
// }
// printPerson({name : "Alice",age:24});
// // decorators
// function first(){
//     console.log("first(): Factory");
//     return function(name:any){
//         console.log("first(): Called");
//     }
// }
// function second(){
//     console.log("second(): Factory");
//     return function(name :any){
//         console.log("Second(): called");
//     }
// }
// class Class1{
// @first()
// @second()
//     method(){}
// }
function classLogger(constructor) {
    console.log(constructor.name);
}
function getKeyDetails(target, key) {
    console.log(key);
}
let CustomMaths = class CustomMaths {
    value1;
    value2;
    constructor(value1, value2) {
        this.value1 = value1;
        this.value2 = value2;
    }
};
__decorate([
    getKeyDetails,
    __metadata("design:type", Number)
], CustomMaths.prototype, "value1", void 0);
CustomMaths = __decorate([
    classLogger,
    __metadata("design:paramtypes", [Number, Number])
], CustomMaths);
const cm = new CustomMaths(1, 2);
console.log(cm);
//# sourceMappingURL=generic.js.map