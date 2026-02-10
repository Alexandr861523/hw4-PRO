//hw 4.1

// const userName = prompt("Введіть ваше ім'я");

// if (userName) {
//   alert(`Hello, ${userName}! How are you?`);
// } else {
//   alert("Hello! How are you?");
// }

//hw 4.2

// let userNumber = Number( prompt("Введіть 3x-значне число"));
// if (isNaN(userNumber) || userNumber < 100 || userNumber > 999) {
//     console.log('False data');
// } else {
//     let d1 = Math.floor(userNumber / 100);
//     let d2 = Math.floor((userNumber % 100) / 10);
//     let d3 = userNumber % 10;
//      if (d1 === d2 && d2 === d3) {
//         console.log('Однакові цифри');
//     }
//     else if (d1 === d2 || d1 === d3 || d2 === d3) {
//         console.log('Є однакові цифри');
//     }
//     else {
//         console.log('Немає однакових цифр');
//     }
// }

//hw4.3

// let userAge = prompt("Введіть рік вашого народження");
// let city = prompt("В якому місті ви живете?");
// let sport = prompt("Ваш улюблений вид спорту?");

// let message = "";


// if (userAge === null) {
//     message += "Шкода, що Ви не захотіли ввести дату народження.";
// } else {
//     const currentYear = new Date().getFullYear();
//     let age = currentYear - Number(userAge);
//     message += `Твій вік: ${age}.`;
// }


// if (city === null) {
//     message += "Шкода, що Ви не захотіли ввести місто.";
// } else {

//     switch (city.toLowerCase()) {
//         case "київ":
//             message += "Ти живеш у столиці України.";
//             break;
//         case "вашингтон":
//             message += "Ти живеш у столиці США.";
//             break;
//         case "лондон":
//             message += "Ти живеш у столиці Великобританії.";
//             break;
//         default:
//             message += `Ти живеш у місті ${city}.`;
//     }
// }


// if (sport === null) {
//     message += "Шкода, що Ви не захотіли ввести улюблений спорт.";
// } else {

//     switch (sport.toLowerCase()) {
//         case "футбол":
//             message += "Круто! Хочеш стати Роналдо?";
//             break;
//         case "бокс":
//             message += "Круто! Хочеш стати Мохаммедом Алі?";
//             break;
//         case "баскетбол":
//             message += "Круто! Хочеш стати Майклом Джорданом?";
//             break;
//         default:
//             message += `Твій улюблений спорт — ${sport}.`;
//     }
// }

// alert(message);

//hw 4.4

let numOrStr = prompt('input number or string');

switch (true) {

    case numOrStr === null:
        console.log('ви скасували');
        break;

    case numOrStr.trim() === '':
        console.log('Empty String');
        break;

    case isNaN(+numOrStr):
        console.log('number is Ba_NaN');
        break;

    default:
        console.log('OK!');
}