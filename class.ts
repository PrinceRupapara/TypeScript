// class Animal{
//     name : string;
//     constructor(name : string){
//         this.name = name;
//     }

//     makeSound(){
//         console.log(`${this.name} is makeing sound`);
//     }
// }
// const a = new Animal('Cat');
// a.makeSound();

// class Student{
//     constructor(public name : string, public age : number){
    
//     }
// }
// const c = new Student('Alice',25);
// console.log(c.name);


// class A {
//     private secret = "Hidden";
//     protected protect = "this is protected";
//     readonly read = "this os readonly";

//     reveal(){
//         console.log(this.secret);
//         console.log(this.protect);
//         console.log(this.read);
//     }
// }
// const x = new A();
// x.reveal();


// interface Pingable{
//     ping() : void;
// }

// class Sonar implements Pingable{
//     ping() {
//         console.log("Ping...")
//     }
// }

// class Ball implements Pingable{
//     ping(){
//         console.log("Pong!");
//     }
// }

// const b = new Ball();
// b.ping();


// class Animal{
//     move(){
//         console.log("Moving...");
//     }
// }

// class Dog extends Animal{
//     woof(times : number){
//         for (let i = 0; i < times; i++) {
//             console.log("Woof!");
//         }
//     }
// }

// const dg = new Dog();
// dg.move();
// dg.woof(4);

// class Base{
//     greet(){
//         console.log("Hello World!");
//     }
// }

// class Derived extends Base{
//     greet(name? : string){
//         if (name === undefined) {
//             super.greet();
//         }else{
//             console.log(`Hello ${name.toUpperCase()}`);
//         }
//     }
// }
// const d = new Derived();
// d.greet();
// d.greet("John");

// Encapsulation
class BankAccount{
    private accountNumber : string;
    private balance : number;

    constructor(accountNumber : string , balance : number){
        this.accountNumber = accountNumber;
        this.balance = balance;
    }

    public getAccountNumber(){
        return this.accountNumber;
    }

    public getBalance(){
        return this.balance;
    }

    public getDeposite(amount : number){
        this.balance += amount;
        console.log(`Deposited ${amount}. New Balance : ${this.balance} `);
    }

    public withdraw(amount : number){
        if (this.balance >= amount) {
            this.balance -= amount;
            console.log(`WithDrawn : ${amount}. New Balance : ${this.balance}`);
        }else{
            console.log("Insufficient Balance");
        }
    }
}

const account = new BankAccount("12345689" , 1000);
account.getDeposite(2000);
account.withdraw(500);
account.withdraw(3000);

enum Color {
    Red = "Red",
    Green = "Green",
    Blue = "Blue"
}

let c : Color = Color.Red;
c = Color.Green;
console.log(c);