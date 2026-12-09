// function wordsUppercase(input) {

//     console.log(input.toUpperCase().split(/[^A-Z0-9]+/).filter(w => w).join(', '));

// }


function wordsUppercase(words) {

    words = words.toUpperCase();

    let currentWord = "";
    let result = [];

    for (let index = 0; index <= words.length; index++) {
        const element = words.charAt(index);


        if ((element >= "A" && element <= "Z") ||
            (element >= "0" && element <= "9")) {

            currentWord += element;

        } else {
            if (currentWord !== "") {
                result.push(currentWord);
            }
            currentWord = '';
        }


    //     const isValid = (element >= "A" && element <= "Z") ||
    //                     (element >= "0" && element <= "9");

    //     !isValid && currentWord && result.push(currentWord);

    //     currentWord = isValid ? currentWord + element : "";
    
    }

    console.log(result.join(', '));
}

wordsUppercase('Hi, how are you?');
wordsUppercase('hello');