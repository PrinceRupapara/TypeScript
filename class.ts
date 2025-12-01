class Animal{
    name : string;
    constructor(name : string){
        this.name = name;
    }

    makeSound(){
        console.log(`${this.name} is makeing sound`);
    }
}
const a = new Animal('Cat');
a.makeSound();

class Student{
    constructor(public name : string, public age : number){
    
    }
}
const c = new Student('Alice',25);
console.log(c.name);


class A {
    private secret = "Hidden";
    

    reveal(){
        console.log(this.secret);
    }
}
const x = new A();
x.reveal();
