function hammingWeight(number) {

    let count = 0;

    while (number > 0) {

        if (number % 2 === 1) {
            count++;
        }

        number = Math.floor(number / 2);
    }

    return count;
}

console.log(hammingWeight(11));
console.log(hammingWeight(7));
console.log(hammingWeight(8));
