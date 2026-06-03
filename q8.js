var CustomerSupport = /** @class */ (function () {
    function CustomerSupport(empname, employeeid, department, experience) {
        this.empname = empname;
        this.employeeid = employeeid;
        this.department = department;
        this.experience = experience;
    }
    CustomerSupport.prototype.displayDetailss = function () {
        console.log(this.empname + " " + this.employeeid + " " + this.department + " " + this.experience);
    };
    return CustomerSupport;
}());
var r = new CustomerSupport("Tom", 100, "HR", "4years");
r.displayDetailss();
