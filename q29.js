function calculateCharge(charge = 0,...price) {
  let total = price.reduce((sum, charge) => sum + price, 0);
  total = total - total * charge;
  return total;
}

console.log(calculateCharge(undefined, 100, 200, 300));
