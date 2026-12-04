// function attachGradientEvents() {

//     const gradientDivEL = document.getElementById('gradient');
//     const resultDivEl = document.getElementById('result');

//     gradientDivEL.addEventListener('mousemove', handleMouseMove);

//     function handleMouseMove(event) {

//         const cursorDistanceFromLeft = event.offsetX;

//         const divElWidth = event.target.clientWidth;

//         const percent = Math.floor(cursorDistanceFromLeft / divElWidth * 100);
//         resultDivEl.textContent = `${percent}%`;
//     }
// }


function attachGradientEvents() {

    const gradientDivEL = document.querySelector('#gradient');
    const resultDivElement = document.querySelector('#result');

    gradientDivEL.addEventListener('mousemove', handleMouseMove);

    function handleMouseMove(event) {

        const cursorDistanceFromLeft = event.offsetX;

        // const percent = Math.floor(cursorDistanceFromLeft / event.target.clientWidth * 100);
        resultDivElement.textContent = `${Math.floor(cursorDistanceFromLeft / event.target.clientWidth * 100)}%`;
    }
}
