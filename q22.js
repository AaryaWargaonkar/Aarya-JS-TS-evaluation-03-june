const balances = [40000, 75000, 22000, 9000];
const increaseBalance = function(balances) {
    const b = balances.map(map => map + 1000);
    return b;
};
console.log(increaseBalance(balances));
