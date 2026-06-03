//map
const balances = [40000, 75000, 22000, 9000];
const increaseBalance = function(balances) {
    const b = balances.map(map => map + 1000);
    return b;
};
console.log(increaseBalance(balances));


//filter
const accounts = [2000,3000,55000,10000];
function findHighValueAccounts(accounts) {
    return accounts.filter(accounts => accounts >= 10000);
}
console.log(findHighValueAccounts(accounts));

//reduce
const total=[1000,2000,3000,4000];
function totalbalances(total){
const totalbalances= total.reduce((sum,total)=>{
    return sum=sum+total;
    
})
}
console.log(totalbalances(total));

