
// Tablica przechowująca tylko ciągi znaków (string)
const userRoles: string[] = ["Admin", "Tester", "User"];
// Tablica przechowująca tylko liczby (number)
let pageLoadTimes: Array<number> = [1200, 850, 1500]; 


// Błąd - próba dodania elementu złego typu zostanie wychwycona
// userRoles.push(123); // TypeScript Error: Argument of type 'number' is not assignable to parameter of type 'string'.

console.log(userRoles[0]);  // "Admin"
userRoles.push("Guest");    // userRoles = ["Admin", "Tester", "User", "Guest"]
console.log(userRoles.length);  // 4

//// TUPLES
// Krotka - lista przechowująca tylko dwie wartości - string i number
type TestResultTuple = [string, number];
// typy i długość muszą się zgadzać
const lastResult: TestResultTuple = ["Login Test", 200]; 

// const badResult: TestResultTuple = [200, "Login Test"]; // TypeScript Error: Type mismatch

//// Objects
// Obiekt zawierający dane użytkownika
const testUser = {
    username: "testuser1",
    isActive: true,
    email: "test@example.com"
};

// Accessing properties
console.log(testUser.username);    // testuser1
console.log(testUser["isActive"]); // true

