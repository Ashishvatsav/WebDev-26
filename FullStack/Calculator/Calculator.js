const sum = (...args) => {
    let total = 0;
    for (let value of args) {
        total += value;
    }
    console.log(total);
}

const product = (...args) => {
    let total = 1;
    for (let value of args) {
        total *= value;
    }
    console.log(total);
}

sum(2,3,4,5);
product(2,3,4,5);