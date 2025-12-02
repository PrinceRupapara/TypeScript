"use strict";
// function Looger(target :  Function){
//     console.log("Class Decorate : " , target.name);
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
// @Looger
// class Person{}
// function AddCreatedTime<T extends {new (...args:any[]) : {} }> (constructer : T){
//     return class extends constructer{
//         createdAt = new Date();
//     };
// }
// @AddCreatedTime
// class Product{}
// const p = new Product();
// console.log(p);
function Log(target, key, descriptor) {
    const original = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`Calling ${key} with`, args);
        return original.apply(this, args);
    };
}
class MathOps {
    add(a, b) {
        return a + b;
    }
}
__decorate([
    Log,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], MathOps.prototype, "add", null);
const m = new MathOps();
console.log(m.add(10, 20));
//# sourceMappingURL=decorators.js.map