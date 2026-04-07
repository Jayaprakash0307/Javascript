const numbers = [1,2,3,4,5,6,7];
const squares = numbers.map((Element) => Math.pow(Element,2));
const cubes = numbers.map((Element) => Math.pow(Element,3));
const even = numbers.filter((Element) => Element % 2 === 0);
const sum = numbers.reduce((accumulator,Element) => accumulator+Element);
console.log(sum);
console.log(even);
console.log(squares);
console.log(cubes);