function transaction(success){
    if(!success) throw "transaction failed";
    console.log("transaction Successful");
}
try{
    transaction(true);
}
catch(err){
    console.log(err);
}