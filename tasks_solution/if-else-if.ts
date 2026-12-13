let USERNAME: string = '';
let PASSWORD: string = '';
let RESULT_MESSAGE: string = '';

// Scenario 1: both fields are empty.
if (USERNAME === '' || PASSWORD === '') {
    RESULT_MESSAGE = 'Error: Both fields are required.';
} else if (USERNAME === 'demo-user' && PASSWORD === 'demo-pass') {
    RESULT_MESSAGE = 'Login successful. Redirecting...';
} else {
    RESULT_MESSAGE = 'Error: Invalid credentials.';
}
console.log(RESULT_MESSAGE);

// Scenario 2: valid training credentials.
USERNAME = 'demo-user';
PASSWORD = 'demo-pass';
if (USERNAME === '' || PASSWORD === '') {
    RESULT_MESSAGE = 'Error: Both fields are required.';
} else if (USERNAME === 'demo-user' && PASSWORD === 'demo-pass') {
    RESULT_MESSAGE = 'Login successful. Redirecting...';
} else {
    RESULT_MESSAGE = 'Error: Invalid credentials.';
}
console.log(RESULT_MESSAGE);

// Scenario 3: invalid password.
USERNAME = 'demo-user';
PASSWORD = 'wrong-pass';
if (USERNAME === '' || PASSWORD === '') {
    RESULT_MESSAGE = 'Error: Both fields are required.';
} else if (USERNAME === 'demo-user' && PASSWORD === 'demo-pass') {
    RESULT_MESSAGE = 'Login successful. Redirecting...';
} else {
    RESULT_MESSAGE = 'Error: Invalid credentials.';
}
console.log(RESULT_MESSAGE);
