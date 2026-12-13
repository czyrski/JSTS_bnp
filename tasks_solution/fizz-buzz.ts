const START_NUMBER: number = 1;
const END_NUMBER: number = 100;
const results: string[] = [];

for (let number = START_NUMBER; number <= END_NUMBER; number++) {
    if (number % 3 === 0 && number % 5 === 0) {
        results.push('FizzBuzz');
    } else if (number % 3 === 0) {
        results.push('Fizz');
    } else if (number % 5 === 0) {
        results.push('Buzz');
    } else {
        results.push(number.toString());
    }
}

for (const result of results) {
    console.log(result);
}

const fizzBuzzCount: number = results.filter((result: string) => result === 'FizzBuzz').length;
console.log(`FizzBuzz count: ${fizzBuzzCount}`);
