//constructors = special method gor designing the properties and methods of objects
function car(make,model ,year ,color){
    this.make = make,
    this.model = model,
    this.year = year,
    this.color = color
}
const car1 = new car("ford","mustang",2024,"red");
console.log(car1.make);
console.log(car1.model);
console.log(car1.year);
console.log(car1.color);