interface TransactionService{
    
     processTransaction():void;

}
class Teller implements TransactionService{
    processTransaction(): void {
        console.log("Tranaction Successfull");
    }
}
const t=new Teller();
t.processTransaction();