// class = (es6 feature) provides a more structured and clearer way to work with objects compared to tradition constructor function
//     ex: static keyword,encapsulation,inheritance
class product{
    constructor(name,price){
        this.name = name;
        this.price = price;
    }
    displayProduct(){
        console.log(`product : ${this.name}`);
        console.log(`price : ${this.price}`);
    }
}
const product1 = new product ("shirt",19.99);
product1.displayProduct();