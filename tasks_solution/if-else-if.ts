let USERNAME: string = "";
let PASSWORD: string = "anything";
let RESULT_MESSAGE: string = "";

// Scenario 1: missing required field
if (USERNAME === "" || PASSWORD === "") {
    RESULT_MESSAGE = "Error: Both fields are required.";
} else if (USERNAME === "demo-user" && PASSWORD === "demo-pass") {
    RESULT_MESSAGE = "Login successful. Redirecting...";
} else {
    RESULT_MESSAGE = "Error: Invalid credentials.";
}
console.log(`Scenario 1: ${RESULT_MESSAGE}`);

// Scenario 2: valid training credentials
USERNAME = "demo-user";
PASSWORD = "demo-pass";
if (USERNAME === "" || PASSWORD === "") {
    RESULT_MESSAGE = "Error: Both fields are required.";
} else if (USERNAME === "demo-user" && PASSWORD === "demo-pass") {
    RESULT_MESSAGE = "Login successful. Redirecting...";
} else {
    RESULT_MESSAGE = "Error: Invalid credentials.";
}
console.log(`Scenario 2: ${RESULT_MESSAGE}`);

// Scenario 3: invalid credentials
USERNAME = "demo-user";
PASSWORD = "wrong-pass";
if (USERNAME === "" || PASSWORD === "") {
    RESULT_MESSAGE = "Error: Both fields are required.";
} else if (USERNAME === "demo-user" && PASSWORD === "demo-pass") {
    RESULT_MESSAGE = "Login successful. Redirecting...";
} else {
    RESULT_MESSAGE = "Error: Invalid credentials.";
}
console.log(`Scenario 3: ${RESULT_MESSAGE}`);