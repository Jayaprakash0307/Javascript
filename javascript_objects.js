/* JS objects = a collection of related properties and methods can represents real world objects(people,products,places)
   objects = {key:value
             function()}*/
const person1 = {
    firstname: "kola",
    lastname : "jayaprakash",
    age: 20,
    isEmployed: true,
}
const person2 = {
    sayHello:function(){console.log("hi! I am kola")},
}

person2.sayHello();
console.log(person1.firstname);