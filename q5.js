var Teller = /** @class */ (function () {
    function Teller() {
    }
    Teller.prototype.processTransaction = function () {
        console.log("Tranaction Successfull");
    };
    return Teller;
}());
var t = new Teller();
t.processTransaction();
