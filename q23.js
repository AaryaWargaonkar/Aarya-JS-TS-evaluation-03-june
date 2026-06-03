const accounts = [2000,3000,55000,10000];
function findHighValueAccounts(accounts) {
    return accounts.filter(accounts => accounts >= 10000);
}
console.log(findHighValueAccounts(accounts));
