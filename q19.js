class InvalidAccount extends Error {
  name = "InvalidAccount";
}

function applynumber(number) {
  if (number !== 101) throw new InvalidAccount("Invalid account");
  console.log("valid");
}

try {
  applynumber("101");
} catch (e) {
  console.log(`${e.name}: ${e.message}`);
}
