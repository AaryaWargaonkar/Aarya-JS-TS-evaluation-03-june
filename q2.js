var Account = /** @class */ (function () {
    function Account(interestRate, balance) {
        this.interestRate = interestRate;
        this.balance = balance;
    }
    Account.prototype.calculateBalance = function () {
        console.log(this.balance + this.interestRate);
    };
    return Account;
}());
var Customer = /** @class */ (function () {
    function Customer(name, age) {
        this.name = name;
        this.age = age;
    }
    Customer.prototype.customerDetails = function () {
        console.log(this.name, this.age);
    };
    return Customer;
}());
var a = new Account(2, 25000);
a.calculateBalance();
var b = new Customer("Steve", 30);
b.customerDetails();
