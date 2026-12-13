function calculateDifference(actualValue: number, expectedValue: number): number {
    return actualValue - expectedValue;
}

const checkIfNegative = (result: number): boolean => result < 0;

const ACTUAL_VALUE: number = 15;
const EXPECTED_VALUE: number = 10;

const difference: number = calculateDifference(ACTUAL_VALUE, EXPECTED_VALUE);
const isNegative: boolean = checkIfNegative(difference);

if (isNegative) {
    console.log('FAIL: available balance is below the minimum.');
} else {
    console.log('PASS: available balance meets the minimum.');
}
