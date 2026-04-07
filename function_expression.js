//function_declaration = define a reusable block of code that performs a specific task
//function_expression = a way to define functions as values or variables
const numbers = [1,2,3,4,5,6,7,8,9];
const square = numbers.map(function(element){
    return Math.pow(element,2);
},3000);

console.log(square);