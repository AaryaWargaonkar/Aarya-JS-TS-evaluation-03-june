function fetchAccounts() {
  return new Promise(res => res(["Sam", "Steve"]));
}

async function showdetails() {
  let accounts = await fetchAccounts();
  console.log(accounts);
}

showdetails();
