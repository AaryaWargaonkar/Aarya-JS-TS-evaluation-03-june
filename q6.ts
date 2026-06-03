function getAccount<T>(info:T):T{
    return info;
}
console.log(getAccount<number>(10));
console.log(getAccount<String>("Tom"));