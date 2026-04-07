//this = Reference to the object where THIS is used (the object depends on the immediate context)
// class_name.name = this.name
const person1 = {
    firstname:"kola jayaprakash",
    favfood:"biryani",
    sayHello:function(){console.log(`Hi! I am ${this.firstname}`)},

}
person1.sayHello();