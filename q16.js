function Balance(success) {
  try {
    if (!success) throw "insufficient balance";
    console.log("sufficient balance");
  } catch (err) {
    console.log(err);
  }
}

Balance(true);
Balance(false);
