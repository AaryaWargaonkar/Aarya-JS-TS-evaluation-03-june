const balance = [3000,4000,5000,6000];
function findTopCustomer(balance) {
    const highest = balance.reduce((max, current) => {
        if (current > max) {
            return current;
        } else {
            return max;
        }
    });
       return highest;
}
console.log("top customer:", findTopCustomer(balance));
