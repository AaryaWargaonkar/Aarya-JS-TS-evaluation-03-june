abstract class BankAccount{
    abstract getRole():void
    abstract getSalary():void
}
class Company extends BankAccount{
    getRole(): void {
        console.log("Employee")
    }
    getSalary():void{
        console.log("salary:25000")
    }
}
const c=new Company()
c.getRole()
c.getSalary()