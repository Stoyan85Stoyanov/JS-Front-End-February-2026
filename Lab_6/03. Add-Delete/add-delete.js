// function addItem() {
    
//         // селектиране на целият списък
//     const ulElement = document.getElementById('items');

//     // селектиране на инпут полето от него ще четем стойността
//     const inputElement = document.getElementById('newItemText');

//     // прочитане на текста !!!
//     const text = inputElement.value.trim();

//     // създаване на нов елемент
//     const newLiElement = document.createElement('li');

//     // вмъкване на текст в ново създаденият li element
//     newLiElement.textContent = text;

//     const deleteA_Element = document.createElement('a');
//     deleteA_Element.href = '#';
//     deleteA_Element.textContent = '[Delete]';

//     // добавяне към newLiElement
//     newLiElement.appendChild(deleteA_Element);

//     // за да се визуализира в браузера, трябва да се прикачи към DOM дървото 
//     ulElement.appendChild(newLiElement);

//     // при натискане на [Delete] да изтрие целият newLiElement
//     deleteA_Element.addEventListener('click', deleteListItems);

//     function deleteListItems(event) {
        
//         event.target.parentElement.remove();

//     }
// }



function addItem() {
    
    const ulElement = document.querySelector('#items');
    const inputElement = document.querySelector('#newItemText');
    const text = inputElement.value.trim();
    const newLiElement = document.createElement('li');

    newLiElement.textContent = text;

    const deleteA_Element = document.createElement('a');
    deleteA_Element.href = '#';
    deleteA_Element.textContent = '[Delete]';

    newLiElement.appendChild(deleteA_Element);

    ulElement.appendChild(newLiElement);

    deleteA_Element.addEventListener('click', deleteListItems);

    function deleteListItems(event) {
      
        event.target.parentElement.remove();
    }

    inputElement.value = '';
}
