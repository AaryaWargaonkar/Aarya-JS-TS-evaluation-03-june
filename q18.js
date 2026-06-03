function Balance(success) {
  try {
    if (!success) throw "insufficient balance";
    console.log("sufficient balance");
  } catch (err) {
    console.log(err);
  }
  finally{
    console.log("Transcation settings updated");
  }
}

Balance(true);
Balance(false);
