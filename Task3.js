function climbStairs(totalSteps) {

    if (totalSteps <= 0) {
        return 0;
    }

    if (totalSteps === 1) {
        return 1;
    }

    let first = 1;
    let second = 2;
    let result = 0;

    for (let counter = 3; counter <= totalSteps; counter++) {

        result = first + second;

        first = second;
        second = result;
    }

    return second;
}

console.log(climbStairs(5));
console.log(climbStairs(4));
console.log(climbStairs(3));
