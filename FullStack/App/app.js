import pkg from '../Calculator/Calculator.js';
const { sum, product, person } = pkg;

const isCompleted = true;

const myPromise = new Promise((resolve, reject) => {
    console.log('Food is being prepared..');

    setTimeout(() => {
        console.log('food is delivered');

        if (isCompleted) {
            resolve('The task is completed');
        } else {
            reject('The task is failed');
        }

    }, 1000);
});

myPromise.then((message) => {
    console.log(message);
});

myPromise.catch((message) => {
    console.log(message);
});