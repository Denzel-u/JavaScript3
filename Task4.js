function mySqrt(number) {

    if (number < 0) {
        return "Invalid number";
    }

    let result = 0;

    while ((result + 1) * (result + 1) <= number) {
        result++;
    }

    return result;
}

console.log(mySqrt(8));
console.log(mySqrt(16));
console.log(mySqrt(25));
console.log(mySqrt(30));
