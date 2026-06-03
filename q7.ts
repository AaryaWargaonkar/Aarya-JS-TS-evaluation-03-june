class Branch{
    branchname:String;
    branchCode:number;
    location:String;

    constructor(branchname:String,branchCode:number,location:String){
        this.branchname=branchname;
        this.branchCode=branchCode;
        this.location=location;
    }

    displayDetails():void{
        console.log(this.branchname+" "+this.branchCode+" "+this.location);
    }
}
const d=new Branch("Sdac",100,"Borivali");
d.displayDetails();