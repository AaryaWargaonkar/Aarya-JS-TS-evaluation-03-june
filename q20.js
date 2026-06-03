function transaction(amount){
    if(amount>100000) throw "transaction limit exceeded";
    console.log("transaction Successful");
}
try{
    transaction(100001);
}
catch(err){
    console.log(err);
}