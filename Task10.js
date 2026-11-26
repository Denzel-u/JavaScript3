
function ishappy(number) {
    let sum = 0;

    while (number > 0) {
        let digit = number % 10;
        sum = sum + digit * digit;
        number = Math.floor(number / 10);
    }

    return sum;
}
