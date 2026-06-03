class Account{
    interestRate:number;
    balance:number;
    constructor(interestRate:number,balance:number){
        this.interestRate=interestRate;
        this.balance=balance;
    }
    calculateBalance():void{
        console.log(this.balance+this.interestRate);
    }

}
class Customer{
    name:string;
    age:number;
    constructor(name:string,age:number){
        this.name=name;
        this.age=age;
    }
    customerDetails():void{
        console.log(this.name,this.age);
    }
}

const a=new Account(2,25000);
a.calculateBalance();
const b=new Customer("Steve",30);
b.customerDetails();

//command to compile ts= tsc q2.js
// run js = node q2.js