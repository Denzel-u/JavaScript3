function countPrimes(upperLimit) {

    let count = 0;

    for (let counter = 2; counter < upperLimit; counter++) {

        let isPrime = true;

        for (let divisor = 2; divisor < counter; divisor++) {

            if (counter % divisor === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime === true) {
            count++;
        }
    }

    return count;
}

console.log(countPrimes(10));
console.log(countPrimes(20));
