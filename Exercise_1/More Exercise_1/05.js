// function spiceMustFlow(startingYield) {

//     let totalSpice = 0;
//     let days = 0;
//     let currentYield = startingYield;

//     while (currentYield >= 100) {

//         totalSpice += currentYield;
//         totalSpice -= 26; 
//         days++;
//         currentYield -= 10; 
//     }


//     if (totalSpice >= 26) {
//         totalSpice -= 26;

//     } else {
//         totalSpice = 0;
//     }

//     console.log(days);
//     console.log(totalSpice);
// }



function spiceMustFlow(startingYield) {

    let totalAmountSpice = 0;
    let days = 0;

    while (startingYield >= 100) {

        totalAmountSpice += startingYield;
        totalAmountSpice -= 26;
        days++;
        startingYield -= 10;
    }

    totalAmountSpice >= 26
        ? totalAmountSpice -= 26
        : totalAmountSpice = 0;

    console.log(days + "\n" + totalAmountSpice);
}


spiceMustFlow(111);
spiceMustFlow(450); 