// function calculator(number, operator, anotherNumber) {

//     switch (operator) {
//         case '+':
//             console.log((number + anotherNumber).toFixed(2));
//             break;

//         case '-':
//             console.log((number - anotherNumber).toFixed(2));
//             break;

//         case '/':
//             console.log((number / anotherNumber).toFixed(2));
//             break;

//         case '*':
//             console.log((number * anotherNumber).toFixed(2));
//             break;
//     }

// }


// function calculator(number, operator, anotherNumber) {

//     if (operator === '+') {
//         let result1 = (number + anotherNumber).toFixed(2);
//         console.log(result1);

//     } else if (operator === '-') {
//         let result2 = (number - anotherNumber).toFixed(2); 
//         console.log(result2);

//     } else if (operator === '*') {
//         let result3 = (number * anotherNumber).toFixed(2); 
//         console.log(result3);

//     } else if (operator === '/') {
//         let result4 = (number / anotherNumber).toFixed(2); 
//         console.log(result4);

//     }
// }


// function calculator(number, operator, anotherNumber) {

//     if (operator === '+') {
//         console.log((number + anotherNumber).toFixed(2));

//     } else if (operator === '-') { 
//         console.log((number - anotherNumber).toFixed(2));

//     } else if (operator === '*') { 
//         console.log((number * anotherNumber).toFixed(2));

//     } else if (operator === '/') {
//         console.log((number / anotherNumber).toFixed(2));

//     }
// }


// function calculator(number, operator, anotherNumber) {

//     operator === '+'
//         ? console.log((number + anotherNumber).toFixed(2))
//         : operator === '-'
//             ? console.log((number - anotherNumber).toFixed(2))
//             : operator === '*'
//                 ? console.log((number * anotherNumber).toFixed(2))
//                 : console.log((number / anotherNumber).toFixed(2));

// }



function calculator(number, operator, anotherNumber) {

    console.log(
        (operator === '+'
            ? number + anotherNumber
            : operator === '-'
                ? number - anotherNumber
                : operator === '*'
                    ? number * anotherNumber
                    : number / anotherNumber)
                        .toFixed(2));
}


calculator(5, '+', 10);
calculator(25.5, '-', 3);
calculator(25, '*', 3);
calculator(25.5, '/', 3);