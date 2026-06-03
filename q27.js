const transactionStatus = new Promise(res => {
    res({Status:"Successful", balance:5000})
})

transactionStatus.then(x => {
    console.log(x)
})
