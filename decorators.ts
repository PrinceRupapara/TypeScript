// function Looger(target :  Function){
//     console.log("Class Decorate : " , target.name);
// }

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


function Log(target: any, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  
  descriptor.value = function (...args: any[]) {
    console.log(`Calling ${key} with`, args);
    return original.apply(this, args);
  };
}

class MathOps {
  @Log
  add(a: number, b: number) {
    return a + b;
  }
}

const m = new MathOps();
console.log(m.add(10, 20));

