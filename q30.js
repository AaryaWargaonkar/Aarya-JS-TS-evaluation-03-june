function calculateTotal( ...prices) {
  let total = prices.reduce((sum, prices) => sum + prices, 0);
  total = total + sum;
  return total;
}

console.log(calculateTotal(0.1, 100, 200, 300));
