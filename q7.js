var Branch = /** @class */ (function () {
    function Branch(branchname, branchCode, location) {
        this.branchname = branchname;
        this.branchCode = branchCode;
        this.location = location;
    }
    Branch.prototype.displayDetails = function () {
        console.log(this.branchname + " " + this.branchCode + " " + this.location);
    };
    return Branch;
}());
var d = new Branch("Sdac", 100, "Borivali");
d.displayDetails();
