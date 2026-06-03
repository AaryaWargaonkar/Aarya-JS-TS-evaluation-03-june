class CustomerSupport{
    empname:String;
    employeeid:number;
    department:String;
    experience:String;

    constructor(empname:String,employeeid:number,department:String,experience:String){
        this.empname=empname;
        this.employeeid=employeeid;
        this.department=department;
        this.experience=experience;
    }

    displayDetailss():void{
        console.log(this.empname+" "+this.employeeid+" "+this.department+" "+this.experience);
    }
}
const r=new CustomerSupport("Tom",100,"HR","4years");
r.displayDetailss();