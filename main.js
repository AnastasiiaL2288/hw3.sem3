let result = 5 + 5 + '5'; 
console.log("Результат:", result);
console.log("Тип змінної result:", typeof result);

let email = "nastenushka.lili@gmail.com";
let hasAt = email.includes("@");
console.log("Email містить @:", hasAt);
console.log("Кількість символів у email:", email.length);

let word1 = "My";
let word2 = "name";
let word3 = "is";
let fullName = word1 + " " + word2 + " " + word3 + " Viktor";
console.log("Full Name:", fullName);

let userName = "Анастасія";
let payment = 300;
alert(`Дякуємо, ${userName}! До сплати ${payment} гривень`);