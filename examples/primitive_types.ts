let a: number = 10;
let b = a; // kopia wartości, nie referencji

a = 20;
console.log(b); // 10

let text = "Hello";
text.toUpperCase(); // operacja nie modyfikuje oryginału a tworzy nowy
console.log(text); // Hello

text = text.toUpperCase();
console.log(text); // "HELLO"