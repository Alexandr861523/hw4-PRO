//hw 4.1

// const userName = prompt("Введіть ваше ім'я");

// if (userName) {
//   alert(`Hello, ${userName}! How are you?`);
// } else {
//   alert("Hello! How are you?");
// }

//hw 4.2

let userNumber = Number( prompt("Введіть 3x-значне число"));
if (isNaN(userNumber) || userNumber < 100 || userNumber > 999) {
    console.log('False data');
} else {
    let d1 = Math.floor(userNumber / 100);
    let d2 = Math.floor((userNumber % 100) / 10);
    let d3 = userNumber % 10;
     if (d1 === d2 && d2 === d3) {
        console.log('Однакові цифри');
    } 
    else if (d1 === d2 || d1 === d3 || d2 === d3) {
        console.log('Є однакові цифри');
    } 
    else {
        console.log('Немає однакових цифр');
    }  
}
