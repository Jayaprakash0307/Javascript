
//.filter(): creates a new array by filtering out the elements


const nums = [1,2,3,4,5,6,7,8,9,10];
const evenNums = nums.filter(even);
const oddNums = nums.filter(odd);
function even(elements){
    return elements % 2 === 0;
}
function odd(elements){
    return elements % 2 != 0;
}
console.log(evenNums);
console.log(oddNums);